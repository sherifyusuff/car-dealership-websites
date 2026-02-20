import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CarsListing } from "@/components/cars/cars-listing";

export const metadata: Metadata = {
  title: "Browse Cars",
  description:
    "Explore our extensive collection of premium vehicles. Filter by brand, category, price range, and more to find your perfect car.",
};

function CarsListingFallback() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 bg-card rounded-lg border border-border p-6 animate-pulse">
              <div className="h-6 bg-muted rounded w-20 mb-6" />
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-4 bg-muted rounded w-16" />
                    <div className="h-10 bg-muted rounded" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-lg border border-border overflow-hidden animate-pulse"
                >
                  <div className="aspect-[16/10] bg-muted" />
                  <div className="p-4 space-y-3">
                    <div className="h-5 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                    <div className="h-6 bg-muted rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CarsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <span className="text-sm font-medium tracking-wider uppercase text-primary-foreground/70">
                Our Inventory
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-2 mb-4">
                Browse Our Collection
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                Discover your dream car from our curated selection of premium
                vehicles. Use our filters to find the perfect match for your
                lifestyle.
              </p>
            </div>
          </div>
        </section>

        {/* Cars Listing */}
        <Suspense fallback={<CarsListingFallback />}>
          <CarsListing />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
