// Replace this sample key with your original Google Maps Embed API key,
// or set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your .env.local file.
const SAMPLE_GOOGLE_MAPS_API_KEY = "AIzaSySampleKeyReplaceWithOriginalKey";

const GOOGLE_MAPS_API_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || SAMPLE_GOOGLE_MAPS_API_KEY;

type GoogleMapSectionProps = {
  locationQuery: string;
  locationLabel: string;
};

export function GoogleMapSection({
  locationQuery,
  locationLabel,
}: GoogleMapSectionProps) {
  const isSampleKey = GOOGLE_MAPS_API_KEY === SAMPLE_GOOGLE_MAPS_API_KEY;
  const embedSrc = `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
    GOOGLE_MAPS_API_KEY,
  )}&q=${encodeURIComponent(locationQuery)}`;

  return (
    <div className="relative mt-4 h-[270px] w-full overflow-hidden rounded-2xl border border-brand/15 bg-[#eef2ec] shadow-sm sm:h-[300px]">
      {!isSampleKey ? (
        <iframe
          title={`Google Map - ${locationLabel}`}
          src={embedSrc}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between bg-[radial-gradient(#c8d6c4_1px,transparent_1px)] [background-size:18px_18px] p-4">
          {/* Top-left place card */}
          <div className="w-fit max-w-[240px] rounded-xl bg-white p-3 shadow-md">
            <p className="text-xs font-semibold text-foreground">
              Sri Lankan Cooking Class
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{locationLabel}</p>
            <p className="mt-1.5 text-[11px] font-medium text-accent">
              4.9 ★★★★★ (120+ reviews)
            </p>
          </div>

          {/* Center map pin */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white shadow-lg ring-4 ring-white">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
            </div>
          </div>

          {/* Bottom-right sample key notice */}
          <div className="flex items-end justify-between gap-2">
            <span className="rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-muted shadow-sm">
              Sample Map Preview — add your Google Maps API key in{" "}
              <code className="font-mono text-brand">.env.local</code>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
