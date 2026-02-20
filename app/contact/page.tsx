import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Alex Motors. Visit our showroom, call us, or send a message. We're here to help you find your perfect vehicle.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+1 (234) 567-890", "+1 (234) 567-891"],
    action: "tel:+1234567890",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@alexmotors.com", "sales@alexmotors.com"],
    action: "mailto:info@alexmotors.com",
  },
  {
    icon: MapPin,
    title: "Location",
    details: ["1234 Luxury Lane", "Beverly Hills, CA 90210"],
    action: "https://maps.google.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Sat: 9AM - 8PM", "Sunday: 10AM - 6PM"],
    action: null,
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-sm font-medium tracking-wider uppercase text-primary-foreground/70">
                Get In Touch
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-2 mb-6">
                Contact Us
              </h1>
              <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed">
                Have questions about a vehicle or our services? We're here to
                help. Reach out to us through any of the channels below.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">
                      {info.title}
                    </h3>
                    {info.details.map((detail, i) =>
                      info.action ? (
                        <a
                          key={i}
                          href={info.action}
                          className="block text-muted-foreground hover:text-primary transition-colors"
                        >
                          {detail}
                        </a>
                      ) : (
                        <p key={i} className="text-muted-foreground">
                          {detail}
                        </p>
                      )
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and our team will get back to you
                  within 24 hours.
                </p>
                <ContactForm />
              </div>

              {/* Map */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Visit Our Showroom
                </h2>
                <p className="text-muted-foreground mb-8">
                  Experience our premium collection in person. Our expert team
                  is ready to assist you.
                </p>
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.0316988889147!2d-118.40037!3d34.06865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1642530000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Alex Motors Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6 text-left">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    What are your financing options?
                  </h3>
                  <p className="text-muted-foreground">
                    We offer flexible financing solutions with competitive rates
                    through our network of trusted lenders. Our finance team
                    will work with you to find the best option for your budget.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Do you accept trade-ins?
                  </h3>
                  <p className="text-muted-foreground">
                    Yes! We accept trade-ins of any make or model. Our team
                    provides fair, market-based appraisals and can complete the
                    process same-day.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Can I schedule a test drive?
                  </h3>
                  <p className="text-muted-foreground">
                    Absolutely! Contact us by phone, email, or through the form
                    above to schedule a test drive at your convenience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
