import { assetUrl } from '../utils/assets';

export type PackageCategory =
  | 'Temple and Spiritual Tours'
  | 'Honeymoon Tours'
  | 'Hill-Station and Mountain Trips'
  | 'Trekking and Adventure'
  | 'Family, Group and Corporate Tours';

export interface TourPackageItem {
  id: string;
  title: string;
  category: PackageCategory;
  destination: string;
  description: string;
  duration: string;
  idealGroupSize: string;
  pickupLocation: string;
  availableVehicles: string;
  highlights: string[];
  /**
   * Keep null until the business owner confirms final package tariffs.
   * Never display mock or fabricated prices.
   */
  confirmedStartingPrice: string | null;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  'Temple and Spiritual Tours',
  'Honeymoon Tours',
  'Hill-Station and Mountain Trips',
  'Trekking and Adventure',
  'Family, Group and Corporate Tours',
];

export const TOUR_PACKAGES: TourPackageItem[] = [
  // 1. Temple and Spiritual Tours
  {
    id: 'mysore-temple-tour',
    title: 'Mysore Temple Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Mysuru & Srirangapatna',
    description:
      'Chauffeur-driven spiritual circuit covering Chamundi Hills, Srirangapatna Ranganathaswamy Temple, and Nanjangud.',
    duration: '1 Day (Customizable)',
    idealGroupSize: '2 – 20+ Travellers',
    pickupLocation: 'Mysuru City / Railway Station / Hotel',
    availableVehicles: 'Hatchback, Sedan, Innova Crysta, 12/17-Seater Tempo Traveller',
    highlights: [
      'Chamundeshwari Temple Darshan',
      'Srirangapatna Ranganathaswamy Temple',
      'Nanjangud Srikanteshwara Temple',
      'Dedicated Driver (No Self-Drive)',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Mysuru heritage architecture and temple tour route with TC Travels',
    featured: true,
  },
  {
    id: 'karnataka-temple-tour',
    title: 'Karnataka Temple Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Belur, Halebidu, Shravanabelagola, Horanadu & Udupi',
    description:
      'Multi-day Karnataka temple and heritage travel with drivers experienced in temple darshan schedules.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: 'Families & Pilgrimage Groups',
    pickupLocation: 'Mysuru / Bengaluru',
    availableVehicles: 'Sedan, MUV, Innova Crysta, Tempo Traveller, Tourist Bus',
    highlights: [
      'Belur & Halebidu Temples',
      'Sringeri & Horanadu Circuit',
      'Udupi Sri Krishna Matha',
      'Doorstep Pickup & Drop',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Karnataka temple tour transport service from Mysuru',
  },
  {
    id: 'south-india-temple-tour',
    title: 'South India Temple Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Karnataka, Tamil Nadu & Andhra Pradesh',
    description:
      'Coordinated multi-state pilgrimage travel connecting Madurai, Rameswaram, Kanchipuram, Tirupati, and Mysuru.',
    duration: '5 – 10 Days (Customizable)',
    idealGroupSize: '4 – 50 Travellers',
    pickupLocation: 'Mysuru / Mysuru Region',
    availableVehicles: 'Innova, Innova Crysta, 12/17/20-Seater Tempo, 30/40/50-Seater Bus',
    highlights: [
      'Multi-State Pilgrimage Route',
      'Coordinated Group Vehicles',
      'Experienced Highway Crew',
      'Flexible Custom Stops',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'South India pilgrimage temple circuit from Mysuru',
  },
  {
    id: 'tirupati-tour',
    title: 'Tirupati Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Tirumala & Tirupati',
    description:
      'Dedicated Mysuru to Tirupati vehicle & driver arrangements for family and group pilgrimage visits.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20+ Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, SUV, Innova Crysta, Tempo Traveller, Mini Bus',
    highlights: [
      'Direct Mysuru–Tirupati Transfer',
      'Padmavathi Temple Access',
      'Senior-Citizen Friendly Pacing',
      'Professional Highway Chauffeur',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Mysuru to Tirupati chauffeur-driven pilgrimage vehicle service',
  },
  {
    id: 'dharmasthala-kukke-tour',
    title: 'Dharmasthala and Kukke Subramanya Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Dharmasthala & Kukke Subramanya',
    description:
      'Comfortable ghat-route pilgrimage travel from Mysuru to Kukke Subramanya and Dharmasthala.',
    duration: '2 Days (Customizable)',
    idealGroupSize: '2 – 30 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, MUV, Innova, Innova Crysta, Tempo Traveller, Mini Bus',
    highlights: [
      'Kukke Subramanya Darshan Transit',
      'Sri Kshetra Dharmasthala Transit',
      'Ghat-Experienced Chauffeurs',
      'Custom Family Pacing',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Dharmasthala and Kukke Subramanya temple trip from Mysuru',
  },

  // 2. Honeymoon Tours
  {
    id: 'coorg-honeymoon',
    title: 'Coorg Honeymoon',
    category: 'Honeymoon Tours',
    destination: 'Coorg (Madikeri & Kodagu)',
    description:
      'Private chauffeur-driven hill drives through Coorg coffee estates, misty viewpoints, and waterfalls.',
    duration: '3 Days / 2 Nights (Customizable)',
    idealGroupSize: 'Couples (Private Car with Driver)',
    pickupLocation: 'Mysuru City / Airport / Station',
    availableVehicles: 'Sedan, SUV, Innova Crysta, Luxury Sedan',
    highlights: [
      'Raja’s Seat & Abbey Falls Route',
      'Mandalpatti Approach Transfers',
      'Private AC Chauffeur-Driven Car',
      'Flexible Resort Pickup & Drop',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Misty Coorg hills for private honeymoon travel from Mysuru',
    featured: true,
  },
  {
    id: 'ooty-honeymoon',
    title: 'Ooty Honeymoon',
    category: 'Honeymoon Tours',
    destination: 'Ooty & Coonoor',
    description:
      'Scenic Nilgiri mountain journey via Bandipur forest corridor with experienced hill drivers.',
    duration: '3 – 4 Days (Customizable)',
    idealGroupSize: 'Couples (Private Car with Driver)',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, SUV, Innova Crysta, Luxury Sedan',
    highlights: [
      'Bandipur Forest Transit',
      'Coonoor Tea Valley Drives',
      'Pykara & Doddabetta Sightseeing',
      'Private Chauffeur Throughout',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Ooty and Coonoor tea plantations for honeymoon trips from Mysuru',
  },
  {
    id: 'munnar-honeymoon',
    title: 'Munnar Honeymoon',
    category: 'Honeymoon Tours',
    destination: 'Munnar, Kerala',
    description:
      'Private outstation travel from Mysuru to Munnar’s rolling tea gardens and misty viewpoints.',
    duration: '4 – 5 Days (Customizable)',
    idealGroupSize: 'Couples (Private Car with Driver)',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, Innova, Innova Crysta',
    highlights: [
      'Top Station & Mattupetty Drives',
      'Tea Estate Scenic Routes',
      'Dedicated Outstation Chauffeur',
      'Unhurried Sightseeing Schedule',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Munnar rolling tea estates for Kerala honeymoon road trips',
  },
  {
    id: 'wayanad-honeymoon',
    title: 'Wayanad Honeymoon',
    category: 'Honeymoon Tours',
    destination: 'Wayanad, Kerala',
    description:
      'Short, peaceful drive from Mysuru into Wayanad’s green forests, lakes, and misty hilltops.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: 'Couples (Private Car with Driver)',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Hatchback, Sedan, SUV, Innova Crysta',
    highlights: [
      'Banasura Sagar & Pookode Lake',
      'Lakkidi Ghat Viewpoint',
      'Quick 3-Hour Drive from Mysuru',
      'Private Chauffeur Service',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Wayanad green hills for romantic weekend trips from Mysuru',
  },
  {
    id: 'kerala-honeymoon',
    title: 'Kerala Honeymoon',
    category: 'Honeymoon Tours',
    destination: 'Munnar, Thekkady & Alleppey',
    description:
      'Extended private road itinerary across Munnar hills, Thekkady spice valleys, and Alleppey.',
    duration: '5 – 7 Days (Customizable)',
    idealGroupSize: 'Couples (Private Car with Driver)',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, Innova, Innova Crysta',
    highlights: [
      'Munnar Tea & Misty Hills',
      'Thekkady Scenic Transit',
      'Alleppey Drop / Round Trip',
      'Single Dedicated Chauffeur',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Scenic Kerala valleys for private honeymoon road journeys',
  },

  // 3. Hill-Station and Mountain Trips
  {
    id: 'hill-coorg',
    title: 'Coorg',
    category: 'Hill-Station and Mountain Trips',
    destination: 'Coorg (Kodagu)',
    description:
      'Cool coffee country just ~3 hours from Mysuru—ideal for families, couples, and weekend groups.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20+ Travellers',
    pickupLocation: 'Mysuru City / Railway Station',
    availableVehicles: 'Sedan, SUV, MUV, Innova Crysta, Tempo Traveller',
    highlights: [
      'Abbey Falls & Raja’s Seat',
      'Kushalnagar Golden Temple',
      'Dubare & Talacauvery Routes',
      'Chauffeur-Driven Comfort',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Coorg coffee plantations accessible with TC Travels Mysuru',
    featured: true,
  },
  {
    id: 'hill-ooty',
    title: 'Ooty',
    category: 'Hill-Station and Mountain Trips',
    destination: 'Ooty & Coonoor',
    description:
      'Classic Nilgiri hill getaway from Mysuru via Bandipur with drivers skilled on hairpin ghats.',
    duration: '2 – 4 Days (Customizable)',
    idealGroupSize: '2 – 30 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, SUV, Innova Crysta, Tempo Traveller, Mini Bus',
    highlights: [
      'Bandipur & Mudumalai Transit',
      'Doddabetta & Botanical Gardens',
      'Coonoor Sightseeing Option',
      'Hill-Experienced Driver Included',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Ooty Nilgiri hills accessible by taxi from Mysuru',
  },
  {
    id: 'hill-chikmagalur',
    title: 'Chikmagalur',
    category: 'Hill-Station and Mountain Trips',
    destination: 'Chikmagalur & Mullayanagiri',
    description:
      'Misty mountain peaks, coffee heritage estates, and scenic Malnad hill drives from Mysuru.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, SUV, Innova Crysta, 12/17-Seater Tempo Traveller',
    highlights: [
      'Mullayanagiri Approach',
      'Baba Budangiri Range',
      'Belur & Halebidu En-Route Option',
      'Dedicated Outstation Driver',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Chikmagalur green mountain ridges from Mysuru',
  },
  {
    id: 'hill-munnar',
    title: 'Munnar',
    category: 'Hill-Station and Mountain Trips',
    destination: 'Munnar, Kerala',
    description:
      'High-altitude emerald tea plantations and panoramic Western Ghats valleys reached by comfortable AC fleet.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: '2 – 17 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, Innova, Innova Crysta, 12/17-Seater Tempo Traveller',
    highlights: [
      'Eravikulam & Top Station Views',
      'Kundala & Mattupetty Routes',
      'Tea Plantation Drives',
      'Experienced Long-Route Driver',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Munnar mountain tea gardens accessible from Mysuru',
  },
  {
    id: 'hill-wayanad',
    title: 'Wayanad',
    category: 'Hill-Station and Mountain Trips',
    destination: 'Wayanad, Kerala',
    description:
      'Lush forest hills, waterfalls, caves, and spice gardens within an easy drive from Mysuru.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Hatchback, Sedan, SUV, MUV, Innova Crysta, Tempo Traveller',
    highlights: [
      'Edakkal Caves & Chembra Base',
      'Banasura Sagar Dam',
      'Fast Weekend Drive from Mysuru',
      'Driver Included (No Self-Drive)',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Wayanad forest road and hill trip from Mysuru',
  },
  {
    id: 'hill-kodaikanal',
    title: 'Kodaikanal',
    category: 'Hill-Station and Mountain Trips',
    destination: 'Kodaikanal, Tamil Nadu',
    description:
      'Misty shola valleys, pine forests, and scenic lake drives arranged with comfortable outstation vehicles.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: '4 – 20 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Sedan, SUV, Innova Crysta, Tempo Traveller',
    highlights: [
      'Coaker’s Walk & Pillar Rocks',
      'Kodai Lake & Pine Forest',
      'Long-Route AC Vehicles',
      'Flexible Custom Dates',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Kodaikanal hills accessible with Mysuru outstation vehicles',
  },

  // 4. Trekking and Adventure
  {
    id: 'trek-coorg',
    title: 'Coorg Trekking',
    category: 'Trekking and Adventure',
    destination: 'Coorg Trailheads (Brahmagiri / Pushpagiri)',
    description:
      'Punctual trailhead transport and return pickups for trekking groups heading into Coorg peaks.',
    duration: '2 Days (Customizable)',
    idealGroupSize: '4 – 20 Trekkers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'SUV, MUV, Innova, 12/17/20-Seater Tempo Traveller',
    highlights: [
      'Early Morning Trail Drops',
      'Backpack & Gear Capacity',
      'Coordinated Return Pickups',
      'Driver Stays Ready at Base',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Coorg Western Ghats ridge trekking transport from Mysuru',
    featured: true,
  },
  {
    id: 'trek-kudremukh',
    title: 'Kudremukh Trekking',
    category: 'Trekking and Adventure',
    destination: 'Kudremukh Trail Base, Chikmagalur',
    description:
      'Reliable group transport from Mysuru to Kudremukh trekking homestays and forest entry checkpoints.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '4 – 20 Trekkers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'SUV, Innova, 12/17/20-Seater Tempo Traveller',
    highlights: [
      'Overnight Departure Options',
      'Homestay / Base Transfers',
      'Experienced Ghat Chauffeurs',
      'Group Seating Together',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Kudremukh shola grassland trails in Karnataka',
  },
  {
    id: 'trek-tadiandamol',
    title: 'Tadiandamol Trekking',
    category: 'Trekking and Adventure',
    destination: 'Kakkabe, Coorg',
    description:
      'Direct vehicle and driver transport to the base of Kodagu’s highest peak near Nalknad Palace.',
    duration: '1 – 2 Days (Customizable)',
    idealGroupSize: '4 – 17 Trekkers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'SUV, MUV, Innova Crysta, 12/17-Seater Tempo Traveller',
    highlights: [
      'Nalknad Palace Base Drop',
      'Weekend-Friendly Schedule',
      'No Driving Fatigue After Trek',
      'Driver Included Throughout',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Tadiandamol peak trekking transport from Mysuru',
  },
  {
    id: 'trek-skandagiri',
    title: 'Skandagiri Trekking',
    category: 'Trekking and Adventure',
    destination: 'Skandagiri (Kalavara Durga)',
    description:
      'Night departures and morning return transfers for groups heading to the sunrise trek.',
    duration: '1 Day / Overnight Drive',
    idealGroupSize: '4 – 20 Trekkers',
    pickupLocation: 'Mysuru / Bengaluru',
    availableVehicles: 'Sedan, SUV, Innova, 12/17-Seater Tempo Traveller',
    highlights: [
      'Punctual Night Pickups',
      'Safe Highway Chauffeur',
      'Rested Return Drive',
      'Group Vehicle Options',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Skandagiri sunrise trek transport service',
  },
  {
    id: 'trek-adventure-camping',
    title: 'Adventure and Camping Trips',
    category: 'Trekking and Adventure',
    destination: 'Bheemeshwari, Sakleshpur & Dandeli',
    description:
      'Chauffeur-driven group transport for outdoor camping, river trips, and Western Ghats adventure camps.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '6 – 40 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'SUV, Tempo Traveller, Mini Bus, 30/40-Seater Bus',
    highlights: [
      'Camp & Rafting Site Transfers',
      'Space for Outdoor Gear',
      'Group Coaches Available',
      'Flexible Custom Stops',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Western Ghats adventure and camping transport from Mysuru',
  },

  // 5. Family, Group and Corporate Tours
  {
    id: 'family-trips',
    title: 'Family Trips',
    category: 'Family, Group and Corporate Tours',
    destination: 'Mysuru, Coorg, Ooty, Kabini & Wayanad',
    description:
      'Calm, family-paced holidays in spacious AC Innovas and Tempo Travellers with courteous chauffeurs.',
    duration: '2 – 6 Days (Customizable)',
    idealGroupSize: '4 – 20 Family Members',
    pickupLocation: 'Mysuru Doorstep Pickup',
    availableVehicles: 'MUV, Innova, Innova Crysta, 12/17-Seater Tempo Traveller',
    highlights: [
      'Senior & Child Friendly Pace',
      'Doorstep Pickup in Mysuru',
      'Flexible Meal & Rest Stops',
      'Professional Driver Included',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/fleet-innova.webp'),
    imageAlt: 'Family holiday vehicle tour from Mysuru with TC Travels',
    featured: true,
  },
  {
    id: 'weekend-getaways',
    title: 'Weekend Getaways',
    category: 'Family, Group and Corporate Tours',
    destination: 'Coorg, Bandipur, Kabini, Wayanad & Chikmagalur',
    description:
      'Short Friday-to-Sunday escapes from Mysuru with zero driving stress.',
    duration: '2 – 3 Days',
    idealGroupSize: '2 – 17 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'Hatchback, Sedan, SUV, Innova Crysta, Tempo Traveller',
    highlights: [
      'Short Drive Radius from Mysuru',
      'Early Morning Departures',
      'Wildlife & Hill Corridors',
      'Chauffeur-Driven Fleet',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Weekend getaway drive from Mysuru',
  },
  {
    id: 'group-tours',
    title: 'Group Tours',
    category: 'Family, Group and Corporate Tours',
    destination: 'Karnataka, Kerala & Tamil Nadu Circuits',
    description:
      'Unified Tempo Traveller and 30/40/50-seater coach transport for large associations and family reunions.',
    duration: '2 – 8 Days (Customizable)',
    idealGroupSize: '12 – 50 Travellers',
    pickupLocation: 'Mysuru City',
    availableVehicles: '12/17/20-Seater Tempo Traveller, Mini Bus, 30/40/50-Seater Bus',
    highlights: [
      'Coordinated Group Seating',
      'Generous Luggage Bays',
      'Experienced Coach Crew',
      'Custom Multi-City Routes',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: 'Group tour Tempo Traveller and bus transport in Mysuru',
  },
  {
    id: 'friends-trips',
    title: 'Friends Trips',
    category: 'Family, Group and Corporate Tours',
    destination: 'Gokarna, Goa, Pondicherry, Varkala & Munnar',
    description:
      'Enjoy the road trip together while a dedicated professional driver handles long highway stretches.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: '5 – 20 Friends',
    pickupLocation: 'Mysuru City',
    availableVehicles: 'SUV, MUV, Innova Crysta, 12/17/20-Seater Tempo Traveller',
    highlights: [
      'Coastal & Hill Road Trips',
      'Everyone Travels Together',
      'Safe Night & Highway Driving',
      'Custom Pit Stops',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Road trip with friends from Mysuru across South India',
  },
  {
    id: 'corporate-trips',
    title: 'Corporate Trips',
    category: 'Family, Group and Corporate Tours',
    destination: 'Mysuru, Bengaluru, Coorg & Kabini Resorts',
    description:
      'Punctual executive sedans, Innova Crystas, and multi-bus shuttles for corporate offsites and conferences.',
    duration: '1 – 4 Days (Customizable)',
    idealGroupSize: '4 – 50+ Delegates',
    pickupLocation: 'Mysuru / Bengaluru Airport (BLR)',
    availableVehicles: 'Sedan, Innova Crysta, Luxury Vehicles, Tempo Traveller, 30/40/50-Seater Bus',
    highlights: [
      'Punctual Executive Reporting',
      'Airport & Resort Transfers',
      'Multi-Vehicle Event Dispatch',
      'Professional Chauffeur Conduct',
    ],
    confirmedStartingPrice: null,
    image: assetUrl('images/driver-service.webp'),
    imageAlt: 'Corporate chauffeur-driven fleet service in Mysuru',
  },
];
