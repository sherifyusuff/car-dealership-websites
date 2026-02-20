"use client";

import React from "react"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Send,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Cars", href: "/cars" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const vehicleTypes = [
  { name: "Sedans", href: "/cars?category=Sedan" },
  { name: "SUVs", href: "/cars?category=SUV" },
  { name: "Sports Cars", href: "/cars?category=Sports" },
  { name: "Convertibles", href: "/cars?category=Convertible" },
  { name: "Electric Vehicles", href: "/cars?category=Electric" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await fetch("/api/forms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "newsletter",
            data: { email },
          }),
        });
        setSubscribed(true);
        setEmail("");
      } catch (error) {
        console.error("Newsletter signup error:", error);
      }
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/alex-motors-logo.png"
                alt="Alex Motors"
                width={200}
                height={80}
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm opacity-80 leading-relaxed">
              Your trusted destination for premium vehicles since 2001. We
              provide exceptional service and the finest selection of luxury
              automobiles.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicle Types */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">
              Vehicle Types
            </h3>
            <ul className="space-y-3">
              {vehicleTypes.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h3 className="font-serif text-lg font-semibold">Get In Touch</h3>
            <div className="space-y-4 text-sm">
              <a href="tel:+1234567890" className="flex items-center gap-3">
                <Phone className="h-4 w-4 opacity-70" />
                <span className="opacity-80">+1 (234) 567-890</span>
              </a>
              <a
                href="mailto:info@alexmotors.com"
                className="flex items-center gap-3"
              >
                <Mail className="h-4 w-4 opacity-70" />
                <span className="opacity-80">info@alexmotors.com</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 opacity-70 mt-0.5" />
                <span className="opacity-80">
                  1234 Luxury Lane
                  <br />
                  Beverly Hills, CA 90210
                </span>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="font-medium mb-3">Newsletter</h4>
              {subscribed ? (
                <p className="text-sm opacity-80">
                  Thank you for subscribing!
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                    required
                  />
                  <Button
                    type="submit"
                    size="icon"
                    variant="secondary"
                    className="shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-70">
            <p>&copy; 2026 Alex Motors. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:opacity-100">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:opacity-100">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
