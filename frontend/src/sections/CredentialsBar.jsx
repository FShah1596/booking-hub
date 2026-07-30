import { CREDENTIAL_BADGES } from "../data/content";

export const CredentialsBar = () => {
  const items = [...CREDENTIAL_BADGES, ...CREDENTIAL_BADGES];
  return (
    <section
      data-testid="credentials-bar"
      className="relative border-y border-[#E2DCD0] bg-[#F5F2EA] overflow-hidden"
    >
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#F5F2EA] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#F5F2EA] to-transparent" />
      <div className="flex gap-14 py-5 whitespace-nowrap animate-marquee">
        {items.map((b, i) => (
          <span key={i} className="flex items-center gap-14 text-sm text-[#5B6358]">
            <span className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B08968]" />
              <span className="tracking-wide">{b}</span>
            </span>
          </span>
        ))}
      </div>
    </section>
  );
};
