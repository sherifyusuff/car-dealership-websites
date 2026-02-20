import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CarCard } from "@/components/car-card";
import { cars } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export function FeaturedCars() {
  const featuredCars = cars.filter((car) => car.isFeatured).slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-medium tracking-wider uppercase text-primary">
              Featured Collection
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
              Handpicked for Excellence
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl">
              Explore our curated selection of premium vehicles, each chosen
              for its exceptional quality, performance, and value.
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2 shrink-0 bg-transparent">
            <Link href="/cars">
              View All Inventory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
