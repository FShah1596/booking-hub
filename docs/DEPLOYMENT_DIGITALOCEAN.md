# Coreacle Health hosting and deployment plan

**Status: planning only. No cloud account resources have been created, no deployment has occurred, and no production database has been accessed.**

## Goals and constraints

- Keep recurring infrastructure costs low for a small clinic and low booking volume.
- Prefer managed services over maintaining a server and database manually.
- Keep patient and clinic data private; collect and retain only what is needed for booking operations.
- Host application and database close to patients in India where practical.
- Keep the architecture easy to upgrade without redesigning the application.
- Provide basic debugging through platform deployment/runtime logs, health checks and GitHub Actions tests. **Sentry and other paid error-monitoring products are intentionally out of scope for the initial setup.**
- The clinic owns all hosting, database, domain and email accounts.

## Platform comparison

| Option | Indicative starting cost | Debugging | India-region consideration | Assessment |
|---|---:|---|---|---|
| DigitalOcean App Platform + Managed MongoDB | About $20.23–$25.23/month, depending on backend size | Build/deploy/runtime logs, health checks and platform metrics | App Platform dynamic services and Managed MongoDB are listed as available in Bangalore (BLR); static site delivery uses the global CDN | **Preferred for initial production** because the app and managed database can be placed in BLR. |
| Railway Hobby + MongoDB Atlas Flex | Railway $5 minimum usage + Atlas Flex from about $8/month | Railway build/deploy/runtime logs, metrics and health checks; Hobby log retention is 7 days | Railway's documented Asia-Pacific region is Singapore, not India. A MongoDB region must be selected separately; cross-region application/database traffic should be avoided | Lower headline cost, but not the preferred production setup for India-based patient data. Atlas describes Flex as aimed at development/testing and it has limited backup controls. |
| Render paid web service + MongoDB Atlas | Render web service from $7/month + Atlas plan | Deployment/runtime logs, metrics, health checks and service troubleshooting | Confirm current service and database region choices; do not assume an India region | Viable alternative, but no clear advantage over DigitalOcean for this India-hosted deployment. |

Pricing is indicative and may change. Verify the selected region, exact plan, taxes, bandwidth and backup pricing in the provider's account before purchasing. Reference links:
- Railway pricing: https://railway.com/pricing
- Railway regions: https://docs.railway.com/deployments/regions
- Railway logs and retention: https://docs.railway.com/observability/logs
- MongoDB Atlas pricing: https://www.mongodb.com/pricing
- MongoDB Flex backups: https://www.mongodb.com/docs/atlas/backup/cloud-backup/flex-cluster-backup/
- Render API hosting: https://render.com/hosting/apis
- DigitalOcean App Platform pricing: https://www.digitalocean.com/pricing/app-platform
- DigitalOcean Managed Databases pricing: https://www.digitalocean.com/pricing/managed-databases
- DigitalOcean regional availability: https://docs.digitalocean.com/platform/regional-availability/

### Why DigitalOcean remains the preferred production starting point

Railway + Atlas Flex can look cheaper on the headline price. However, Railway's currently documented Asia-Pacific region is Singapore, while DigitalOcean lists both dynamic App Platform and Managed MongoDB in Bangalore. MongoDB describes Flex as a development/testing option; Flex snapshots are daily, retain the last eight daily snapshots, and do not support on-demand snapshots or custom backup policies. For a live booking system holding patient contact details, the small monthly saving is not worth choosing a less suitable regional/backup setup without further validation.

Start with DigitalOcean's smallest backend size that passes a load and memory check, and the smallest Managed MongoDB tier available in BLR. The earlier planning estimate was about $5–$10/month for the backend and $15.23/month for a 1 GiB single-node MongoDB cluster, giving about $20.23–$25.23/month before domain, tax, email and optional services. Reconfirm current App Platform pricing before provisioning. A single-node database is not high availability; backups and restore testing are mandatory.

## Target architecture

- **Clinic-owned DigitalOcean account:** clinic owns billing, recovery email, MFA and the organization account. Give developers named, least-privilege team access; do not share the owner login.
- **React frontend:** App Platform Static Site. Static assets use DigitalOcean's global CDN. The frontend may contain only public configuration such as the API base URL.
- **FastAPI backend:** App Platform Dynamic Service in Bangalore (BLR), built from `backend/Dockerfile`. It listens on `0.0.0.0:8080`.
- **MongoDB:** DigitalOcean Managed MongoDB in Bangalore (BLR), using a dedicated application database user, TLS and trusted-source restrictions.
- **Email:** clinic-controlled email account/provider. SMTP credentials and recipient address exist only in backend runtime environment variables.
- **Source and CI:** private GitHub repository. CI tests the branch; production credentials are not GitHub Actions secrets unless a future, reviewed deployment workflow strictly requires them.

DigitalOcean's current regional availability documentation lists dynamic App Platform and Managed MongoDB in BLR. Static App Platform sites use the global CDN; BLR is listed as CDN-only for static sites. Confirm the selected plans and features in the clinic's account before purchase.

## Repository configuration

- Backend container: `backend/Dockerfile`.
- Health check: `GET /api/`.
- Container port: `8080`.
- Backend source directory: `backend`.
- Frontend build: `yarn build` from `frontend`; publish `frontend/build`.
- Frontend build-time variable: `REACT_APP_BACKEND_URL` set to the deployed API origin. This is public and must never contain credentials.

## Basic debugging and operations (no Sentry initially)

