# DigitalOcean production deployment plan

**Status: preparation only. No infrastructure has been created and nothing has been deployed.**

## Target architecture

- **Clinic-owned DigitalOcean account:** the clinic/business owns billing, recovery email, MFA and the organization account. Give developers named, least-privilege team access; do not share the owner login.
- **React frontend:** App Platform Static Site. Static assets are delivered through DigitalOcean's global CDN. The frontend may contain only public configuration such as the API base URL.
- **FastAPI backend:** App Platform Dynamic Service in Bangalore (BLR), built from `backend/Dockerfile`. It listens on `0.0.0.0:8080`.
- **MongoDB:** DigitalOcean Managed MongoDB in Bangalore (BLR), not an App Platform development database. Use a dedicated application database user and trusted-source restrictions.
- **Email:** clinic-controlled email account/provider. SMTP credentials and recipient address exist only in backend runtime environment variables.
- **Source and CI:** private GitHub repository. CI tests the branch; production credentials are not GitHub Actions secrets unless a future, reviewed deployment workflow strictly requires them.

DigitalOcean documents dynamic App Platform and Managed MongoDB availability in BLR. Static App Platform sites use the global CDN rather than a selectable BLR origin. Confirm current region, plan, feature and pricing availability in the clinic's account before purchasing.

## Repository configuration

- Backend container: `backend/Dockerfile`.
- Health check: `GET /api/`.
- Container port: `8080`.
- Backend source directory: `backend`.
- Frontend build: `yarn build` from `frontend`; publish `frontend/build`.
- Frontend build-time variable: `REACT_APP_BACKEND_URL` set to the deployed API origin. This is public and must never contain credentials.

## Secret handling

Create backend variables in the DigitalOcean App Platform component settings. Mark each sensitive value **Encrypt** and set scope to **RUN_TIME** wherever supported. Do not put real values in this repository, App Spec files, Docker build arguments, frontend variables, issue comments, screenshots or chat.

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
7. Enable managed backups and document retention. Test restoration into an isolated non-production database before launch.
8. Add backend environment variables through the App Platform UI, encrypt every secret/private value, and keep sensitive values runtime-only.
9. Set `CORS_ORIGINS` to the exact HTTPS frontend origin. Do not use wildcard origins.
10. Configure a clinic-owned domain and HTTPS. Verify API responses and headers after deployment.
11. Configure platform-level abuse/rate controls or a suitable edge WAF. The application's in-process limiter is best-effort and is not a substitute for shared, edge-level limits across multiple instances.
12. Restrict access to application logs and ensure logs never contain request bodies, patient data, credentials, database URIs or SMTP provider response text.

## Production blockers to resolve before launch

- The public booking endpoint now returns only a confirmation message and random booking reference, not patient PII.
- The public contact endpoint now returns a generic acknowledgement, not the submitted contact details.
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

## References

- [App Platform regional availability](https://docs.digitalocean.com/products/app-platform/details/availability/)
- [Managed MongoDB regional availability](https://docs.digitalocean.com/products/databases/mongodb/details/availability/)
- [App Platform environment variables](https://docs.digitalocean.com/products/app-platform/how-to/use-environment-variables/)
- [App Platform App Spec reference](https://docs.digitalocean.com/products/app-platform/reference/app-spec/)
- [Secure a Managed MongoDB database](https://docs.digitalocean.com/products/databases/mongodb/how-to/secure/)
