import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Car,
  CreditCard,
  RefreshCw,
  Wrench,
  Shield,
  FileText,
  ArrowRight,
  Check,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive automotive services from Alex Motors - vehicle sales, financing, trade-ins, maintenance, warranty programs, and more.",
};

const services = [
  {
    icon: Car,
    title: "Vehicle Sales",
    description:
      "Browse our extensive collection of premium vehicles. From luxury sedans to high-performance sports cars, find your perfect match with expert guidance.",
    features: [
      "Curated selection of premium vehicles",
      "Comprehensive vehicle history reports",
      "Professional pre-purchase inspections",
      "Personalized vehicle matching",
    ],
  },
  {
    icon: CreditCard,
    title: "Financing Solutions",
    description:
      "Flexible financing options tailored to your needs. Work with our finance specialists to find competitive rates and terms that make luxury accessible.",
    features: [
      "Competitive interest rates",
      "Flexible payment terms",
      "Quick approval process",
      "Multiple lender options",
    ],
  },
  {
    icon: RefreshCw,
    title: "Trade-In Program",
    description:
      "Get the best value for your current vehicle with our fair and transparent trade-in process. Instant appraisals and competitive offers.",
    features: [
      "Free instant appraisals",
      "Competitive market-based offers",
      "Same-day trade completion",
      "Any make or model accepted",
    ],
  },
  {
    icon: Wrench,
    title: "Service & Maintenance",
    description:
      "Factory-trained technicians using genuine parts to keep your vehicle performing at its peak. State-of-the-art service facility.",
    features: [
      "Factory-trained technicians",
      "Genuine OEM parts",
      "Complimentary loaner vehicles",
      "Convenient online scheduling",
    ],
  },
  {
    icon: Shield,
    title: "Warranty Programs",
    description:
      "Extended warranty options for complete peace of mind. Comprehensive coverage that protects your investment for years to come.",
    features: [
      "Bumper-to-bumper coverage",
      "Powertrain protection plans",
      "Roadside assistance included",
      "Nationwide coverage network",
    ],
  },
  {
    icon: FileText,
    title: "Insurance Services",
    description:
      "Partner with leading insurers to provide competitive rates. Comprehensive coverage options to protect your vehicle investment.",
    features: [
      "Multiple carrier options",
      "Competitive premium rates",
      "Gap insurance available",
      "Bundle discounts offered",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Browse & Select",
    description:
      "Explore our inventory online or visit our showroom to find vehicles that match your preferences.",
  },
  {
    step: "02",
    title: "Test Drive",
    description:
      "Schedule a test drive to experience your chosen vehicle firsthand and ensure it meets your expectations.",
  },
  {
    step: "03",
    title: "Financing",
    description:
      "Work with our finance team to secure the best rates and terms for your purchase.",
  },
  {
    step: "04",
    title: "Drive Home",
    description:
      "Complete the paperwork and drive away in your new vehicle, backed by our commitment to service.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-sm font-medium tracking-wider uppercase text-primary-foreground/70">
                What We Offer
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-2 mb-6">
                Complete Automotive Solutions
              </h1>
              <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed">
                From finding your dream car to maintaining it for years to come,
                Alex Motors provides comprehensive services designed to exceed
                your expectations.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <CardTitle className="font-serif text-xl">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium tracking-wider uppercase text-primary">
                How It Works
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                Your Journey to the Perfect Vehicle
              </h2>
              <p className="text-muted-foreground mt-4">
                We've streamlined the car buying process to make it as smooth
                and enjoyable as possible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="text-6xl font-serif font-bold text-primary/10 mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-8 -right-4 h-6 w-6 text-primary/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Center Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/images/service-center.jpg"
                  alt="Alex Motors Service Center"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-sm font-medium tracking-wider uppercase text-primary">
                  Service Center
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  State-of-the-Art Facilities
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our service center features the latest diagnostic equipment
                  and is staffed by factory-trained technicians who specialize
                  in luxury and premium vehicles. We treat every car as if it
                  were our own.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-foreground">
                      Advanced diagnostic equipment
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-foreground">
                      Climate-controlled service bays
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-foreground">
                      Comfortable customer lounge
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-foreground">
                      Complimentary car wash with service
                    </span>
                  </li>
                </ul>
                <Button asChild>
                  <Link href="/contact">Schedule Service</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-primary-foreground/80 text-lg">
                  Contact us today to learn more about our services or schedule
                  an appointment.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">Contact Us</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <a href="tel:+1234567890">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
