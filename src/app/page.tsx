import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PropertyListings from "@/components/PropertyListings";

export default function Home() {
  return (
    <main>
      <Hero />
      <PropertyListings />
      <About />
      <Footer />
    </main>
  );
}
