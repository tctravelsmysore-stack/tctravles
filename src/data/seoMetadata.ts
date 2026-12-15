import { SITE_CONFIG, canonicalUrl } from '../config/siteConfig';
import { LANDING_PAGES, LandingPageConfig } from './landingPages';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
}

const CORE_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'Car Rental & Taxi Service in Mysore with Driver | TC Travels',
    description:
      'Car rental with driver in Mysore: cabs, Innova Crysta, Tempo Travellers and buses for local trips, airport drops, Coorg, Ooty and tour packages. Get a free quote.',
  },
  '/about': {
    path: '/about',
    title: 'About TC Travels | Travel Agency in Mysore, Karnataka',
    description:
      'Learn about TC Travels in Mysuru, Karnataka—chauffeur-driven vehicle rentals, acting drivers for customer cars, and customized South India tour itineraries.',
  },
  '/vehicles': {
    path: '/vehicles',
    title: 'Vehicles for Rent in Mysore | Innova, Ertiga, Tempo, Bus',
    description:
      'Hire an Etios, Swift, Ertiga, Tavera, Innova, Innova Crysta, Tempo Traveller, Force Urbania or a 20, 24 or 50 seater bus in Mysore, always with a driver.',
  },
  '/driver-services': {
    path: '/driver-services',
    title: 'Driver Service in Mysore | Local & Outstation Drivers',
    description:
      'Have your own car? Hire experienced local and outstation drivers in Mysuru for one-day duties, multi-day trips, hill drives, and corporate travel.',
  },
  '/tour-packages': {
    path: '/tour-packages',
    title: 'Mysore Tour Packages | Temple, Hill & Honeymoon Trips',
    description:
      'Explore Mysuru temple tours, Karnataka temple circuits, Coorg & Ooty honeymoon tours, Munnar, Wayanad, Chikmagalur & Kudremukh trekking trips with driver.',
  },
  '/custom-trip-planner': {
    path: '/custom-trip-planner',
    title: 'Plan a Trip from Mysore | Custom Tour Itinerary & Cab',
    description:
      'Design a personalized chauffeur-driven travel itinerary from Mysuru by selecting destinations, trip duration, passenger count, and vehicle category.',
  },
  '/gallery': {
    path: '/gallery',
    title: 'Vehicle & Travel Photos | TC Travels Mysore',
    description:
      'View illustrative vehicle classes and scenic destinations covered by TC Travels across Mysuru, Coorg, Ooty, Wayanad, Munnar, Kudremukh, and heritage temples.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact TC Travels Mysore | Call +91 9741422544',
    description:
      'Contact TC Travels in Mysuru, Karnataka for chauffeur-driven vehicles, airport transfers, driver services, and tour quotes. Call or WhatsApp +91 9741422544.',
  },
  '/photo-credits': {
    path: '/photo-credits',
    title: 'Photo Credits | TC Travels Mysore',
    description: 'Photographers and licences for the vehicle and travel photos used on the TC Travels website.',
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
    image: `${SITE_CONFIG.siteUrl}/images/hero-mysore.webp`,
    logo: `${SITE_CONFIG.siteUrl}/images/tc-travels-logo.webp`,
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
    question: 'Which vehicles do you have?',
    answer:
      'Etios and Swift (4 seater), Innova, Innova Crysta, Ertiga and Tavera (7 seater), Tempo Traveller (13 seater), Force Urbania (10, 13 or 17 seater), and buses with 20, 24 or 50 seats. Every vehicle comes with a driver.',
  },
  {
    question: 'How much does a car with driver cost per km in Mysore?',
    answer:
      'Outstation rates start from ₹12 per km for Swift, ₹13 for Etios, ₹16 for Ertiga and Tavera, ₹19 for Innova and Innova Crysta, and ₹22 for Tempo Traveller, for at least 300 km a day. Driver allowance is ₹350 to ₹900 per day. Toll, parking and state permits are extra.',
  },
  {
    question: 'How many km can I travel in a day?',
    answer:
      'Outstation trips are charged for at least 300 km for each day of the booking, for every vehicle. So a 2 day trip is charged for at least 600 km. If you travel more, the extra km cost the same per km rate.',
  },
  {
    question: 'Can I hire only a driver in Mysore for my own car?',
    answer:
      'Yes. We provide local Mysuru drivers and outstation drivers for customer-owned vehicles for one-day or multi-day journeys.',
  },
  {
    question: 'How do quotations and booking confirmations work?',
    answer:
      'Send your name and number, or call or WhatsApp +91 9741422544. We check vehicle availability, explain the price, and confirm the booking only after you agree.',
  },
];

export function getLandingSchemas(page: LandingPageConfig): Record<string, unknown>[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel, item: canonicalUrl(page.path) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      description: page.metaDescription,
      url: canonicalUrl(page.path),
      areaServed: 'Mysuru, Karnataka, India',
      provider: {
        '@type': 'TravelAgency',
        name: SITE_CONFIG.businessName,
        url: canonicalUrl('/'),
        telephone: SITE_CONFIG.phoneDisplay,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];
}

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
