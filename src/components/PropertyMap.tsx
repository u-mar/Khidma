interface PropertyMapProps {
  address: string;
  lat: number;
  lng: number;
}

export default function PropertyMap({ address, lat, lng }: PropertyMapProps) {
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=15&output=embed`;

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200">
      <iframe
        title={`Map showing location of ${address}`}
        src={embedUrl}
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full"
      />
      <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-900">Address: </span>
          {address}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block text-sm font-medium text-gray-900 underline-offset-2 hover:underline"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