1. Use App Platform build and deployment logs to diagnose failed builds and releases.
2. Use runtime logs to diagnose backend startup and request failures. Keep logs concise and structured.
3. Keep the existing `GET /api/` health endpoint and configure the platform health check to use it.
4. Use GitHub Actions to run backend tests on every branch push and before any release. Run the frontend production build in CI as well.
5. Check platform CPU, memory, restart and request metrics when investigating performance or instability.
6. Configure basic provider email alerts for deployment failure or service health where available; no external paid monitoring product is required initially.
7. Never log request bodies, patient names, phone numbers, email addresses, appointment details, authentication tokens, database URIs, SMTP credentials or provider response bodies. Avoid logging exception text if it may contain submitted data or secrets.
8. Keep production log access restricted to authorized operators. Platform logs are operational diagnostics, not a patient-record system.
9. Review logs during initial launch and after releases. Add Sentry or another error-tracking tool only if basic logs and tests stop being sufficient.

## Secret handling

Create backend variables in DigitalOcean App Platform component settings. Mark sensitive values **Encrypt** and set scope to **RUN_TIME** wherever supported. Do not put real values in this repository, App Spec files, Docker build arguments, frontend variables, issue comments, screenshots or chat.

Backend variables:

| Variable | Classification | Notes |
|---|---|---|
| `MONGO_URL` | Secret | MongoDB TLS connection string; never share |
| `DB_NAME` | Configuration | Production database name |
| `ADMIN_API_TOKEN` | Secret | Temporary shared-token mechanism; replace with individual admin auth before staff use |
| `SMTP_USERNAME` | Private | Clinic sender identity |
| `SMTP_PASSWORD` | Secret | Provider credential / app password |
| `SMTP_HOST` | Configuration | SMTP host |
| `SMTP_PORT` | Configuration | SMTP port |
| `DOCTOR_EMAIL` | Private | Notification destination; backend only |
| `SENDER_NAME` | Configuration | Public sender display name |
| `CLINIC_NAME` | Configuration | Public clinic display name |
| `CORS_ORIGINS` | Configuration | Exact HTTPS frontend origin(s), comma-separated |

Never set `MONGO_URL`, `ADMIN_API_TOKEN`, SMTP credentials or the doctor's email in `REACT_APP_*` variables. React build variables are embedded in browser-delivered assets.

## DigitalOcean account and service hardening

1. The clinic creates and owns the DigitalOcean account using a clinic-controlled email address and enables MFA.
2. Add each operator using an individual DigitalOcean team identity and minimum required role. Review access periodically and remove access promptly when no longer needed.
3. Create a dedicated project for Coreacle Health production. Keep development/test resources separate.
4. Create the backend Dynamic Service in BLR from the private repository and branch approved for release. Configure Dockerfile path `backend/Dockerfile`, port `8080`, and health check path `/api/`.
5. Create the React Static Site from `frontend`, build command `yarn build`, output directory `build`. Configure only the public API base URL at build time.
6. Create Managed MongoDB in BLR. Enable TLS, use a unique strong application database password, restrict trusted sources to the backend's supported private network/source configuration, and do not allow unrestricted public access.
7. Enable managed backups and document the retention period and recovery point. Test restoration into an isolated non-production database before launch.
8. Add backend environment variables through the App Platform UI, encrypt every secret/private value, and keep sensitive values runtime-only.
9. Set `CORS_ORIGINS` to the exact HTTPS frontend origin. Do not use wildcard origins.
10. Configure a clinic-owned domain and HTTPS. Verify API responses and headers after deployment.
11. Configure platform-level abuse/rate controls or a suitable edge WAF. The application's in-process limiter is best-effort and is not a substitute for shared, edge-level limits across multiple instances.
12. Restrict access to application logs and ensure logs never contain request bodies, patient data, credentials, database URIs or SMTP provider response text.

## Production blockers to resolve before launch

- The public booking endpoint returns only a confirmation message and random booking reference, not patient PII.
- The public contact endpoint returns a generic acknowledgement, not the submitted contact details.
- The booking list still returns patient records behind a single shared `X-Admin-Token`. This is not adequate long-term staff identity/access management. Implement named staff accounts, MFA, role-based access, short-lived sessions and audit logging before exposing booking records to clinic staff.
- Booking creation currently persists the booking even if one or both emails fail. Add durable notification status/retry/alerting before relying on email as the only operational notification.
- Add retention/deletion rules and a documented process for patient data requests.
- Verify all third-party processors (hosting, database, email, backups and monitoring) against the clinic's privacy/legal requirements. Do not assume a hosting certification alone establishes legal compliance.
- Review the full Git history and hosting account before production to confirm no credentials or real patient data were previously committed or exposed. Rotate any potentially exposed credentials; deleting a current file does not remove secrets from history.

## Safe validation before any production setup

- Run backend tests and frontend production build locally/CI with synthetic data only.
- Verify booking and contact response bodies do not include submitted names, emails, phone numbers or message content.
- Verify unauthorized requests to `GET /api/bookings` fail closed.
- Verify no production secrets are present in GitHub, CI logs, Docker image layers or frontend build output.
- Test the deployment in a separate non-production DigitalOcean project/database first.
- Do not import or migrate real clinic bookings until access controls, backups, restore testing and clinic approval are complete.

## Upgrade path

- Start with one backend instance and the smallest managed database tier that meets measured memory/performance needs.
- Increase backend resources or database size when metrics show sustained CPU, memory, latency or connection pressure.
- Move to a highly available multi-node database when the clinic's operational requirements justify the additional cost.
- Add Sentry or centralized alerting only when the basic platform logs, health checks and CI tests are no longer sufficient.
- Keep database backups and restore procedures in place from the first production booking; low data volume does not remove the need for recovery.
