import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { stats } from "@/lib/data";
import { ArrowRight, Award, Users, Target, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Alex Motors - over 25 years of excellence in the automotive industry. Our story, values, and commitment to customer satisfaction.",
};

const values = [
  {
    icon: Award,
    title: "Excellence",
    description:
      "We strive for excellence in everything we do, from vehicle selection to customer service.",
  },
  {
    icon: Users,
    title: "Integrity",
    description:
      "Honest, transparent dealings build lasting relationships with our customers.",
  },
  {
    icon: Target,
    title: "Quality",
    description:
      "Every vehicle in our inventory meets the highest standards of quality and reliability.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Our love for automobiles drives us to share the best experiences with our customers.",
  },
];

const timeline = [
  {
    year: "2001",
    title: "The Beginning",
    description:
      "Alex Motors was founded with a simple vision: to provide exceptional vehicles with unmatched service.",
  },
  {
    year: "2008",
    title: "Expansion",
    description:
      "Opened our flagship showroom in Beverly Hills, becoming a destination for luxury car enthusiasts.",
  },
  {
    year: "2015",
    title: "Digital Innovation",
    description:
      "Launched our online platform, making it easier than ever for customers to browse and purchase vehicles.",
  },
  {
    year: "2020",
    title: "Sustainability Focus",
    description:
      "Expanded our electric vehicle lineup, committing to a sustainable automotive future.",
  },
  {
    year: "2026",
    title: "Today",
    description:
      "Continuing to set the standard for premium automotive retail with over 15,000 vehicles sold.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-sm font-medium tracking-wider uppercase text-primary-foreground/70">
                Our Story
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-2 mb-6">
                Driven by Passion, Defined by Excellence
              </h1>
              <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed">
                For over two decades, Alex Motors has been the premier
                destination for discerning drivers seeking exceptional vehicles
                and unparalleled service.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-card border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/images/hero-showroom.jpg"
                    alt="Alex Motors Showroom"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl max-w-xs hidden md:block">
                  <div className="text-3xl font-bold font-serif">Since 2001</div>
                  <div className="text-sm opacity-80 mt-1">
                    A Quarter Century of Excellence
                  </div>
                </div>
              </div>

              <div>
                <span className="text-sm font-medium tracking-wider uppercase text-primary">
                  Who We Are
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  More Than Just a Dealership
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Alex Motors was born from a passion for exceptional
                    automobiles and a commitment to redefining the car buying
                    experience. What started as a small family business has grown
                    into one of the region's most respected automotive
                    dealerships.
                  </p>
                  <p>
                    Our founder, Jonathan Mitchell, believed that purchasing a
                    vehicle should be as enjoyable as driving one. This
                    philosophy continues to guide everything we do today, from
                    the vehicles we select for our inventory to the way we serve
                    each customer.
                  </p>
                  <p>
                    We don't just sell cars; we help people find the perfect
                    vehicle to match their lifestyle, needs, and dreams. Every
                    member of our team shares this dedication to excellence and
                    customer satisfaction.
                  </p>
                </div>
                <Button asChild className="mt-8 gap-2">
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium tracking-wider uppercase text-primary">
                Our Values
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                What Drives Us
              </h2>
              <p className="text-muted-foreground mt-4">
                These core values shape every interaction and decision at Elite
                Motors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card p-8 rounded-lg border border-border text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium tracking-wider uppercase text-primary">
                Our Journey
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                Milestones Along the Way
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-8 mb-12 last:mb-0">
                  <div className="shrink-0 w-20 text-right">
                    <span className="font-serif text-2xl font-bold text-primary">
                      {item.year}
                    </span>
                  </div>
                  <div className="relative pb-12 last:pb-0">
                    <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-primary" />
                    {index !== timeline.length - 1 && (
                      <div className="absolute left-1.5 top-5 w-px h-full bg-border -translate-x-1/2" />
                    )}
                    <div className="pl-8">
                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-sm font-medium tracking-wider uppercase text-primary">
                  Our Team
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Meet the Experts
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our team of automotive professionals brings decades of
                  combined experience to every customer interaction. From sales
                  consultants to certified technicians, every team member is
                  committed to exceeding your expectations.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We invest heavily in training and development to ensure our
                  staff stays at the forefront of automotive knowledge and
                  customer service excellence.
                </p>
                <Button asChild>
                  <Link href="/contact">Join Our Team</Link>
                </Button>
              </div>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/images/team.jpg"
                  alt="Alex Motors Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Visit our showroom or browse our online inventory to discover why
              thousands of customers trust Alex Motors.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/cars">Browse Inventory</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
