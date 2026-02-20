"use client";

import React from "react"

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Fuel, Gauge, Calendar } from "lucide-react";
import type { Car } from "@/lib/data";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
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

  const handleNegotiate = (e: React.MouseEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hi! I'm interested in the ${car.year} ${car.brand} ${car.name} listed at ${formatPrice(car.price)}. I would like to discuss the price. Reference ID: ${car.id}`
    );
    window.open(`https://wa.me/1234567890?text=${message}`, "_blank");
  };

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 bg-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={car.image || "/placeholder.svg"}
          alt={`${car.brand} ${car.name}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {car.isNew && (
            <Badge className="bg-primary text-primary-foreground">New</Badge>
          )}
          {car.isFeatured && (
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardContent className="p-5">
        <div className="space-y-4">
          {/* Header */}
          <div>
            <p className="text-sm text-muted-foreground font-medium">
              {car.brand}
            </p>
            <h3 className="font-serif text-lg font-semibold text-foreground line-clamp-1">
              {car.name}
            </h3>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-3 py-3 border-y border-border">
            <div className="flex flex-col items-center text-center">
              <Calendar className="h-4 w-4 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">{car.year}</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Gauge className="h-4 w-4 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">
                {formatMileage(car.mileage)} mi
              </span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Fuel className="h-4 w-4 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">
                {car.fuelType}
              </span>
            </div>
          </div>

          {/* Price & Actions */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-primary">
                {formatPrice(car.price)}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={handleNegotiate}
                className="gap-1.5 bg-transparent"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Negotiate</span>
              </Button>
            </div>
          </div>

          {/* View Details */}
          <Button asChild className="w-full">
            <Link href={`/cars/${car.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
