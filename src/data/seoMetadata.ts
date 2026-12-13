import { SITE_CONFIG } from '../config/siteConfig';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  h1?: string;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'TC Travels Mysore | Best Travel Agency, Car Rental & Tour Packages in Mysore',
    description:
      'Explore vehicles, hire professional drivers, and book customized Karnataka & South India tour packages with TC Travels in Mysore. Call or WhatsApp +91 9741422544.',
    keywords:
      'Travel agency in Mysore, Best travels in Mysore, Car rental in Mysore, Taxi service in Mysore, Vehicle rental in Mysore, Tempo Traveller in Mysore, Bus rental in Mysore, Driver service in Mysore',
  },
  '/about': {
    path: '/about',
    title: 'About TC Travels Mysore | Trusted Local & Outstation Travel Partner',
    description:
      'Learn about TC Travels in Mysore, Karnataka—our commitment to well-maintained vehicles, experienced chauffeurs, transparent bookings, and dedicated customer support.',
    keywords:
      'Best travels in Mysore, Travel agency in Mysore, Mysore outstation cab service, Trusted travels Mysore Karnataka',
  },
  '/vehicles': {
    path: '/vehicles',
    title: 'Vehicle Rental in Mysore | Cars, Innova Crysta, Tempo Traveller & Bus Rental',
    description:
      'Book Hatchback, Sedan, SUV, MUV, Innova Crysta, 12/17/20-seater Tempo Traveller, Mini Bus, 30/40/50-seater Buses & Luxury Vehicles in Mysore with TC Travels.',
    keywords:
      'Car rental in Mysore, Vehicle rental in Mysore, Taxi service in Mysore, Tempo Traveller in Mysore, Bus rental in Mysore, Innova Crysta rental Mysore, Outstation cab service Mysore',
  },
  '/driver-services': {
    path: '/driver-services',
    title: 'Driver Service in Mysore | Hire Local & Outstation Drivers for Your Car',
    description:
      'Have your own car? Hire experienced, verified local and outstation drivers in Mysore for one-day city errands or multi-day South India journeys with TC Travels.',
    keywords:
      'Driver service in Mysore, Hire driver in Mysore, Acting driver Mysore, Outstation driver service Mysore, Car driver for hire Mysore',
  },
  '/tour-packages': {
    path: '/tour-packages',
    title: 'Mysore Tour Packages | Temple, Honeymoon, Hill Station & Trekking Tours',
    description:
      'Discover Mysore tour packages, Karnataka temple tours, Tirupati trips, Coorg & Ooty honeymoon packages, Munnar, Wayanad, Chikmagalur & Kudremukh trekking trips.',
    keywords:
      'Mysore tour packages, Karnataka temple tour packages, Honeymoon packages from Mysore, Trekking packages Karnataka, Family tour packages from Mysore, Mysore to Coorg taxi, Mysore to Ooty taxi',
  },
  '/custom-trip-planner': {
    path: '/custom-trip-planner',
    title: 'Custom Trip Planner | Build Your Own Itinerary from Mysore – TC Travels',
    description:
      'Design a personalized travel itinerary from Mysore by choosing your destinations, travel dates, passenger count, and vehicle preferences with TC Travels.',
    keywords:
      'Custom tour packages Mysore, Mysore to Coorg taxi, Mysore to Bangalore cab, Mysore airport taxi service, Outstation cab service Mysore',
  },
  '/gallery': {
    path: '/gallery',
    title: 'Travel & Fleet Gallery | TC Travels Mysore Karnataka',
    description:
      'View TC Travels Mysore fleet categories and scenic South India destinations including Mysore, Coorg, Ooty, Wayanad, Munnar, Kudremukh, and heritage temples.',
    keywords:
      'TC Travels Mysore photos, Tempo Traveller Mysore gallery, Mysore sightseeing places, South India road trips',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact TC Travels Mysore | Book Cabs, Drivers & Packages (+91 9741422544)',
    description:
      'Reach TC Travels in Mysore, Karnataka for vehicle bookings, airport transfers, driver enquiries, and tour quotations. Call or WhatsApp +91 9741422544.',
    keywords:
      'TC Travels Mysore contact number, Taxi service in Mysore phone number, Mysore airport taxi service, Car rental in Mysore contact',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | TC Travels Mysore',
    description:
      'Read how TC Travels Mysore collects, uses, and protects customer enquiry details submitted through our website booking forms and WhatsApp.',
    keywords: 'TC Travels Mysore privacy policy',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | TC Travels Mysore',
    description:
      'Review booking enquiry guidelines, quotation confirmation, vehicle usage, and driver service terms for TC Travels Mysore.',
    keywords: 'TC Travels Mysore terms and conditions',
  },
};

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: SITE_CONFIG.businessName,
    description:
      'Travel agency in Mysore, Karnataka offering car rentals, Innova Crysta, Tempo Travellers, tourist buses, driver services for customer vehicles, and South India tour packages.',
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.phoneDisplay,
    areaServed: SITE_CONFIG.serviceRegions.map((region) => ({
      '@type': 'Place',
      name: region,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mysore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
      ...(SITE_CONFIG.streetAddress ? { streetAddress: SITE_CONFIG.streetAddress } : {}),
    },
    ...(SITE_CONFIG.googleBusinessProfileUrl ? { sameAs: [SITE_CONFIG.googleBusinessProfileUrl] } : {}),
  };
}

export const HOME_FAQS = [
  {
    question: 'What vehicle categories can I book with TC Travels in Mysore?',
    answer:
      'TC Travels offers 14 vehicle categories for local and outstation travel: Hatchback cars, Sedan cars, SUVs, MUVs, Innova & Innova Crysta, Tempo Travellers, 12-seater, 17-seater, and 20-seater vehicles, Mini Buses, 30-seater, 40-seater, and 50-seater buses, plus Luxury vehicles.',
  },
  {
    question: 'Can I hire only a driver in Mysore for my own car?',
    answer:
      'Yes. TC Travels provides experienced local and outstation drivers for customer-owned vehicles for one-day Mysore trips or multi-day outstation tours.',
  },
  {
    question: 'How do I get a quotation and confirm my booking?',
    answer:
      'Submit your travel details through our Booking Enquiry form. Once your enquiry is saved with a unique Enquiry ID, you can continue directly on WhatsApp (+91 9741422544) with all your trip details pre-filled to receive availability and pricing confirmation.',
  },
  {
    question: 'Do you provide Mysore to Bangalore Airport and Coorg / Ooty cabs?',
    answer:
      'Yes, we arrange reliable pickups and drops between Mysore and Kempegowda International Airport (BLR), Mysore Airport (MYQ), Coorg, Ooty, Wayanad, Chikmagalur, Tirupati, Munnar, and across South India.',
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

