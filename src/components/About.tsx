import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Building2, TrendingUp, Users } from "lucide-react";

const stats = [
  { icon: Building2, value: "500+", label: "Properties Sold" },
  { icon: Award, value: "15+", label: "Years of Excellence" },
  { icon: Users, value: "2,000+", label: "Happy Clients" },
  { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[280px_1fr] lg:gap-16 xl:grid-cols-[320px_1fr]">
          <div className="relative mx-auto w-full max-w-[280px] lg:mx-0 xl:max-w-[320px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                alt="Luxury home interior"
                fill
                className="object-cover"
                sizes="320px"
              />
            </div>

            <div className="absolute -bottom-4 -right-3 rounded-2xl bg-gray-900 px-4 py-3 shadow-lg sm:-right-4">
              <p className="text-2xl font-bold text-white">5+</p>
              <p className="text-xs text-white/70">Years of experience</p>
            </div>
          </div>

          <div>
            <h2 className="relative -translate-y-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:-translate-y-7 lg:text-5xl">
              About Khidma Real Estate
            </h2>

            <p className="mt-4 text-base leading-relaxed text-gray-500 lg:text-lg">
              At Khidma Real Estate, we believe every property tells a story.
              With decades of experience in luxury real estate, our team is
              dedicated to helping you buy your dream property — whether
              it&apos;s a serene forest retreat, a modern urban loft, or a
              sprawling estate.
            </p>

            <p className="mt-4 text-base leading-relaxed text-gray-500">
              We combine local expertise with a premium portfolio of listings to
              make your search smooth, confident, and rewarding.
            </p>

            <Link
              href="/properties"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Explore Properties
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <Icon className="mx-auto mb-3 h-5 w-5 text-gray-400" />
              <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{value}</p>
              <p className="mt-1 text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
