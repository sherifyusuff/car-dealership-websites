import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore our gallery showcasing premium vehicles, our showroom, and service facilities at Alex Motors.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-sm font-medium tracking-wider uppercase text-primary-foreground/70">
                Visual Experience
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-2 mb-6">
                Our Gallery
              </h1>
              <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed">
                Take a visual tour of our premium vehicles, state-of-the-art
                facilities, and the Alex Motors experience.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <GalleryGrid />
      </main>
      <Footer />
    </div>
  );
}
