import Image from "next/image";
import Navbar from "@/components/Navbar";
import SearchCard from "@/components/SearchCard";

export default function Hero() {
  return (
    <section id="home" className="relative flex h-[100dvh] max-h-[100dvh] flex-col overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85"
          alt="Luxury modern home in a forest setting"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/25 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      </div>

      <Navbar />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-4 pt-20 sm:px-6 sm:pb-6 sm:pt-24 lg:px-8 lg:pb-8 lg:pt-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">

            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="block text-white drop-shadow-sm">Buy Your</span>
              <span className="mt-1 block bg-gradient-to-r from-brand-green via-[#c8f090] to-brand-green bg-clip-text text-transparent drop-shadow-sm">
                Dream Property
              </span>
              <span className="mt-2 inline-flex items-center gap-3">
                <span className="text-white drop-shadow-sm">Today</span>
                <span className="hidden h-px w-12 bg-brand-green/80 sm:block" aria-hidden />
              </span>
            </h1>
          </div>

          <div className="hidden max-w-sm lg:block">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-sm leading-relaxed text-white/90">
                Find the perfect home that matches your lifestyle. Explore
                exceptional properties in the world&apos;s most desirable
                locations.
              </p>
              <p className="mt-3 text-sm font-medium text-brand-green">
                Start your search below ↓
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 shrink-0 sm:mt-6">
          <SearchCard compact />
        </div>
      </div>
    </section>
  );
}
