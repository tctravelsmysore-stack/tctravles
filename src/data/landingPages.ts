import { ServiceMode } from '../types/booking';
import { assetUrl } from '../utils/assets';
import { LANDING_EXTRAS } from './landingExtras';
import { MORE_LANDING_PAGES } from './landingPagesMore';

export interface LandingPageConfig {
  slug: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  serviceMode: ServiceMode;
  defaultTravelType: string;
  defaultVehicleType: string;
  defaultDestination: string;
  defaultPackageName: string;
  highlights: string[];
  routeOrServiceNotes: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ to: string; label: string }>;
}

const BASE_LANDING_PAGES: LandingPageConfig[] = [
  {
    slug: 'car-rental-in-mysore-with-driver',
    path: '/car-rental-in-mysore-with-driver',
    metaTitle: 'Car Rental in Mysore with Driver | Chauffeur-Driven Cabs – TC Travels',
    metaDescription:
      'Car rental in Mysore with an experienced driver. Etios, Swift, Ertiga, Tavera, Innova and Crysta for local and outstation trips. Get a free quote today.',
    breadcrumbLabel: 'Car Rental in Mysore with Driver',
    eyebrow: 'Cars and cabs, always with a driver',
    h1: 'Car Rental in Mysore with Driver',
    intro: 'Hire an Etios, Swift, Ertiga, Tavera, Innova or Innova Crysta with an experienced driver for city travel, airport drops and trips across South India.',
    image: assetUrl('images/fleet-innova-crysta.webp'),
    imageAlt: 'White Toyota Innova Crysta, 7 seater with driver',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: '',
    defaultDestination: '',
    defaultPackageName: '',
    highlights: [
      'Every car booking includes a trained local & highway chauffeur (No self-drive)',
      'Doorstep pickup across Mysuru, railway station & Mysuru Airport (MYQ)',
      'Etios and Swift for 4 people; Innova, Crysta, Ertiga and Tavera for 7',
      'Confirmed availability and clear quotation shared directly on WhatsApp',
    ],
    routeOrServiceNotes: [
      'Local Mysuru half-day/full-day sightseeing (Mysore Palace, Chamundi Hills, Brindavan Gardens)',
      'Outstation trips to Coorg, Ooty, Wayanad, Chikmagalur, Bengaluru, and Tirupati',
      'Vehicles are arranged from TC Travels or partner fleet depending on your schedule',
    ],
    faqs: [
      {
        question: 'Do you provide self-drive car rentals in Mysore?',
        answer:
          'No. TC Travels does not provide self-drive cars. Every vehicle booking includes a professional chauffeur. If you already own a car, you can hire our acting driver separately.',
      },
      {
        question: 'How do I receive pricing for a car with driver in Mysore?',
        answer:
          'Send your name and number in the form on this page. We will contact you with availability and a complete fare breakdown.',
      },
    ],
    relatedLinks: [
      { to: '/innova-crysta-rental-mysore', label: 'Innova Crysta Rental Mysore' },
      { to: '/driver-for-own-car-mysore', label: 'Hire Driver for Your Own Car' },
      { to: '/mysore-to-bangalore-airport-cab', label: 'Mysore to Bangalore Airport Cab' },
    ],
  },
  {
    slug: 'innova-crysta-rental-mysore',
    path: '/innova-crysta-rental-mysore',
    metaTitle: 'Innova Crysta Rental Mysore | Chauffeur-Driven Family & VIP MPV – TC Travels',
    metaDescription:
      'Hire an Innova or Innova Crysta in Mysore with driver. 7 seater cars for family trips, airport drops and outstation travel. Get a free quote today.',
    breadcrumbLabel: 'Innova Crysta Rental Mysore',
    eyebrow: 'Comfortable 7 seater cars',
    h1: 'Innova Crysta Rental in Mysore with Driver',
    intro: 'Roomy seats, strong AC and a smooth ride for family holidays, airport trips and long drives across Karnataka, Tamil Nadu and Kerala.',
    image: assetUrl('images/fleet-innova-crysta.webp'),
    imageAlt: 'White Toyota Innova Crysta, 7 seater with driver',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: 'Innova Crysta',
    defaultDestination: '',
    defaultPackageName: '',
    highlights: [
      '6 or 7 passenger configurations (excluding driver) with automatic climate control',
      'Senior-friendly ride quality for multi-day temple and hill-station circuits',
      'Experienced outstation chauffeur included (No self-drive)',
      'Roof luggage carrier option available on request during enquiry',
    ],
    routeOrServiceNotes: [
      'Popular routes: Mysuru to Coorg, Ooty, Munnar, Chikmagalur, Tirupati, and BLR Airport',
      'Images represent vehicle class; exact fleet assignment is confirmed upon enquiry',
    ],
    faqs: [
      {
        question: 'How many passengers fit comfortably in an Innova Crysta?',
        answer:
          'Our Innova and Innova Crysta are both 7 seaters. With a lot of luggage, fewer passengers will be more comfortable.',
      },
      {
        question: 'Is a driver included with Innova Crysta bookings?',
        answer:
          'Yes. All Innova and Innova Crysta rentals come with an experienced chauffeur—no self-drive option is offered.',
      },
    ],
    relatedLinks: [
      { to: '/car-rental-in-mysore-with-driver', label: 'All Cars with Driver' },
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg Cab' },
      { to: '/honeymoon-packages-from-mysore', label: 'Honeymoon Packages from Mysore' },
    ],
  },
  {
    slug: 'tempo-traveller-rental-mysore',
    path: '/tempo-traveller-rental-mysore',
    metaTitle: 'Tempo Traveller Rental Mysore | With Driver',
    metaDescription:
      'Hire a 13 seater Tempo Traveller or a 10, 13 or 17 seater Force Urbania in Mysore with driver for family tours, weddings and office trips. Get a free quote.',
    breadcrumbLabel: 'Tempo Traveller Rental Mysore',
    eyebrow: 'One vehicle for the whole group',
    h1: 'Tempo Traveller and Force Urbania Rental in Mysore',
    intro: 'Keep your family, friends or wedding guests together in a 13 seater Tempo Traveller or a 10, 13 or 17 seater Force Urbania, with an experienced driver.',
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: 'White 13 seater Tempo Traveller with driver',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: 'Tempo Traveller',
    defaultDestination: 'Group Tour from Mysuru',
    defaultPackageName: 'Group Tours',
    highlights: [
      'Tempo Traveller with 13 seats; Force Urbania with 10, 13 or 17 seats',
      'AC and Non-AC variants confirmed based on availability',
      'Pushback seating and dedicated rear/carrier luggage space',
      'Professional group-tour chauffeur included (No self-drive)',
    ],
    routeOrServiceNotes: [
      'Frequently booked for Tirupati, Dharmasthala, Coorg, Ooty, Munnar, and Kudremukh',
      'Arranged via TC Travels and partner fleet operators',
    ],
    faqs: [
      {
        question: 'What sizes of van do you have?',
        answer:
          'The Tempo Traveller is a 13 seater. The Force Urbania is available as a 10, 13 or 17 seater. Tell us your group size and we will confirm what is free on your dates.',
      },
      {
        question: 'Are AC and Non-AC Tempo Travellers both available?',
        answer:
          'Yes, both AC and Non-AC options can be requested depending on your route and vehicle availability.',
      },
    ],
    relatedLinks: [
      { to: '/bus-rental-mysore', label: '20, 24 and 50 seater bus rental' },
      { to: '/mysore-temple-tour-packages', label: 'Temple Tour Packages' },
      { to: '/karnataka-trekking-tours-from-mysore', label: 'Trekking Tours from Mysore' },
    ],
  },
  {
    slug: 'bus-rental-mysore',
    path: '/bus-rental-mysore',
    metaTitle: 'Bus Rental Mysore | With Driver',
    metaDescription:
      'Hire a 20, 24 or 50 seater bus in Mysore with driver for weddings, office outings, college trips and temple tours. Get a free quote from TC Travels.',
    breadcrumbLabel: 'Bus Rental Mysore',
    eyebrow: '20, 24 and 50 seater buses',
    h1: 'Bus Rental in Mysore',
    intro: 'Hire a bus with crew for weddings, college trips, office outings and group tours across South India.',
    image: assetUrl('images/fleet-bus-50.webp'),
    imageAlt: 'White 50 seater tourist coach',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Corporate / Event Travel',
    defaultVehicleType: '',
    defaultDestination: 'Group Bus Tour from Mysuru',
    defaultPackageName: 'Group Tours',
    highlights: [
      'Three sizes: 20, 24 and 50 seats',
      'AC and Non-AC coach options confirmed on enquiry',
      'Under-floor / dedicated luggage bays for multi-day tours',
      'Experienced heavy-vehicle driver & crew included',
    ],
    routeOrServiceNotes: [
      'Ideal for Mysuru marriage shuttles, educational trips, and corporate offsites',
      'Interstate permits and route details confirmed transparently in your quotation',
    ],
    faqs: [
      {
        question: 'How early should we book a bus in Mysore?',
        answer:
          'For weddings, holidays, and weekend group tours, we recommend submitting an enquiry as early as possible so coach availability can be confirmed.',
      },
    ],
    relatedLinks: [
      { to: '/tempo-traveller-rental-mysore', label: 'Tempo Traveller Rental Mysore' },
      { to: '/mysore-temple-tour-packages', label: 'South India Pilgrimage Tours' },
      { to: '/contact', label: 'Contact Mysuru Desk' },
    ],
  },
  {
    slug: 'driver-for-own-car-mysore',
    path: '/driver-for-own-car-mysore',
    metaTitle: 'Driver for Own Car Mysore | Hire Acting & Outstation Drivers – TC Travels',
    metaDescription:
      'Have your own car in Mysuru? Hire experienced local and outstation acting drivers for one-day city duties, family trips, hill drives, and corporate travel.',
    breadcrumbLabel: 'Driver for Own Car Mysore',
    eyebrow: 'You bring the car, we bring the driver',
    h1: 'Hire a Driver in Mysore for Your Own Car',
    intro: 'Book an experienced driver for a day in the city, a family function, hill roads or a trip of several days in your own car.',
    image: assetUrl('images/driver-service.webp'),
    imageAlt: 'Acting driver service in Mysuru for customer-owned vehicles',
    serviceMode: 'driver_for_own_car',
    defaultTravelType: 'Driver Only (Customer Own Vehicle)',
    defaultVehicleType: 'Customer Own Vehicle (Driver Only)',
    defaultDestination: '',
    defaultPackageName: '',
    highlights: [
      'Local Mysuru drivers for errands, hospitals, weddings & full-day duties',
      'Outstation drivers experienced on Bengaluru, Coorg, Ooty & Kerala routes',
      'One-day and multi-day driver bookings tailored to your schedule',
      'Note: Separate from vehicle rental; strictly for your own insured car',
    ],
    routeOrServiceNotes: [
      'Please tell us your car model and whether it is manual or automatic',
      'Customer vehicles must have valid RC, insurance, and PUC',
    ],
    faqs: [
      {
        question: 'Can I book a driver for just one day in Mysore?',
        answer:
          'Yes, both one-day local Mysuru driver bookings and multi-day outstation driver bookings are available.',
      },
      {
        question: 'Is this the same as self-drive rental?',
        answer:
          'No. TC Travels never offers self-drive rentals. On this service, you provide your own car and we provide a professional driver.',
      },
    ],
    relatedLinks: [
      { to: '/driver-services', label: 'Driver Services Overview' },
      { to: '/car-rental-in-mysore-with-driver', label: 'Need a Car with Driver Instead?' },
    ],
  },
  {
    slug: 'mysore-to-coorg-cab',
    path: '/mysore-to-coorg-cab',
    metaTitle: 'Mysore to Coorg Cab with Driver | Weekend & Honeymoon Trips – TC Travels',
    metaDescription:
      'Book a chauffeur-driven cab from Mysuru to Coorg (Madikeri). Etios, Ertiga, Innova Crysta & Tempo Traveller with hill-experienced drivers. No self-drive rentals.',
    breadcrumbLabel: 'Mysore to Coorg Cab',
    eyebrow: 'Coffee hills, about 3 hours away',
    h1: 'Mysore to Coorg Cab with Driver',
    intro: 'Travel to Madikeri and the coffee estates with a driver who knows the hill roads. Stop wherever you like on the way.',
    image: assetUrl('images/place-coorg.webp'),
    imageAlt: 'Abbey Falls near Madikeri in Coorg',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: 'Innova Crysta',
    defaultDestination: 'Coorg (Madikeri)',
    defaultPackageName: 'Coorg',
    highlights: [
      'Approximate distance ~120 km (around 3 hours depending on stops)',
      'Drivers familiar with Kushalnagar, Madikeri, Abbey Falls & Dubare routes',
      'Options for couples, families, and groups up to 20+ travellers',
      'Driver included on every booking (No self-drive)',
    ],
    routeOrServiceNotes: [
      'Pickup from Mysuru city, railway station, hotel, or Mysuru Airport (MYQ)',
      'Custom 2-day, 3-day, or multi-destination Coorg + Wayanad itineraries',
    ],
    faqs: [
      {
        question: 'Which vehicles are best for a Mysore to Coorg trip?',
        answer:
          'An Etios works well for up to four people. Families can choose an Ertiga, Innova or Innova Crysta, and groups can book a Tempo Traveller or Force Urbania.',
      },
    ],
    relatedLinks: [
      { to: '/honeymoon-packages-from-mysore', label: 'Coorg Honeymoon Packages' },
      { to: '/mysore-to-ooty-taxi', label: 'Mysore to Ooty Taxi' },
      { to: '/custom-trip-planner', label: 'Plan Coorg + Wayanad Trip' },
    ],
  },
  {
    slug: 'mysore-to-ooty-taxi',
    path: '/mysore-to-ooty-taxi',
    metaTitle: 'Mysore to Ooty Taxi with Driver | Bandipur & Coonoor Route – TC Travels',
    metaDescription:
      'Book a chauffeur-driven Mysuru to Ooty taxi via Bandipur and Mudumalai. Etios, Ertiga, Innova Crysta & Tempo Traveller with experienced ghat drivers. No self-drive.',
    breadcrumbLabel: 'Mysore to Ooty Taxi',
    eyebrow: 'Through Bandipur to the Nilgiris',
    h1: 'Mysore to Ooty Taxi with Driver',
    intro: 'Ride through the Bandipur forest and up to Ooty and Coonoor with a driver who is used to the hairpin bends.',
    image: assetUrl('images/place-ooty.webp'),
    imageAlt: 'Rows of tea bushes near Ooty in the Nilgiris',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: 'Innova Crysta',
    defaultDestination: 'Ooty & Coonoor',
    defaultPackageName: 'Ooty',
    highlights: [
      'Drivers experienced on Bandipur–Mudumalai and Nilgiri ghat sections',
      'Suitable for day returns or 2–4 day Ooty & Coonoor sightseeing trips',
      'Interstate permit details and quote confirmed transparently before departure',
      'Chauffeur-driven only (No self-drive)',
    ],
    routeOrServiceNotes: [
      'Forest highway transit through Bandipur/Mudumalai follows forest department gate timings',
      'Extendable to Coonoor, Pykara, or Wayanad on custom itineraries',
    ],
    faqs: [
      {
        question: 'Can we include Coonoor sightseeing with our Mysore to Ooty cab?',
        answer:
          'Yes. Mention Ooty and Coonoor in your enquiry and our Mysuru desk will tailor your itinerary and vehicle quote accordingly.',
      },
    ],
    relatedLinks: [
      { to: '/honeymoon-packages-from-mysore', label: 'Ooty Honeymoon Tours' },
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg Cab' },
      { to: '/innova-crysta-rental-mysore', label: 'Innova Crysta Rental' },
    ],
  },
  {
    slug: 'mysore-to-bangalore-airport-cab',
    path: '/mysore-to-bangalore-airport-cab',
    metaTitle: 'Mysore to Bangalore Airport Cab (BLR) | Punctual Transfers – TC Travels',
    metaDescription:
      'Reliable chauffeur-driven Mysuru to Kempegowda International Airport (BLR) and Bangalore cabs. Etios, Ertiga, Innova Crysta & Tempo Traveller for flight pickups & drops.',
    breadcrumbLabel: 'Mysore to Bangalore Airport Cab',
    eyebrow: 'Doorstep to Kempegowda Airport',
    h1: 'Mysore to Bangalore Airport Cab',
    intro: 'Book a cab from your door in Mysore to Bangalore Airport (BLR), or a pickup from arrivals back home, timed around your flight.',
    image: assetUrl('images/place-airport.webp'),
    imageAlt: 'Kempegowda International Airport, Bangalore',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Airport Transfer',
    defaultVehicleType: '',
    defaultDestination: 'Kempegowda International Airport (BLR)',
    defaultPackageName: '',
    highlights: [
      'Early-morning and late-night flight pickups/drops coordinated on enquiry',
      'Room for flight luggage in the Etios, Ertiga and Innova Crysta',
      'One-way airport drops and round-trip family pickups available',
      'Professional driver included (No self-drive)',
    ],
    routeOrServiceNotes: [
      'Share your flight number and arrival or departure time',
      'Also available for Mysuru Airport (MYQ) and Mysuru Railway Station transfers',
    ],
    faqs: [
      {
        question: 'Do you arrange early-morning Mysore to Bangalore Airport cabs?',
        answer:
          'Yes. Mention your flight time and pickup address in Mysuru when submitting your enquiry so we can confirm driver reporting time.',
      },
    ],
    relatedLinks: [
      { to: '/car-rental-in-mysore-with-driver', label: 'Car Rental in Mysore with Driver' },
      { to: '/innova-crysta-rental-mysore', label: 'Innova Crysta for Airport Luggage' },
    ],
  },
  {
    slug: 'mysore-temple-tour-packages',
    path: '/mysore-temple-tour-packages',
    metaTitle: 'Mysore Temple Tour Packages | Karnataka, Tirupati & Dharmasthala – TC Travels',
    metaDescription:
      'Chauffeur-driven Mysuru temple tours, Karnataka temple circuits, Tirupati, Dharmasthala & Kukke Subramanya pilgrimage trips with TC Travels.',
    breadcrumbLabel: 'Mysore Temple Tour Packages',
    eyebrow: 'Pilgrimage trips by car, Tempo Traveller or bus',
    h1: 'Temple Tour Packages from Mysore',
    intro: 'Visit Tirupati, Dharmasthala, Kukke Subramanya and the temples around Mysore at an easy pace, with a vehicle and driver for your family.',
    image: assetUrl('images/place-belur.webp'),
    imageAlt: 'Chennakeshava Temple at Belur',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Tour Package',
    defaultVehicleType: 'Innova Crysta',
    defaultDestination: 'Mysuru / Tirupati / Dharmasthala Temple Circuit',
    defaultPackageName: 'Mysore Temple Tour',
    highlights: [
      'Covers Mysuru, Tirupati, Dharmasthala, Kukke Subramanya & Karnataka circuits',
      'Senior-citizen friendly pacing with doorstep Mysuru pickups',
      'Cars, Tempo Traveller, Force Urbania and 20, 24 or 50 seater buses with drivers',
      'We arrange the vehicle and driver; darshan tickets are booked separately',
    ],
    routeOrServiceNotes: [
      'Choose 1-day Mysuru temple tour or 2–10 day Karnataka & South India circuits',
      'Every trip is planned and quoted for your dates and group size',
    ],
    faqs: [
      {
        question: 'Can large family groups book a Tempo Traveller or bus for Tirupati or Dharmasthala?',
        answer:
          'Yes. We have a 13 seater Tempo Traveller, a 10, 13 or 17 seater Force Urbania, and 20, 24 and 50 seater buses, all with drivers.',
      },
    ],
    relatedLinks: [
      { to: '/tour-packages', label: 'All Tour Packages' },
      { to: '/tempo-traveller-rental-mysore', label: 'Group Tempo Travellers' },
      { to: '/bus-rental-mysore', label: 'Group Tourist Buses' },
    ],
  },
  {
    slug: 'honeymoon-packages-from-mysore',
    path: '/honeymoon-packages-from-mysore',
    metaTitle: 'Honeymoon Packages from Mysore | Coorg, Ooty, Wayanad & Munnar – TC Travels',
    metaDescription:
      'Private chauffeur-driven honeymoon car tours from Mysuru to Coorg, Ooty, Wayanad, Munnar, and Kerala. Request a custom itinerary and quote from TC Travels.',
    breadcrumbLabel: 'Honeymoon Packages from Mysore',
    eyebrow: 'A private car and driver for two',
    h1: 'Honeymoon Packages from Mysore',
    intro: 'Spend a few quiet days in Coorg, Ooty, Wayanad or Munnar. We plan the route and the driving, and you enjoy the trip.',
    image: assetUrl('images/place-munnar.webp'),
    imageAlt: 'Green tea gardens in Munnar',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Tour Package',
    defaultVehicleType: '',
    defaultDestination: 'Coorg / Ooty / Wayanad Honeymoon',
    defaultPackageName: 'Coorg Honeymoon',
    highlights: [
      'Private AC vehicle with courteous chauffeur (No self-drive)',
      'Flexible sightseeing pace tailored around your hotel/resort check-in',
      'Routes: Coorg, Ooty, Wayanad, Munnar, and Kerala circuits',
      'Pickup from Mysuru railway station, hotel, or airport',
    ],
    routeOrServiceNotes: [
      'Trips are planned around your dates and the hotel you choose',
    ],
    faqs: [
      {
        question: 'Can we customize a combined Coorg and Wayanad or Ooty honeymoon route?',
        answer:
          'Yes. Mention your preferred hill stations and trip dates in the enquiry form or use our Custom Trip Planner.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg Cab' },
      { to: '/mysore-to-ooty-taxi', label: 'Mysore to Ooty Taxi' },
      { to: '/custom-trip-planner', label: 'Custom Trip Planner' },
    ],
  },
  {
    slug: 'karnataka-trekking-tours-from-mysore',
    path: '/karnataka-trekking-tours-from-mysore',
    metaTitle: 'Karnataka Trekking Tours from Mysore | Kudremukh, Coorg & Tadiandamol',
    metaDescription:
      'Book chauffeur-driven group vehicles from Mysuru for Coorg trekking, Kudremukh, Tadiandamol, Skandagiri, and Karnataka camping trips.',
    breadcrumbLabel: 'Karnataka Trekking Tours',
    eyebrow: 'Group transport to the Western Ghats',
    h1: 'Trekking Trips from Mysore',
    intro: 'Travel to Kudremukh, Tadiandamol and the Coorg hills with your group, and let a driver bring you home after the trek.',
    image: assetUrl('images/place-tadiandamol.webp'),
    imageAlt: 'View from the top of Tadiandamol in Coorg',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Tour Package',
    defaultVehicleType: 'Tempo Traveller',
    defaultDestination: 'Kudremukh / Coorg Trek Base',
    defaultPackageName: 'Kudremukh Trekking',
    highlights: [
      'Early-morning & overnight departures to trailheads',
      'Cars, Tempo Traveller, Force Urbania and 20 or 24 seater buses with drivers',
      'Rested chauffeur drives you safely back after your trek',
      'Note: Forest trek permits & guides are arranged separately per official rules',
    ],
    routeOrServiceNotes: [
      'Covers Coorg Trekking, Kudremukh, Tadiandamol, Skandagiri, Sakleshpur & Dandeli',
    ],
    faqs: [
      {
        question: 'Does TC Travels include forest trekking permits?',
        answer:
          'We provide dedicated chauffeur-driven transport to and from trek bases and homestays. Official forest permits must be booked directly through the respective forest department portals.',
      },
    ],
    relatedLinks: [
      { to: '/tempo-traveller-rental-mysore', label: 'Tempo Traveller and Force Urbania' },
      { to: '/tour-packages', label: 'All Tour Packages' },
    ],
  },
];

export const LANDING_PAGES: LandingPageConfig[] = [...BASE_LANDING_PAGES, ...MORE_LANDING_PAGES].map(
  (page) => ({ ...page, metaTitle: LANDING_EXTRAS[page.slug].metaTitle ?? page.metaTitle }),
);
