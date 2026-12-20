type GoogleMapSectionProps = {
  locationQuery: string;
  locationLabel: string;
};

export function GoogleMapSection({
  locationQuery,
  locationLabel,
}: GoogleMapSectionProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey || apiKey === "AIzaSySampleKeyReplaceWithOriginalKey" || apiKey === "your_google_maps_api_key") return null;

  const params = new URLSearchParams({ key: apiKey, q: locationQuery });

  return (
    <iframe
      title={`Google Map - ${locationLabel}`}
      src={`https://www.google.com/maps/embed/v1/place?${params}`}
      className="reveal-on-scroll mt-6 h-[270px] w-full rounded-2xl border border-brand/15 sm:h-[300px]"
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
