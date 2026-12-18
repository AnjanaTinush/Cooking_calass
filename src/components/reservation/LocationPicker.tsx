"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/FormFields";
import { PICKUP_LOCATION_SUGGESTIONS } from "@/data/pickupLocations";

type GooglePlace = {
  name?: string;
  formatted_address?: string;
  url?: string;
};

type GoogleAutocomplete = {
  addListener: (
    eventName: string,
    listener: () => void,
  ) => { remove: () => void };
  getPlace: () => GooglePlace;
};

type GoogleMapsWindow = Window & {
  google?: {
    maps?: {
      places?: {
        Autocomplete: new (
          input: HTMLInputElement,
          options: { componentRestrictions: { country: string }; fields: string[] },
        ) => GoogleAutocomplete;
      };
    };
  };
  __cookingClassMapsCallback?: () => void;
};

let mapsLoader: Promise<void> | null = null;

function loadGoogleMapsPlaces() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapsWindow = window as GoogleMapsWindow;

  if (!apiKey || apiKey === "your_google_maps_api_key" || apiKey === "AIzaSySampleKeyReplaceWithOriginalKey") {
    return Promise.reject(new Error("Google Maps API key is not configured."));
  }

  if (mapsWindow.google?.maps?.places?.Autocomplete) {
    return Promise.resolve();
  }

  if (!mapsLoader) {
    mapsLoader = new Promise<void>((resolve, reject) => {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[data-cooking-class-google-maps="true"]',
      );

      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(), { once: true });
        existingScript.addEventListener(
          "error",
          () => reject(new Error("Google Maps failed to load.")),
          { once: true },
        );
        return;
      }

      const callbackName = "__cookingClassMapsCallback";
      mapsWindow[callbackName] = () => resolve();

      const script = document.createElement("script");
      script.async = true;
      script.dataset.cookingClassGoogleMaps = "true";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&loading=async&callback=${callbackName}`;
      script.onerror = () => {
        script.remove();
        delete mapsWindow[callbackName];
        reject(new Error("Google Maps failed to load."));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      mapsLoader = null;
      throw error;
    });
  }

  return mapsLoader;
}

type LocationPickerProps = {
  id: string;
  name: string;
  value: string;
  placeholder: string;
  isLocating: boolean;
  onChange: (value: string) => void;
  onUseCurrentLocation: () => void;
};

export function LocationPicker({
  id,
  name,
  value,
  placeholder,
  isLocating,
  onChange,
  onUseCurrentLocation,
}: LocationPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const onChangeRef = useRef(onChange);
  const [isMapsReady, setIsMapsReady] = useState(false);
  const [wantsMaps, setWantsMaps] = useState(false);
  const [mapLink, setMapLink] = useState("");

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!wantsMaps) return;
    let cancelled = false;
    let placeListener: { remove: () => void } | undefined;

    loadGoogleMapsPlaces()
      .then(() => {
        if (cancelled || !inputRef.current) return;

        const mapsWindow = window as GoogleMapsWindow;
        const Autocomplete = mapsWindow.google?.maps?.places?.Autocomplete;
        if (!Autocomplete) return;

        const autocomplete = new Autocomplete(inputRef.current, {
          componentRestrictions: { country: "lk" },
          fields: ["name", "formatted_address", "url"],
        });

        placeListener = autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();
          const placeName = place.name ?? place.formatted_address;
          if (!placeName) return;

          const displayValue =
            place.formatted_address && place.name
              ? `${place.name}, ${place.formatted_address}`
              : placeName;
          onChangeRef.current(displayValue);
          setMapLink(place.url ?? buildMapSearchUrl(displayValue));
        });
        setIsMapsReady(true);
      })
      .catch(() => {
        // The curated datalist below remains available without Google Maps.
      });

    return () => {
      cancelled = true;
      placeListener?.remove();
    };
  }, [wantsMaps]);

  function handleChange(nextValue: string) {
    onChange(nextValue);
    setMapLink(nextValue ? buildMapSearchUrl(nextValue) : "");
  }

  const selectedMapLink = value.startsWith("https://www.google.com/maps/")
    ? value
    : mapLink;
  const hasMapUrl = selectedMapLink.startsWith("https://www.google.com/maps/");

  return (
    <div className="space-y-2">
      <div className="flex min-w-0 flex-col gap-2 lg:flex-row lg:items-end">
        <Input
          ref={inputRef}
          id={id}
          list={isMapsReady ? undefined : `${id}-suggestions`}
          name={name}
          onChange={(event) => handleChange(event.target.value)}
          onFocus={() => setWantsMaps(true)}
          placeholder={placeholder}
          value={value}
        />
        {!isMapsReady && (
          <datalist id={`${id}-suggestions`}>
            {PICKUP_LOCATION_SUGGESTIONS.map((location) => (
              <option key={location} value={location} />
            ))}
          </datalist>
        )}
        <Button
          className="shrink-0"
          disabled={isLocating}
          onClick={onUseCurrentLocation}
          type="button"
          variant="secondary"
        >
          {isLocating ? "Locating..." : "Use my location"}
        </Button>
      </div>
      <div className="min-h-5">
      {value && hasMapUrl && (
        <a
          className="inline-block text-xs font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
          href={selectedMapLink}
          rel="noreferrer"
          target="_blank"
        >
          Open selected location on Google Maps
        </a>
      )}
      </div>
      <p className="min-h-8 text-xs text-muted">
        {isMapsReady
          ? "Start typing to choose a location suggested by Google Maps."
          : "Add a hotel name, map link, or use your current location for pickup."}
      </p>
    </div>
  );
}

function buildMapSearchUrl(query: string) {
  if (query.startsWith("https://www.google.com/maps/")) return query;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
