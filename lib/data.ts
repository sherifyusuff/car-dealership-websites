// Car data types
export interface Car {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  year: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  image: string;
  images: string[];
  featured: boolean;
  description: string;
  features: string[];
  specs: {
    engine: string;
    horsepower: string;
    torque: string;
    acceleration: string;
    topSpeed: string;
    fuelEconomy: string;
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  published: boolean;
}

export interface FormSubmission {
  id: string;
  type: "contact" | "quote" | "negotiation" | "newsletter";
  data: Record<string, string>;
  date: string;
  read: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

// Statistics data
export const stats = [
  { label: "Years in Business", value: "25+" },
  { label: "Vehicles Sold", value: "15,000+" },
  { label: "Happy Customers", value: "12,500+" },
  { label: "Expert Staff", value: "50+" },
];

// Cars inventory data
export const cars: Car[] = [
  {
    id: "1",
    name: "Executive Sedan S-Class",
    brand: "Mercedes-Benz",
    category: "Sedan",
    price: 89500,
    year: 2024,
    mileage: 1200,
    fuelType: "Hybrid",
    transmission: "Automatic",
    image: "/images/cars/sedan-black.jpg",
    images: [
      "/images/cars/sedan-black.jpg",
      "/images/cars/sedan-black.jpg",
      "/images/cars/sedan-black.jpg",
    ],
    featured: true,
    description:
      "Experience unparalleled luxury with the Executive Sedan S-Class. This flagship vehicle combines cutting-edge technology with timeless elegance, featuring handcrafted interior details and advanced driver assistance systems.",
    features: [
      "Premium Leather Interior",
      "360° Camera System",
      "Adaptive Air Suspension",
      "Burmester Sound System",
      "Heated & Cooled Seats",
      "Panoramic Sunroof",
      "Wireless Charging",
      "Night Vision Assist",
    ],
    specs: {
      engine: "3.0L Inline-6 Turbo + Electric Motor",
      horsepower: "429 hp",
      torque: "384 lb-ft",
      acceleration: "0-60 mph in 4.9s",
      topSpeed: "155 mph",
      fuelEconomy: "28 mpg combined",
    },
  },
  {
    id: "2",
    name: "Range Rover Sport",
    brand: "Land Rover",
    category: "SUV",
    price: 92000,
    year: 2024,
    mileage: 800,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "/images/cars/suv-white.jpg",
    images: [
      "/images/cars/suv-white.jpg",
      "/images/cars/suv-white.jpg",
      "/images/cars/suv-white.jpg",
    ],
    featured: true,
    description:
      "The Range Rover Sport delivers exceptional on-road dynamics and all-terrain capability. Its striking design and luxurious interior make every journey an extraordinary experience.",
    features: [
      "Terrain Response 2",
      "Meridian Surround Sound",
      "Air Suspension",
      "Configurable Ambient Lighting",
      "Head-Up Display",
      "Gesture Control Blinds",
      "Activity Key",
      "Wade Sensing",
    ],
    specs: {
      engine: "4.4L Twin-Turbo V8",
      horsepower: "523 hp",
      torque: "553 lb-ft",
      acceleration: "0-60 mph in 4.3s",
      topSpeed: "155 mph",
      fuelEconomy: "18 mpg combined",
    },
  },
  {
    id: "3",
    name: "911 Carrera GTS",
    brand: "Porsche",
    category: "Sports",
    price: 145000,
    year: 2024,
    mileage: 500,
    fuelType: "Gasoline",
    transmission: "Manual",
    image: "/images/cars/sports-red.jpg",
    images: [
      "/images/cars/sports-red.jpg",
      "/images/cars/sports-red.jpg",
      "/images/cars/sports-red.jpg",
    ],
    featured: true,
    description:
      "The 911 Carrera GTS represents the perfect balance between everyday usability and track-ready performance. Every detail has been refined for the ultimate driving experience.",
    features: [
      "Sport Chrono Package",
      "PASM Sport Suspension",
      "Rear-Axle Steering",
      "Carbon Ceramic Brakes",
      "Sport Exhaust System",
      "Lightweight Glass",
      "Alcantara Interior",
      "GT Sport Steering Wheel",
    ],
    specs: {
      engine: "3.0L Twin-Turbo Flat-6",
      horsepower: "473 hp",
      torque: "420 lb-ft",
      acceleration: "0-60 mph in 3.1s",
      topSpeed: "193 mph",
      fuelEconomy: "20 mpg combined",
    },
  },
  {
    id: "4",
    name: "Continental GT Convertible",
    brand: "Bentley",
    category: "Convertible",
    price: 265000,
    year: 2024,
    mileage: 350,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "/images/cars/convertible-silver.jpg",
    images: [
      "/images/cars/convertible-silver.jpg",
      "/images/cars/convertible-silver.jpg",
      "/images/cars/convertible-silver.jpg",
    ],
    featured: true,
    description:
      "The Continental GT Convertible is the ultimate grand tourer, combining breathtaking performance with open-air luxury. Hand-crafted excellence meets cutting-edge technology.",
    features: [
      "Naim for Bentley Audio",
      "Diamond Knurling",
      "Rotating Display",
      "Neck Warmer",
      "Mulliner Driving Spec",
      "Acoustic Soft Top",
      "Mood Lighting",
      "Wellness Seats",
    ],
    specs: {
      engine: "6.0L Twin-Turbo W12",
      horsepower: "650 hp",
      torque: "664 lb-ft",
      acceleration: "0-60 mph in 3.7s",
      topSpeed: "207 mph",
      fuelEconomy: "15 mpg combined",
    },
  },
  {
    id: "5",
    name: "Model S Plaid",
    brand: "Tesla",
    category: "Electric",
    price: 108000,
    year: 2024,
    mileage: 1500,
    fuelType: "Electric",
    transmission: "Automatic",
    image: "/images/cars/electric-blue.jpg",
    images: [
      "/images/cars/electric-blue.jpg",
      "/images/cars/electric-blue.jpg",
      "/images/cars/electric-blue.jpg",
    ],
    featured: true,
    description:
      "The Model S Plaid is the quickest production car ever made. With tri-motor all-wheel drive and unmatched acceleration, it redefines what an electric vehicle can achieve.",
    features: [
      "Autopilot",
      "17 inch Cinematic Display",
      "Yoke Steering Wheel",
      "Gaming Computer",
      "Wireless Charging",
      "Premium Audio",
      "HEPA Air Filtration",
      "Full Self-Driving Capability",
    ],
    specs: {
      engine: "Tri Motor Electric AWD",
      horsepower: "1,020 hp",
      torque: "1,050 lb-ft",
      acceleration: "0-60 mph in 1.99s",
      topSpeed: "200 mph",
      fuelEconomy: "120 MPGe",
    },
  },
  {
    id: "6",
    name: "BMW M4 Competition",
    brand: "BMW",
    category: "Sports",
    price: 84000,
    year: 2024,
    mileage: 2100,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "/images/cars/sports-red.jpg",
    images: [
      "/images/cars/sports-red.jpg",
      "/images/cars/sports-red.jpg",
      "/images/cars/sports-red.jpg",
    ],
    featured: false,
    description:
      "The M4 Competition combines everyday practicality with genuine motorsport DNA. Its twin-turbo inline-six delivers thrilling performance while maintaining refinement.",
    features: [
      "M Carbon Bucket Seats",
      "M Drive Professional",
      "Harman Kardon Audio",
      "Adaptive M Suspension",
      "M Carbon Exterior",
      "Head-Up Display",
      "M Track Mode",
      "Live Cockpit Pro",
    ],
    specs: {
      engine: "3.0L Twin-Turbo Inline-6",
      horsepower: "503 hp",
      torque: "479 lb-ft",
      acceleration: "0-60 mph in 3.4s",
      topSpeed: "180 mph",
      fuelEconomy: "19 mpg combined",
    },
  },
  {
    id: "7",
    name: "Audi e-tron GT",
    brand: "Audi",
    category: "Electric",
    price: 106000,
    year: 2024,
    mileage: 900,
    fuelType: "Electric",
    transmission: "Automatic",
    image: "/images/cars/electric-blue.jpg",
    images: [
      "/images/cars/electric-blue.jpg",
      "/images/cars/electric-blue.jpg",
      "/images/cars/electric-blue.jpg",
    ],
    featured: false,
    description:
      "The e-tron GT combines stunning design with sustainable performance. Its quattro electric all-wheel drive delivers instant torque and precise handling.",
    features: [
      "Matrix LED Headlights",
      "Virtual Cockpit Plus",
      "Bang & Olufsen Sound",
      "Adaptive Air Suspension",
      "Recuperation Boost",
      "Massage Seats",
      "Carbon Roof",
      "Night Vision",
    ],
    specs: {
      engine: "Dual Motor Electric AWD",
      horsepower: "522 hp",
      torque: "472 lb-ft",
      acceleration: "0-60 mph in 3.9s",
      topSpeed: "152 mph",
      fuelEconomy: "95 MPGe",
    },
  },
  {
    id: "8",
    name: "Lexus LC 500",
    brand: "Lexus",
    category: "Convertible",
    price: 102000,
    year: 2024,
    mileage: 1800,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "/images/cars/convertible-silver.jpg",
    images: [
      "/images/cars/convertible-silver.jpg",
      "/images/cars/convertible-silver.jpg",
      "/images/cars/convertible-silver.jpg",
    ],
    featured: false,
    description:
      "The LC 500 Convertible is a stunning grand tourer that combines Japanese craftsmanship with emotional design. Its naturally aspirated V8 provides an unforgettable driving soundtrack.",
    features: [
      "Mark Levinson Audio",
      "Active Rear Spoiler",
      "Adaptive Variable Suspension",
      "Color Head-Up Display",
      "Soft-Close Doors",
      "Climate Concierge",
      "Leather-Wrapped Interior",
      "Touch-Free Trunk",
    ],
    specs: {
      engine: "5.0L Naturally Aspirated V8",
      horsepower: "471 hp",
      torque: "398 lb-ft",
      acceleration: "0-60 mph in 4.4s",
      topSpeed: "168 mph",
      fuelEconomy: "20 mpg combined",
    },
  },
];

// Brands available
export const brands = [
  "Mercedes-Benz",
  "Land Rover",
  "Porsche",
  "Bentley",
  "Tesla",
  "BMW",
  "Audi",
  "Lexus",
];

// Categories available
export const categories = [
  "Sedan",
  "SUV",
  "Sports",
  "Convertible",
  "Electric",
];

// Blog posts data
export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "complete-guide-to-electric-vehicles",
    title: "The Complete Guide to Electric Vehicles in 2024",
    excerpt:
      "Everything you need to know about buying, owning, and maintaining an electric vehicle. From charging infrastructure to cost savings.",
    content: `
# The Complete Guide to Electric Vehicles in 2024

Electric vehicles have revolutionized the automotive industry, offering a sustainable and efficient alternative to traditional combustion engines. In this comprehensive guide, we'll explore everything you need to know about EVs.

## Why Choose an Electric Vehicle?

Electric vehicles offer numerous advantages over traditional gas-powered cars:

- **Environmental Benefits**: Zero direct emissions mean cleaner air and a smaller carbon footprint
- **Lower Operating Costs**: Electricity is cheaper than gasoline, and EVs have fewer moving parts requiring maintenance
- **Superior Performance**: Instant torque delivery provides quick acceleration and a responsive driving experience
- **Government Incentives**: Many regions offer tax credits, rebates, and other incentives for EV purchases

## Understanding EV Range

One of the most common concerns for potential EV buyers is range anxiety. However, modern electric vehicles have made significant strides in this area:

- Most new EVs offer 250-350 miles of range on a single charge
- Premium models can exceed 400 miles of range
- Fast-charging networks are rapidly expanding across the country

## Charging Your Electric Vehicle

There are three main levels of EV charging:

1. **Level 1 (120V)**: Standard household outlet - adds 3-5 miles of range per hour
2. **Level 2 (240V)**: Home charging station - adds 25-30 miles of range per hour
3. **Level 3 (DC Fast Charging)**: Public charging stations - can add 100+ miles in 30 minutes

## Our Top Electric Vehicle Picks

At Alex Motors, we offer a carefully curated selection of the finest electric vehicles available. Visit our showroom to experience the future of driving today.
    `,
    image: "/images/blog/ev-guide.jpg",
    category: "Electric Vehicles",
    author: "Sarah Mitchell",
    date: "2024-01-15",
    readTime: "8 min read",
    published: true,
  },
  {
    id: "2",
    slug: "essential-car-maintenance-tips",
    title: "10 Essential Car Maintenance Tips Every Owner Should Know",
    excerpt:
      "Keep your vehicle running smoothly with these expert maintenance tips. From oil changes to tire care, we cover all the basics.",
    content: `
# 10 Essential Car Maintenance Tips Every Owner Should Know

Proper maintenance is key to keeping your vehicle reliable, safe, and valuable. Follow these expert tips to ensure your car stays in top condition.

## 1. Regular Oil Changes

Oil is the lifeblood of your engine. Most vehicles require an oil change every 5,000-7,500 miles, though this varies based on the type of oil and your driving conditions.

## 2. Check Tire Pressure Monthly

Proper tire pressure improves fuel economy, extends tire life, and ensures safe handling. Check your tires when they're cold and maintain the pressure recommended in your owner's manual.

## 3. Replace Air Filters

A clean air filter improves engine performance and fuel efficiency. Check it every 15,000-30,000 miles and replace as needed.

## 4. Monitor Brake Pads

Listen for squealing or grinding sounds when braking. Most brake pads need replacement every 25,000-70,000 miles depending on driving style.

## 5. Keep Fluids Topped Up

Regularly check and maintain proper levels of:
- Engine coolant
- Brake fluid
- Power steering fluid
- Windshield washer fluid

## 6. Replace Windshield Wipers

Wipers should be replaced every 6-12 months or when they start leaving streaks.

## 7. Check Battery Health

Car batteries typically last 3-5 years. Have yours tested annually, especially before extreme weather seasons.

## 8. Rotate Tires Regularly

Tire rotation every 5,000-7,500 miles ensures even wear and extends tire life.

## 9. Maintain Your Lights

Regularly check all lights - headlights, brake lights, turn signals, and reverse lights. Replace bulbs immediately when they burn out.

## 10. Follow Your Service Schedule

Your owner's manual contains a maintenance schedule tailored to your specific vehicle. Following it prevents small issues from becoming major problems.

---

Our certified service center at Alex Motors offers comprehensive maintenance services for all makes and models. Schedule your appointment today!
    `,
    image: "/images/blog/maintenance.jpg",
    category: "Maintenance",
    author: "Michael Thompson",
    date: "2024-01-10",
    readTime: "6 min read",
    published: true,
  },
  {
    id: "3",
    slug: "luxury-suv-comparison-2024",
    title: "Luxury SUV Showdown: Comparing the Best of 2024",
    excerpt:
      "We compare the top luxury SUVs on the market, examining performance, comfort, technology, and value to help you find your perfect match.",
    content: `
# Luxury SUV Showdown: Comparing the Best of 2024

The luxury SUV segment has never been more competitive. Let's compare the top contenders to help you make an informed decision.

## Range Rover Sport

**Starting Price:** $83,000

The Range Rover Sport combines legendary off-road capability with on-road refinement. Its interior sets the standard for luxury, while the new mild-hybrid powertrain improves efficiency.

**Pros:**
- Unmatched off-road ability
- Stunning interior design
- Smooth ride quality

**Cons:**
- Higher price point
- Some reliability concerns

## BMW X5

**Starting Price:** $62,000

The X5 offers the best driving dynamics in the class. Its balanced handling and powerful engine options make it the choice for enthusiasts.

**Pros:**
- Excellent driving dynamics
- Powerful engine options
- Advanced technology

**Cons:**
- Firm ride on sport models
- Premium features cost extra

## Mercedes-Benz GLE

**Starting Price:** $58,000

The GLE provides exceptional comfort and cutting-edge technology. Its E-Active suspension system virtually eliminates body roll.

**Pros:**
- Supremely comfortable
- Advanced MBUX system
- Strong safety features

**Cons:**
- Complex infotainment learning curve
- Some options are pricey

## Our Recommendation

Each SUV excels in different areas. Visit Alex Motors to test drive all three and discover which one suits your lifestyle best.
    `,
    image: "/images/cars/suv-white.jpg",
    category: "Comparisons",
    author: "David Chen",
    date: "2024-01-05",
    readTime: "7 min read",
    published: true,
  },
];

