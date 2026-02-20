import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CarDetail } from "@/components/cars/car-detail";
import { cars } from "@/lib/data";

interface CarPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: CarPageProps): Promise<Metadata> {
  const { id } = await params;
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return {
      title: "Car Not Found",
    };
  }

  return {
    title: `${car.year} ${car.brand} ${car.name}`,
    description: car.description,
    openGraph: {
      title: `${car.year} ${car.brand} ${car.name} - Alex Motors`,
      description: car.description,
      images: [car.image],
    },
  };
}

export default async function CarPage({ params }: CarPageProps) {
  const { id } = await params;
  const car = cars.find((c) => c.id === id);

  if (!car) {
    notFound();
  }

  // Get related cars (same category or brand, excluding current)
  const relatedCars = cars
    .filter(
      (c) =>
        c.id !== car.id && (c.category === car.category || c.brand === car.brand)
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CarDetail car={car} relatedCars={relatedCars} />
      </main>
      <Footer />
    </div>
  );
}
