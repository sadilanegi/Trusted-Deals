import { Home, Key, Building2, MapPin, BadgePercent, Scale, Search, ShieldCheck, HeartHandshake, TrendingUp, HandCoins, Headphones } from 'lucide-react';

export const services = [
  {
    id: 1,
    title: "Buy Property",
    description: "Find your dream home with our curated list of premium residential properties across Mumbai.",
    icon: Home,
  },
  {
    id: 2,
    title: "Sell Property",
    description: "Get the best market value for your property with our expert marketing and vast network.",
    icon: BadgePercent,
  },
  {
    id: 3,
    title: "Rent Property",
    description: "Discover high-quality rental properties that match your lifestyle and budget requirements.",
    icon: Key,
  },
  {
    id: 4,
    title: "Commercial Spaces",
    description: "Premium office spaces, retail shops, and commercial properties for your growing business.",
    icon: Building2,
  },
  {
    id: 5,
    title: "Investment Consultation",
    description: "Strategic real estate investment advice to maximize your returns and secure your future.",
    icon: TrendingUp,
  },
  {
    id: 6,
    title: "Legal Support",
    description: "Complete assistance with property documentation, registration, and legal compliance.",
    icon: Scale,
  },
];

export const properties = [
  {
    id: 1,
    title: "Lodha Bellissimo",
    location: "Mahalaxmi, Mumbai",
    price: "₹ 8.5 Cr",
    bedrooms: 4,
    bathrooms: 4,
    area: "3,200 sq ft",
    type: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 2,
    title: "Oberoi Exquisite",
    location: "Goregaon East, Mumbai",
    price: "₹ 4.2 Cr",
    bedrooms: 3,
    bathrooms: 3,
    area: "1,850 sq ft",
    type: "Residential",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 3,
    title: "Hiranandani Gardens",
    location: "Powai, Mumbai",
    price: "₹ 5.8 Cr",
    bedrooms: 3,
    bathrooms: 3,
    area: "2,100 sq ft",
    type: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 4,
    title: "Godrej BKC",
    location: "Bandra Kurla Complex",
    price: "₹ 15.0 Cr",
    bedrooms: 0,
    bathrooms: 2,
    area: "4,500 sq ft",
    type: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 5,
    title: "Rustomjee Elements",
    location: "Juhu, Mumbai",
    price: "₹ 12.5 Cr",
    bedrooms: 5,
    bathrooms: 5,
    area: "4,000 sq ft",
    type: "Residential",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 6,
    title: "Marathon Futurex",
    location: "Lower Parel, Mumbai",
    price: "₹ 22.0 Cr",
    bedrooms: 0,
    bathrooms: 4,
    area: "8,000 sq ft",
    type: "Commercial",
    image: "https://images.unsplash.com/photo-1416331108676-a22ccb276eac?auto=format&fit=crop&q=80&w=1200",
  }
];

export const reasons = [
  {
    id: 1,
    title: "Trusted Guidance",
    description: "Honest and transparent advice putting your interests first in every transaction.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Verified Properties",
    description: "Every property goes through a rigorous legal and quality verification process.",
    icon: Search,
  },
  {
    id: 3,
    title: "Personalized Service",
    description: "Tailored property solutions that match your unique lifestyle and requirements.",
    icon: HeartHandshake,
  },
  {
    id: 4,
    title: "Market Expertise",
    description: "Deep understanding of Mumbai's real estate trends and accurate property valuations.",
    icon: MapPin,
  },
  {
    id: 5,
    title: "Transparent Deals",
    description: "Clear communication with no hidden charges or surprises during the process.",
    icon: HandCoins,
  },
  {
    id: 6,
    title: "Dedicated Support",
    description: "End-to-end assistance from property search to possession and beyond.",
    icon: Headphones,
  }
];

export const statistics = [
  { id: 1, label: "Properties Assisted", value: 200, suffix: "+" },
  { id: 2, label: "Happy Clients", value: 150, suffix: "+" },
  { id: 3, label: "Localities Covered", value: 25, suffix: "+" },
  { id: 4, label: "Real Estate Guidance", value: 100, suffix: "% Trusted" }
];

export const testimonials = [
  {
    id: 1,
    name: "Vikram Sharma",
    role: "Homeowner",
    text: "Trusted Deals made our home buying process incredibly smooth. Ravi Jain's transparency and market knowledge are unmatched.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 2,
    name: "Anita Desai",
    role: "Commercial Investor",
    text: "Finding the right office space was a challenge until we met Kishor Jain. Professional, prompt, and truly client-centric service.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 3,
    name: "Rajesh Mehta",
    role: "Property Seller",
    text: "I sold my apartment through Trusted Deals and got a fantastic price. Their documentation support and transparent dealing gave me peace of mind.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200"
  }
];
