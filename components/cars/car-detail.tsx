"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CarCard } from "@/components/car-card";
import type { Car } from "@/lib/data";
import {
  MessageCircle,
  Phone,
  Mail,
  Calendar,
  Fuel,
  Gauge,
  Settings,
  Palette,
  Check,
  Share2,
  Heart,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface CarDetailProps {
  car: Car;
  relatedCars: Car[];
}

export function CarDetail({ car, relatedCars }: CarDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat("en-US").format(mileage);
  };

  const handleNegotiate = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in the ${car.year} ${car.brand} ${car.name} listed at ${formatPrice(car.price)}. I would like to discuss the price. Reference ID: ${car.id}`
    );
    window.open(`https://wa.me/1234567890?text=${message}`, "_blank");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${car.year} ${car.brand} ${car.name}`,
          text: car.description,
          url: window.location.href,
        });
      } catch {
        // User cancelled sharing
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const specs = [
    { icon: Calendar, label: "Year", value: car.year.toString() },
    { icon: Gauge, label: "Mileage", value: `${formatMileage(car.mileage)} mi` },
    { icon: Fuel, label: "Fuel Type", value: car.fuelType },
    { icon: Settings, label: "Transmission", value: car.transmission },
    { icon: Palette, label: "Color", value: car.color },
  ];

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link
              href="/cars"
              className="text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Inventory
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{car.brand}</span>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{car.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
              <Image
                src={car.images[currentImageIndex] || car.image}
                alt={`${car.brand} ${car.name}`}
                fill
                className="object-cover"
              />
              {car.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setCurrentImageIndex(
                        (prev) =>
                          (prev - 1 + car.images.length) % car.images.length
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentImageIndex(
                        (prev) => (prev + 1) % car.images.length
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
              <div className="absolute top-4 left-4 flex gap-2">
                {car.isNew && (
                  <Badge className="bg-primary text-primary-foreground">
                    New
                  </Badge>
                )}
                {car.isFeatured && (
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    Featured
                  </Badge>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {car.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {car.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative w-20 h-16 rounded-md overflow-hidden shrink-0 ${
                      index === currentImageIndex
                        ? "ring-2 ring-primary"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`${car.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Car Info */}
          <div className="space-y-6">
            <div>
              <p className="text-muted-foreground font-medium">{car.brand}</p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-1">
                {car.name}
              </h1>
              <div className="flex items-center gap-4 mt-4">
                <span className="text-4xl font-bold text-primary">
                  {formatPrice(car.price)}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLiked(!liked)}
                    className={liked ? "text-destructive" : ""}
                  >
                    <Heart
                      className={`h-5 w-5 ${liked ? "fill-current" : ""}`}
                    />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={handleShare}>
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {specs.map((spec, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                >
                  <spec.icon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">{spec.label}</p>
                    <p className="font-medium text-foreground">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                onClick={handleNegotiate}
                className="flex-1 gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                Negotiate on WhatsApp
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="flex-1 gap-2 bg-transparent"
              >
                <a href="tel:+1234567890">
                  <Phone className="h-5 w-5" />
                  Call Us
                </a>
              </Button>
            </div>

            <Button asChild variant="secondary" className="w-full gap-2">
              <Link href="/contact?subject=quote&car={car.id}">
                <Mail className="h-5 w-5" />
                Request a Quote
              </Link>
            </Button>

            {/* Tabs */}
            <Tabs defaultValue="description" className="mt-8">
              <TabsList className="w-full">
                <TabsTrigger value="description" className="flex-1">
                  Description
                </TabsTrigger>
                <TabsTrigger value="features" className="flex-1">
                  Features
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-4">
                <p className="text-muted-foreground leading-relaxed">
                  {car.description}
                </p>
              </TabsContent>
              <TabsContent value="features" className="mt-4">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {car.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Contact Card */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Interested in this vehicle?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">
              Contact our sales team for more information, to schedule a test
              drive, or to discuss financing options.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button asChild variant="outline" className="gap-2 bg-transparent">
                <a href="tel:+1234567890">
                  <Phone className="h-4 w-4" />
                  +1 (234) 567-890
                </a>
              </Button>
              <Button asChild variant="outline" className="gap-2 bg-transparent">
                <a href="mailto:sales@alexmotors.com">
                  <Mail className="h-4 w-4" />
                  sales@alexmotors.com
                </a>
              </Button>
              <Button onClick={handleNegotiate} className="gap-2">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Related Cars */}
        {relatedCars.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedCars.map((relatedCar) => (
                <CarCard key={relatedCar.id} car={relatedCar} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
