import { ServiceMode } from '../types/booking';
import { assetUrl } from '../utils/assets';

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
  vehicleOptions: string[];
  routeOrServiceNotes: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ to: string; label: string }>;
}

export const LANDING_PAGES: LandingPageConfig[] = [
  {
    slug: 'car-rental-in-mysore-with-driver',
    path: '/car-rental-in-mysore-with-driver',
    metaTitle: 'Car Rental in Mysore with Driver | Chauffeur-Driven Cabs – TC Travels',
    metaDescription:
      'Book chauffeur-driven car rentals in Mysuru for local sightseeing, outstation trips, and airport transfers. Hatchbacks, Sedans, SUVs, and Innova Crysta with driver. No self-drive rentals.',
    breadcrumbLabel: 'Car Rental in Mysore with Driver',
    eyebrow: 'Chauffeur-Driven Cars • No Self-Drive Rentals',
    h1: 'Car Rental in Mysore with Professional Driver',
    intro:
      'Explore Mysuru city and South India comfortably in clean, chauffeur-driven Hatchbacks, Sedans, SUVs, and MUVs. Every TC Travels car rental includes an experienced driver—we do not offer self-drive cars.',
    image: assetUrl('images/fleet-sedan.webp'),
    imageAlt: 'Chauffeur-driven AC sedan car rental in Mysuru with TC Travels',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: 'Sedan',
    defaultDestination: 'Mysuru Local / Outstation',
    defaultPackageName: '',
    highlights: [
      'Every car booking includes a trained local & highway chauffeur (No self-drive)',
      'Doorstep pickup across Mysuru, railway station & Mysuru Airport (MYQ)',
      'Hatchbacks, Sedans, SUVs, MUVs, Innova & Innova Crysta available on enquiry',
      'Confirmed availability and clear quotation shared directly on WhatsApp',
    ],
    vehicleOptions: ['Hatchback', 'Sedan', 'SUV', 'MUV', 'Innova', 'Innova Crysta', 'Luxury Vehicles'],
    routeOrServiceNotes: [
      'Local Mysuru half-day/full-day sightseeing (Mysore Palace, Chamundi Hills, Brindavan Gardens)',
      'Outstation trips to Coorg, Ooty, Wayanad, Chikmagalur, Bengaluru, and Tirupati',
      'Vehicles are arranged from TC Travels or verified partner fleet depending on your schedule',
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
          'Submit your dates and route in the two-step enquiry form below. Once your Enquiry ID is generated, continue on WhatsApp for confirmed availability and a complete fare breakdown.',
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
      'Hire a chauffeur-driven Toyota Innova or Innova Crysta in Mysuru for family vacations, corporate guests, and South India tours. No self-drive. Request a quote from TC Travels.',
    breadcrumbLabel: 'Innova Crysta Rental Mysore',
    eyebrow: 'Premium Chauffeur-Driven MPV • 6–7 Passengers',
    h1: 'Innova & Innova Crysta Rental in Mysore',
    intro:
      'Travel in spacious captain-seat comfort across Karnataka, Tamil Nadu, and Kerala with a seasoned chauffeur. Ideal for 6 to 7 passengers (excluding driver) on family holidays and executive trips.',
    image: assetUrl('images/hero-mysore.webp'),
    imageAlt: 'Toyota Innova Crysta chauffeur-driven rental in Mysuru near Mysore Palace',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: 'Innova Crysta',
    defaultDestination: 'Outstation Tour from Mysuru',
    defaultPackageName: '',
    highlights: [
      '6 or 7 passenger configurations (excluding driver) with automatic climate control',
      'Senior-friendly ride quality for multi-day temple and hill-station circuits',
      'Experienced outstation chauffeur included (No self-drive)',
      'Roof luggage carrier option available on request during enquiry',
    ],
    vehicleOptions: ['Innova', 'Innova Crysta', 'SUV', 'MUV'],
    routeOrServiceNotes: [
      'Popular routes: Mysuru to Coorg, Ooty, Munnar, Chikmagalur, Tirupati, and BLR Airport',
      'Images represent vehicle class; exact fleet assignment is confirmed upon enquiry',
    ],
    faqs: [
      {
        question: 'How many passengers fit comfortably in an Innova Crysta?',
        answer:
          'Innova and Innova Crysta vehicles accommodate 6 or 7 passengers excluding the driver, depending on whether you prefer 6-seater captain seats or 7-seater bench layout.',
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
    metaTitle: 'Tempo Traveller Rental Mysore | 12, 17 & 20-Seater with Driver – TC Travels',
    metaDescription:
      'Book 12-seater, 17-seater, and 20-seater Tempo Travellers in Mysuru with experienced drivers for family tours, weddings, pilgrimages, and corporate outings.',
    breadcrumbLabel: 'Tempo Traveller Rental Mysore',
    eyebrow: 'Group Travel with Chauffeur • 12, 17 & 20 Seaters',
    h1: 'Tempo Traveller Rental in Mysore (12, 17 & 20-Seater)',
    intro:
      'Keep your whole family, trekking group, or wedding party together in one comfortable Tempo Traveller driven by an experienced commercial chauffeur.',
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: 'Chauffeur-driven Tempo Traveller rental in Mysuru for group tours',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultVehicleType: '12-Seater Tempo Traveller',
    defaultDestination: 'Group Tour from Mysuru',
    defaultPackageName: 'Group Tours',
    highlights: [
      '12-seater, 17-seater, and 20-seater options (capacities exclude driver)',
      'AC and Non-AC variants confirmed based on availability',
      'Pushback seating and dedicated rear/carrier luggage space',
      'Professional group-tour chauffeur included (No self-drive)',
    ],
    vehicleOptions: ['12-Seater Tempo Traveller', '17-Seater Tempo Traveller', '20-Seater Tempo Traveller', 'Mini Bus'],
    routeOrServiceNotes: [
      'Frequently booked for Tirupati, Dharmasthala, Coorg, Ooty, Munnar, and Kudremukh',
      'Arranged via TC Travels and verified partner fleet operators',
    ],
    faqs: [
      {
        question: 'Can I choose between 12, 17, and 20-seater Tempo Travellers?',
        answer:
          'Yes. Select your preferred seating capacity in the enquiry form, and our Mysuru desk will confirm availability and quotation for your dates.',
      },
      {
        question: 'Are AC and Non-AC Tempo Travellers both available?',
        answer:
          'Yes, both AC and Non-AC options can be requested depending on your route and vehicle availability.',
      },
    ],
    relatedLinks: [
      { to: '/bus-rental-mysore', label: 'Mini Bus & 30/40/50-Seater Bus Rental' },
      { to: '/mysore-temple-tour-packages', label: 'Temple Tour Packages' },
      { to: '/karnataka-trekking-tours-from-mysore', label: 'Trekking Tours from Mysore' },
    ],
  },
  {
    slug: 'bus-rental-mysore',
    path: '/bus-rental-mysore',
    metaTitle: 'Bus Rental Mysore | Mini Bus, 30, 40 & 50-Seater Coach Hire – TC Travels',
    metaDescription:
      'Hire Mini Bus, 30-seater, 40-seater, and 50-seater tourist buses with experienced crew in Mysuru for weddings, corporate trips, college tours, and pilgrimages.',
    breadcrumbLabel: 'Bus Rental Mysore',
    eyebrow: 'Tourist Coaches with Crew • Mini Bus to 50-Seater',
    h1: 'Bus Rental in Mysore (Mini Bus, 30, 40 & 50-Seater)',
    intro:
      'Coordinated tourist coaches for weddings, corporate conferences, institutional excursions, and multi-day South India tours—operated by licensed commercial bus crew.',
    image: assetUrl('images/fleet-bus.webp'),
    imageAlt: 'Chauffeur-driven tourist coach bus rental in Mysuru Karnataka',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Corporate / Event Travel',
    defaultVehicleType: '30-Seater Bus',
    defaultDestination: 'Group Bus Tour from Mysuru',
    defaultPackageName: 'Group Tours',
    highlights: [
      'Mini Bus (21–27), 30-Seater, 40-Seater, and 50-Seater coaches (excl. crew)',
      'AC and Non-AC coach options confirmed on enquiry',
      'Under-floor / dedicated luggage bays for multi-day tours',
      'Experienced heavy-vehicle driver & crew included',
    ],
    vehicleOptions: ['Mini Bus', '30-Seater Bus', '40-Seater Bus', '50-Seater Bus'],
    routeOrServiceNotes: [
      'Ideal for Mysuru marriage shuttles, educational trips, and corporate offsites',
      'Interstate permits and route details confirmed transparently in your quotation',
    ],
    faqs: [
      {
        question: 'How early should we enquire for a 40-seater or 50-seater bus in Mysore?',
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
    eyebrow: 'Acting Driver Service • Customer-Owned Vehicles',
    h1: 'Hire a Professional Driver for Your Own Car in Mysore',
    intro:
      'Have your own vehicle? Let our driver take you there! TC Travels supplies verified local and outstation drivers in Mysuru for one-day errands, multi-day trips, hill routes, and corporate cars.',
    image: assetUrl('images/driver-service.webp'),
    imageAlt: 'Acting driver service in Mysuru for customer-owned vehicles',
    serviceMode: 'driver_for_own_car',
    defaultTravelType: 'Driver Only (Customer Own Vehicle)',
    defaultVehicleType: 'Customer Own Vehicle (Driver Only)',
    defaultDestination: 'Mysuru Local / Outstation',
    defaultPackageName: '',
    highlights: [
      'Local Mysuru drivers for errands, hospitals, weddings & full-day duties',
      'Outstation drivers experienced on Bengaluru, Coorg, Ooty & Kerala routes',
      'One-day and multi-day driver bookings tailored to your schedule',
      'Note: Separate from vehicle rental; strictly for your own insured car',
    ],
    vehicleOptions: ['Customer Own Vehicle (Manual / Automatic)'],
    routeOrServiceNotes: [
      'Please specify your car model and Manual/Automatic transmission in Additional Requirements',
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
      'Book a chauffeur-driven cab from Mysuru to Coorg (Madikeri). Sedan, SUV, Innova Crysta & Tempo Traveller with hill-experienced drivers. No self-drive rentals.',
    breadcrumbLabel: 'Mysore to Coorg Cab',
    eyebrow: 'Mysuru → Coorg (~120 km) • Hill-Route Chauffeurs',
    h1: 'Mysore to Coorg Cab with Professional Driver',
    intro:
      'Enjoy a relaxed 3-hour scenic drive from Mysuru to Coorg (Madikeri) in a chauffeur-driven Sedan, SUV, Innova Crysta, or Tempo Traveller.',
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Misty Coorg hills reachable by Mysuru to Coorg cab with driver',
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
    vehicleOptions: ['Sedan', 'SUV', 'MUV', 'Innova Crysta', '12-Seater Tempo Traveller'],
    routeOrServiceNotes: [
      'Pickup from Mysuru city, railway station, hotel, or Mysuru Airport (MYQ)',
      'Custom 2-day, 3-day, or multi-destination Coorg + Wayanad itineraries',
    ],
    faqs: [
      {
        question: 'Which vehicles are best for a Mysore to Coorg trip?',
        answer:
          'Sedans work well for 2–4 passengers, while SUVs, MUVs, and Innova Crystas offer extra space and comfort for families on Coorg hill roads. Groups can book a Tempo Traveller.',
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
      'Book a chauffeur-driven Mysuru to Ooty taxi via Bandipur and Mudumalai. Sedans, SUVs, Innova Crysta & Tempo Travellers with experienced ghat drivers. No self-drive.',
    breadcrumbLabel: 'Mysore to Ooty Taxi',
    eyebrow: 'Mysuru → Ooty (~125 km) • Nilgiri Ghat Chauffeurs',
    h1: 'Mysore to Ooty Taxi with Experienced Ghat Driver',
    intro:
      'Travel smoothly from Mysuru to Ooty and Coonoor across Bandipur and the Nilgiri hairpin bends with drivers experienced on mountain roads.',
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Ooty tea estates accessible by Mysuru to Ooty taxi with driver',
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
    vehicleOptions: ['Sedan', 'SUV', 'MUV', 'Innova Crysta', '12-Seater Tempo Traveller', 'Mini Bus'],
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
      'Reliable chauffeur-driven Mysuru to Kempegowda International Airport (BLR) and Bangalore cabs. Sedans, Innova Crysta & Tempo Travellers for flight pickups & drops.',
    breadcrumbLabel: 'Mysore to Bangalore Airport Cab',
    eyebrow: 'Mysuru ↔ Kempegowda Airport (BLR) • 24/7 Flight Transfers',
    h1: 'Mysore to Bangalore Airport Cab Service (with Driver)',
    intro:
      'Punctual, stress-free chauffeur-driven pickups and drops between Mysuru and Kempegowda International Airport (BLR) or Bengaluru city via the expressway.',
    image: assetUrl('images/fleet-sedan.webp'),
    imageAlt: 'Mysuru to Bangalore Kempegowda Airport chauffeur-driven sedan cab',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Airport Transfer',
    defaultVehicleType: 'Sedan',
    defaultDestination: 'Kempegowda International Airport (BLR)',
    defaultPackageName: '',
    highlights: [
      'Early-morning and late-night flight pickups/drops coordinated on enquiry',
      'Spacious boot space in Sedans, MUVs, and Innova Crystas for flight luggage',
      'One-way airport drops and round-trip family pickups available',
      'Professional driver included (No self-drive)',
    ],
    vehicleOptions: ['Hatchback', 'Sedan', 'MUV', 'Innova Crysta', '12-Seater Tempo Traveller'],
    routeOrServiceNotes: [
      'Share your flight number and arrival/departure time in Additional Requirements',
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
    eyebrow: 'Spiritual & Pilgrimage Travel • Mysuru & South India',
    h1: 'Mysore & South India Temple Tour Packages',
    intro:
      'Peaceful, unhurried spiritual travel covering Mysuru local temples, Tirupati, Dharmasthala, Kukke Subramanya, Karnataka heritage shrines, and South India temple circuits.',
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Mysuru heritage temple circuit transport from TC Travels',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Tour Package',
    defaultVehicleType: 'Innova Crysta',
    defaultDestination: 'Mysuru / Tirupati / Dharmasthala Temple Circuit',
    defaultPackageName: 'Mysore Temple Tour',
    highlights: [
      'Covers Mysuru, Tirupati, Dharmasthala, Kukke Subramanya & Karnataka circuits',
      'Senior-citizen friendly pacing with doorstep Mysuru pickups',
      'Cars, Innova Crysta, Tempo Travellers, and 30/40/50-seater buses with drivers',
      'Note: Vehicle & driver transport arranged; temple darshan tickets not pre-claimed',
    ],
    vehicleOptions: ['Sedan', 'MUV', 'Innova Crysta', '12/17/20-Seater Tempo Traveller', '30/40/50-Seater Bus'],
    routeOrServiceNotes: [
      'Choose 1-day Mysuru temple tour or 2–10 day Karnataka & South India circuits',
      'No fabricated package prices or hotel claims—custom quote provided on enquiry',
    ],
    faqs: [
      {
        question: 'Can large family groups book a Tempo Traveller or bus for Tirupati or Dharmasthala?',
        answer:
          'Yes, 12, 17, and 20-seater Tempo Travellers as well as 30, 40, and 50-seater buses are available on enquiry with experienced crew.',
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
    eyebrow: 'Private Chauffeur-Driven Escapes for Couples',
    h1: 'Honeymoon Packages from Mysore',
    intro:
      'Enjoy complete privacy and comfort with a dedicated chauffeur-driven Sedan, SUV, or Innova Crysta to Coorg, Ooty, Wayanad, Munnar, and Kerala.',
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Misty Coorg and Wayanad hills for honeymoon packages from Mysuru',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Tour Package',
    defaultVehicleType: 'Sedan',
    defaultDestination: 'Coorg / Ooty / Wayanad Honeymoon',
    defaultPackageName: 'Coorg Honeymoon',
    highlights: [
      'Private AC vehicle with courteous chauffeur (No self-drive)',
      'Flexible sightseeing pace tailored around your hotel/resort check-in',
      'Routes: Coorg, Ooty, Wayanad, Munnar, and Kerala circuits',
      'Pickup from Mysuru railway station, hotel, or airport',
    ],
    vehicleOptions: ['Sedan', 'SUV', 'Innova Crysta', 'Luxury Vehicles'],
    routeOrServiceNotes: [
      'Packages are tailored around your preferred dates and stays—we do not invent hotel inclusions',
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
    eyebrow: 'Group Trailhead & Adventure Transport • Western Ghats',
    h1: 'Karnataka Trekking & Adventure Tours from Mysore',
    intro:
      'Reliable group transport from Mysuru to Kudremukh, Tadiandamol, Coorg ridges, Skandagiri, and camping destinations—so your team rests comfortably after the trek.',
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Kudremukh Western Ghats mountain trails in Karnataka',
    serviceMode: 'vehicle_with_driver',
    defaultTravelType: 'Vehicle with Driver — Tour Package',
    defaultVehicleType: '12-Seater Tempo Traveller',
    defaultDestination: 'Kudremukh / Coorg Trek Base',
    defaultPackageName: 'Kudremukh Trekking',
    highlights: [
      'Early-morning & overnight departures to trailheads',
      'SUVs, 12/17/20-seater Tempo Travellers & Mini Buses with drivers',
      'Rested chauffeur drives you safely back after your trek',
      'Note: Forest trek permits & guides are arranged separately per official rules',
    ],
    vehicleOptions: ['SUV', 'MUV', 'Innova', '12-Seater Tempo Traveller', '17-Seater Tempo Traveller', 'Mini Bus'],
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
      { to: '/tempo-traveller-rental-mysore', label: '12/17/20-Seater Tempo Travellers' },
      { to: '/tour-packages', label: 'All Tour Packages' },
    ],
  },
];