// Services data
export const services: Service[] = [
  {
    id: "1",
    title: "Vehicle Sales",
    description:
      "Browse our extensive collection of premium and luxury vehicles, featuring the latest models from top manufacturers.",
    icon: "car",
    features: [
      "Wide selection of brands",
      "Competitive pricing",
      "Trade-in options",
      "Extended warranties",
    ],
  },
  {
    id: "2",
    title: "Financing Solutions",
    description:
      "Flexible financing options tailored to your budget. Work with our finance team to find the perfect payment plan.",
    icon: "banknote",
    features: [
      "Low interest rates",
      "Flexible terms",
      "Quick approval",
      "Bad credit options",
    ],
  },
  {
    id: "3",
    title: "Trade-In Program",
    description:
      "Get the best value for your current vehicle with our transparent trade-in evaluation process.",
    icon: "repeat",
    features: [
      "Fair market valuations",
      "Instant offers",
      "Any make or model",
      "No obligation",
    ],
  },
  {
    id: "4",
    title: "Service Center",
    description:
      "Our state-of-the-art service center staffed by certified technicians keeps your vehicle running perfectly.",
    icon: "wrench",
    features: [
      "Factory-trained technicians",
      "Genuine parts",
      "Loaner vehicles",
      "Express service",
    ],
  },
  {
    id: "5",
    title: "Detailing Services",
    description:
      "Professional detailing services to keep your vehicle looking showroom-new inside and out.",
    icon: "sparkles",
    features: [
      "Interior cleaning",
      "Paint correction",
      "Ceramic coating",
      "Paint protection film",
    ],
  },
  {
    id: "6",
    title: "Insurance Partners",
    description:
      "Connect with our trusted insurance partners to find coverage that protects your investment.",
    icon: "shield",
    features: [
      "Multiple providers",
      "Competitive rates",
      "Gap insurance",
      "Extended coverage",
    ],
  },
];

