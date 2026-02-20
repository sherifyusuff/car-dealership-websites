"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Discover Automotive Excellence",
    subtitle: "Premium Collection 2026",
    description:
      "Experience the finest selection of luxury vehicles, handpicked for discerning drivers who demand nothing but the best.",
    cta: "Explore Collection",
    image: "/images/hero-showroom.jpg",
  },
  {
    title: "Performance Meets Luxury",
    subtitle: "Sports & Supercars",
    description:
      "From track-ready performance to refined elegance, find your perfect driving companion in our exclusive sports car collection.",
    cta: "View Sports Cars",
    image: "/images/cars/sports-red.jpg",
  },
  {
    title: "The Future is Electric",
    subtitle: "Electric Vehicles",
    description:
      "Embrace sustainable luxury with our range of premium electric vehicles. Zero emissions, unlimited excitement.",
    cta: "Discover EVs",
    image: "/images/cars/electric-blue.jpg",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="max-w-2xl">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 absolute"
              }`}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-primary/20 text-primary-foreground rounded-full backdrop-blur-sm border border-primary-foreground/20">
                {slide.subtitle}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-card mb-6 leading-tight text-balance">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-card/80 mb-8 leading-relaxed max-w-xl">
                {slide.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/cars">
                    {slide.cta}
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-transparent border-card/30 text-card hover:bg-card/10 hover:text-card"
                >
                  <Link href="/contact">
                    <Play className="h-5 w-5" />
                    Book a Test Drive
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-1/2 translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full bg-card/10 backdrop-blur-sm border border-card/20 flex items-center justify-center text-card hover:bg-card/20 transition-colors pointer-events-auto"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full bg-card/10 backdrop-blur-sm border border-card/20 flex items-center justify-center text-card hover:bg-card/20 transition-colors pointer-events-auto"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-primary"
                : "w-2 bg-card/50 hover:bg-card/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 text-card/60">
        <span className="text-xs tracking-widest uppercase rotate-90 origin-center translate-y-8">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-card/60 to-transparent" />
      </div>
    </section>
  );
}
