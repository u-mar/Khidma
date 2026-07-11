"use client";

import { useEffect, useState } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const DEFAULT_LAT = -1.2921;
const DEFAULT_LNG = 36.8219;

const markerIcon = L.icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface LocationMapPickerProps {
  lat: number;
  lng: number;
  address: string;
  onChange: (lat: number, lng: number) => void;
}

function MapEvents({
  onChange,
}: {
  onChange: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(event) {
      onChange(event.latlng.lat, event.latlng.lng);
    },
  });

  return null;
}

function MapViewSync({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);

  return null;
}

export default function LocationMapPicker({
  lat,
  lng,
  address,
  onChange,
}: LocationMapPickerProps) {
  const [searching, setSearching] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  async function findFromAddress() {
    if (!address.trim()) {
      setSearchMessage("Enter an address first, then search on the map.");
      return;
    }

    setSearching(true);
    setSearchMessage("");

    try {
      const response = await fetch(
        `/api/geocode?address=${encodeURIComponent(address.trim())}`
      );
      const data = (await response.json()) as {
        lat?: number;
        lng?: number;
        error?: string;
      };

      if (!response.ok || data.lat == null || data.lng == null) {
        setSearchMessage(data.error ?? "Could not find that address.");
        return;
      }

      onChange(data.lat, data.lng);
      setSearchMessage("Location found. You can fine-tune it by clicking the map.");
    } catch {
      setSearchMessage("Could not search for that address.");
    } finally {
      setSearching(false);
    }
  }

  const position: [number, number] = [
    Number.isFinite(lat) ? lat : DEFAULT_LAT,
    Number.isFinite(lng) ? lng : DEFAULT_LNG,
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">
          Click the map or drag the pin to set the property location.
        </p>
        <button
          type="button"
          onClick={findFromAddress}
          disabled={searching}
          className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
        >
          {searching ? "Searching..." : "Find from address"}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <MapContainer
          center={position}
          zoom={13}
          scrollWheelZoom
          className="z-0 h-72 w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapEvents onChange={onChange} />
          <MapViewSync lat={position[0]} lng={position[1]} />
          <Marker
            position={position}
            icon={markerIcon}
            draggable
            eventHandlers={{
              dragend: (event) => {
                const marker = event.target;
                const next = marker.getLatLng();
                onChange(next.lat, next.lng);
              },
            }}
          />
        </MapContainer>
      </div>

      <p className="text-sm text-gray-500">
        Selected:{" "}
        <span className="font-medium text-gray-800">
          {position[0].toFixed(6)}, {position[1].toFixed(6)}
        </span>
      </p>

      {searchMessage ? (
        <p className="text-sm text-gray-600">{searchMessage}</p>
      ) : null}
    </div>
  );
}