// Testimonials data
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "James Richardson",
    role: "Business Executive",
    content:
      "The team at Alex Motors made buying my Mercedes S-Class an absolute pleasure. Their attention to detail and personalized service exceeded all my expectations.",
    rating: 5,
  },
  {
    id: "2",
    name: "Emily Watson",
    role: "Tech Entrepreneur",
    content:
      "I was impressed by the knowledge and professionalism of the sales team. They helped me find the perfect Tesla for my needs and made the entire process seamless.",
    rating: 5,
  },
  {
    id: "3",
    name: "Robert Chen",
    role: "Architect",
    content:
      "Outstanding service from start to finish. The financing options were flexible, and the after-sales support has been exceptional. Highly recommend Alex Motors!",
    rating: 5,
  },
  {
    id: "4",
    name: "Sarah Thompson",
    role: "Medical Professional",
    content:
      "This is my third vehicle from Alex Motors. Their consistent quality and customer care keep me coming back. Best dealership experience in the city.",
    rating: 5,
  },
];

// Gallery images data
export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/images/gallery/showroom-1.jpg",
    alt: "Alex Motors Showroom",
    category: "Showroom",
  },
  {
    id: "2",
    src: "/images/gallery/showroom-2.jpg",
    alt: "Customer Lounge",
    category: "Showroom",
  },
  {
    id: "3",
    src: "/images/cars/sedan-black.jpg",
    alt: "Luxury Sedan",
    category: "Vehicles",
  },
  {
    id: "4",
    src: "/images/cars/suv-white.jpg",
    alt: "Premium SUV",
    category: "Vehicles",
  },
  {
    id: "5",
    src: "/images/cars/sports-red.jpg",
    alt: "Sports Car",
    category: "Vehicles",
  },
  {
    id: "6",
    src: "/images/cars/convertible-silver.jpg",
    alt: "Convertible",
    category: "Vehicles",
  },
  {
    id: "7",
    src: "/images/cars/electric-blue.jpg",
    alt: "Electric Vehicle",
    category: "Vehicles",
  },
  {
    id: "8",
    src: "/images/service-center.jpg",
    alt: "Service Center",
    category: "Service",
  },
  {
    id: "9",
    src: "/images/team.jpg",
    alt: "Our Team",
    category: "Team",
  },
  {
    id: "10",
    src: "/images/hero-showroom.jpg",
    alt: "Main Showroom",
    category: "Showroom",
  },
];

// Dealer WhatsApp number
export const dealerWhatsApp = "+1234567890";

// Company info
export const companyInfo = {
  name: "Alex Motors",
  tagline: "Where Luxury Meets Excellence",
  address: "1234 Automotive Drive, Suite 100",
  city: "Los Angeles, CA 90001",
  phone: "+1 (555) 123-4567",
  email: "info@alexmotors.com",
  hours: {
    weekdays: "9:00 AM - 8:00 PM",
    saturday: "10:00 AM - 6:00 PM",
    sunday: "11:00 AM - 5:00 PM",
  },
  social: {
    facebook: "https://facebook.com/alexmotors",
    instagram: "https://instagram.com/alexmotors",
    twitter: "https://twitter.com/alexmotors",
    youtube: "https://youtube.com/alexmotors",
  },
};
