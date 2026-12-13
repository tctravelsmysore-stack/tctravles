import { SITE_CONFIG } from '../config/siteConfig';
import { LANDING_PAGES } from './landingPages';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
}

const CORE_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'TC Travels Mysuru | Chauffeur-Driven Car Rentals, Drivers & Tour Packages',
    description:
      'Chauffeur-driven car rentals, Innova Crysta, Tempo Travellers, tourist buses, acting drivers for your own car, and South India tour packages from Mysuru. No self-drive rentals.',
  },
  '/about': {
    path: '/about',
    title: 'About TC Travels Mysuru | Chauffeur-Driven Fleet & Tour Partner',
    description:
      'Learn about TC Travels in Mysuru, Karnataka—chauffeur-driven vehicle rentals, acting drivers for customer cars, and customized South India tour itineraries.',
  },
  '/vehicles': {
    path: '/vehicles',
    title: 'Chauffeur-Driven Vehicle Rental in Mysore | Cars, Innova, Tempo & Bus Hire',
    description:
      'Book Hatchback, Sedan, SUV, MUV, Innova, Innova Crysta, 12/17/20-seater Tempo Traveller, Mini Bus, 30/40/50-seater Buses & Luxury Vehicles in Mysuru with driver.',
  },
  '/driver-services': {
    path: '/driver-services',
    title: 'Driver Service in Mysore | Hire Local & Outstation Drivers for Your Car',
    description:
      'Have your own car? Hire experienced local and outstation drivers in Mysuru for one-day duties, multi-day trips, hill drives, and corporate travel.',
  },
  '/tour-packages': {
    path: '/tour-packages',
    title: 'Mysore Tour Packages | Temple, Honeymoon, Hill Station & Trekking Tours',
    description:
      'Explore Mysuru temple tours, Karnataka temple circuits, Coorg & Ooty honeymoon tours, Munnar, Wayanad, Chikmagalur & Kudremukh trekking trips with driver.',
  },
  '/custom-trip-planner': {
    path: '/custom-trip-planner',
    title: 'Custom Trip Planner from Mysore | Personalized Itinerary – TC Travels',
    description:
      'Design a personalized chauffeur-driven travel itinerary from Mysuru by selecting destinations, trip duration, passenger count, and vehicle category.',
  },
  '/gallery': {
    path: '/gallery',
    title: 'Travel & Fleet Class Gallery | TC Travels Mysuru Karnataka',
    description:
      'View illustrative vehicle classes and scenic destinations covered by TC Travels across Mysuru, Coorg, Ooty, Wayanad, Munnar, Kudremukh, and heritage temples.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact TC Travels Mysuru | Request Travel Quote (+91 9741422544)',
    description:
      'Contact TC Travels in Mysuru, Karnataka for chauffeur-driven vehicles, airport transfers, driver services, and tour quotes. Call or WhatsApp +91 9741422544.',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | TC Travels Mysuru',
    description:
      'Read how TC Travels Mysuru collects, uses, and protects enquiry details submitted through our website booking forms and WhatsApp.',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | TC Travels Mysuru',
    description:
      'Review booking enquiry guidelines, our strictly chauffeur-driven (no self-drive) policy, and driver service terms for TC Travels Mysuru.',
  },
};

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  ...CORE_ROUTE_SEO,
  ...Object.fromEntries(
    LANDING_PAGES.map((lp) => [
      lp.path,
      {
        path: lp.path,
        title: lp.metaTitle,
        description: lp.metaDescription,
      },
    ]),
  ),
};

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: SITE_CONFIG.businessName,
    description:
      'Chauffeur-driven travel agency in Mysuru, Karnataka offering car rentals with driver, Innova Crysta, Tempo Travellers, tourist buses, acting drivers for customer vehicles, and South India tour packages. No self-drive rentals.',
    url: `${SITE_CONFIG.siteUrl}/`,
    telephone: SITE_CONFIG.phoneDisplay,
    areaServed: SITE_CONFIG.serviceRegions.map((region) => ({
      '@type': 'Place',
      name: region,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mysuru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
      ...(SITE_CONFIG.streetAddress ? { streetAddress: SITE_CONFIG.streetAddress } : {}),
    },
    ...(SITE_CONFIG.googleBusinessProfileUrl ? { sameAs: [SITE_CONFIG.googleBusinessProfileUrl] } : {}),
  };
}

export const HOME_FAQS = [
  {
    question: 'Does TC Travels provide self-drive car rentals in Mysore?',
    answer:
      'No. TC Travels strictly provides chauffeur-driven vehicle rentals—every vehicle comes with a professional driver. If you already have your own vehicle, you can hire an experienced driver through our Driver Services.',
  },
  {
    question: 'What vehicle categories are available with a driver?',
    answer:
      'We arrange Hatchbacks, Sedans, SUVs, MUVs, Toyota Innova & Innova Crysta, Luxury Vehicles, 12/17/20-seater Tempo Travellers, Mini Buses, and 30/40/50-seater tourist buses—every vehicle includes a driver.',
  },
  {
    question: 'Can I hire only a driver in Mysore for my own car?',
    answer:
      'Yes. We provide local Mysuru drivers and outstation drivers for customer-owned vehicles for one-day or multi-day journeys.',
  },
  {
    question: 'How do quotations and booking confirmations work?',
    answer:
      'Submit your trip details in our two-step Booking Enquiry form. Once saved with a unique Enquiry ID, continue on WhatsApp (+91 9741422544) to receive confirmed vehicle availability and a clear quotation.',
  },
];

export function getFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
