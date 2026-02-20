import { Shield, Award, Clock, Users, ThumbsUp, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Quality Assured",
    description:
      "Every vehicle undergoes a rigorous 150-point inspection by our certified technicians before joining our inventory.",
  },
  {
    icon: Award,
    title: "Award-Winning Service",
    description:
      "Recognized as the region's top dealership for customer satisfaction five years running.",
  },
  {
    icon: Clock,
    title: "Fast & Easy Process",
    description:
      "From browsing to driving home, our streamlined process gets you behind the wheel faster.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Our knowledgeable staff brings decades of combined experience in the luxury automotive industry.",
  },
  {
    icon: ThumbsUp,
    title: "Fair Pricing",
    description:
      "Transparent, competitive pricing with no hidden fees. What you see is what you pay.",
  },
  {
    icon: Headphones,
    title: "Lifetime Support",
    description:
      "Our relationship doesn't end at the sale. Enjoy dedicated support for as long as you own your vehicle.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium tracking-wider uppercase text-primary">
            Why Alex Motors
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
            Experience the Difference
          </h2>
          <p className="text-muted-foreground mt-4">
            For over 25 years, we've built our reputation on trust,
            transparency, and an unwavering commitment to excellence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-card rounded-lg border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
