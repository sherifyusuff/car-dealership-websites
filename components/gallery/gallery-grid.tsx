"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "/images/hero-showroom.jpg",
    alt: "Alex Motors Showroom",
    category: "Showroom",
  },
  {
    src: "/images/cars/sedan-black.jpg",
    alt: "Luxury Black Sedan",
    category: "Vehicles",
  },
  {
    src: "/images/cars/suv-white.jpg",
    alt: "Premium White SUV",
    category: "Vehicles",
  },
  {
    src: "/images/cars/sports-red.jpg",
    alt: "Red Sports Car",
    category: "Vehicles",
  },
  {
    src: "/images/cars/convertible-silver.jpg",
    alt: "Silver Convertible",
    category: "Vehicles",
  },
  {
    src: "/images/cars/electric-blue.jpg",
    alt: "Blue Electric Vehicle",
    category: "Vehicles",
  },
  {
    src: "/images/service-center.jpg",
    alt: "Service Center",
    category: "Facilities",
  },
  {
    src: "/images/team.jpg",
    alt: "Our Team",
    category: "Team",
  },
];

const categories = ["All", "Showroom", "Vehicles", "Facilities", "Team"];

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + filteredImages.length) % filteredImages.length
      );
    }
  };

  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="h-8 w-8 text-card opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-card text-sm font-medium">{image.alt}</p>
                <p className="text-card/70 text-xs">{image.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-5xl w-full bg-foreground/95 border-none p-0">
            <div className="relative aspect-video">
              {selectedImage !== null && (
                <Image
                  src={filteredImages[selectedImage].src || "/placeholder.svg"}
                  alt={filteredImages[selectedImage].alt}
                  fill
                  className="object-contain"
                />
              )}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/10 backdrop-blur-sm flex items-center justify-center text-card hover:bg-card/20 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card/10 backdrop-blur-sm flex items-center justify-center text-card hover:bg-card/20 transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card/10 backdrop-blur-sm flex items-center justify-center text-card hover:bg-card/20 transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
            {selectedImage !== null && (
              <div className="p-4 text-center">
                <p className="text-card font-medium">
                  {filteredImages[selectedImage].alt}
                </p>
                <p className="text-card/60 text-sm">
                  {selectedImage + 1} of {filteredImages.length}
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
