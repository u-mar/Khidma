interface PropertyVideoProps {
  videoUrl?: string;
  title: string;
  poster?: string;
}

export default function PropertyVideo({ videoUrl, title, poster }: PropertyVideoProps) {
  const url = videoUrl?.trim();

  if (!url) {
    return null;
  }

  return (
    <section className="mt-16">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Property video tour</h2>
        <p className="mt-2 text-gray-500">
          Watch a virtual walkthrough of {title} and explore every detail before
          your visit.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-900 shadow-sm">
        <video
          controls
          playsInline
          preload="metadata"
          poster={poster}
          className="aspect-video w-full bg-black object-contain"
        >
          <source src={url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
