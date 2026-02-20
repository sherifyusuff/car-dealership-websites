import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

const serviceHighlights = [
  "Comprehensive vehicle inspection",
  "Flexible financing options",
  "Trade-in valuations",
  "Extended warranty programs",
  "Certified pre-owned vehicles",
  "Professional detailing service",
];

export function ServicesPreview() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="/images/service-center.jpg"
                alt="Alex Motors Service Center"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl max-w-xs hidden md:block">
              <div className="text-4xl font-bold font-serif">25+</div>
              <div className="text-sm opacity-80 mt-1">
                Years of Excellence in Automotive Service
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-sm font-medium tracking-wider uppercase text-primary">
              Our Services
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              Complete Automotive Solutions
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              From finding your dream car to keeping it in pristine condition,
              Alex Motors offers a comprehensive suite of services designed to
              exceed your expectations at every turn.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {serviceHighlights.map((service, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-foreground">{service}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button asChild className="gap-2">
                <Link href="/services">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Schedule Service</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
