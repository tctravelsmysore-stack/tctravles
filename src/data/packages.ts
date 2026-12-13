import { assetUrl } from '../utils/assets';
export type PackageCategory =
  | 'Temple and Spiritual Tours'
  | 'Honeymoon Packages'
  | 'Mountain and Hill Station Trips'
  | 'Trekking and Adventure Trips'
  | 'Family and Holiday Packages';

export interface TourPackageItem {
  id: string;
  title: string;
  category: PackageCategory;
  destination: string;
  description: string;
  duration: string;
  idealGroupSize: string;
  highlights: string[];
  /**
   * Indicative mock starting price shown until the business owner supplies
   * final package tariffs. Set confirmedStartingPrice to override mock pricing.
   */
  mockStartingPrice: string;
  priceBasis: string;
  confirmedStartingPrice: string | null;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  'Temple and Spiritual Tours',
  'Honeymoon Packages',
  'Mountain and Hill Station Trips',
  'Trekking and Adventure Trips',
  'Family and Holiday Packages',
];

export const TOUR_PACKAGES: TourPackageItem[] = [
  // 1. Temple and Spiritual Tours
  {
    id: 'mysore-temple-tour',
    title: 'Mysore Temple Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Mysore & Srirangapatna',
    description:
      'A serene spiritual circuit covering Chamundi Hills, Ranganathaswamy Temple in Srirangapatna, Nanjangud Srikanteshwara Temple, and Somnathpur.',
    duration: '1 Day (Customizable)',
    idealGroupSize: '2 – 20+ Travellers',
    highlights: ['Chamundeshwari Temple', 'Nanjangud Srikanteshwara', 'Srirangapatna Ranganathaswamy', 'Flexible Darshan Timings'],
    mockStartingPrice: '₹3,200',
    priceBasis: 'per vehicle (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'South Indian Dravidian temple architecture for Mysore Temple Tour',
    featured: true,
  },
  {
    id: 'karnataka-temple-tour',
    title: 'Karnataka Temple Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Belur, Halebidu, Shravanabelagola, Horanadu & Udupi',
    description:
      'Explore Karnataka’s revered heritage temples and coastal shrines with comfortable vehicles and drivers familiar with temple schedules.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: 'Families & Pilgrimage Groups',
    highlights: ['Belur & Halebidu', 'Sringeri Sharada Peetham', 'Udupi Sri Krishna Matha', 'Kollur Mookambika'],
    mockStartingPrice: '₹14,500',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Ancient carved stone temple in Karnataka for spiritual pilgrimage tours',
  },
  {
    id: 'south-india-temple-tour',
    title: 'South India Temple Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Tamil Nadu, Karnataka & Andhra Pradesh Circuit',
    description:
      'Multi-state pilgrimage tours connecting Madurai, Rameswaram, Kanchipuram, Thanjavur, Tirupati, and Mysore in one coordinated itinerary.',
    duration: '5 – 10 Days (Customizable)',
    idealGroupSize: '4 – 50 Travellers',
    highlights: ['Meenakshi Amman Madurai', 'Rameswaram Jyotirlinga', 'Kanchipuram & Mahabalipuram', 'Doorstep Pickup in Mysore'],
    mockStartingPrice: '₹26,000',
    priceBasis: 'per trip (Sedan / MPV)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Grand South India temple gopuram on a spiritual circuit from Mysore',
  },
  {
    id: 'tirupati-tour',
    title: 'Tirupati Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Tirumala & Tirupati',
    description:
      'Dedicated Mysore to Tirupati pilgrimage packages with reliable AC cars, Innova Crysta, or Tempo Travellers for peaceful darshan journeys.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20 Travellers',
    highlights: ['Tirumala Balaji Circuit', 'Padmavathi Ammavari Temple', 'Kalahasti Extension Option', 'Experienced Route Drivers'],
    mockStartingPrice: '₹11,500',
    priceBasis: 'per vehicle (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Tirupati temple pilgrimage cab and Tempo Traveller package from Mysore',
  },
  {
    id: 'dharmasthala-kukke-tour',
    title: 'Dharmasthala and Kukke Subramanya Tour',
    category: 'Temple and Spiritual Tours',
    destination: 'Dharmasthala & Kukke Subramanya',
    description:
      'Smooth ghat-route pilgrimage travel from Mysore covering Kukke Subramanya, Dharmasthala Manjunatha Swamy, and optional Hornadu stops.',
    duration: '2 Days / 1 Night (Customizable)',
    idealGroupSize: '2 – 30 Travellers',
    highlights: ['Kukke Subramanya Temple', 'Sri Kshetra Dharmasthala', 'Scenic Western Ghats Drive', 'Elderly-Friendly Pacing'],
    mockStartingPrice: '₹8,800',
    priceBasis: 'per vehicle (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-temple.webp'),
    imageAlt: 'Dharmasthala and Kukke Subramanya pilgrimage transport from Mysore',
  },

  // 2. Honeymoon Packages
  {
    id: 'coorg-honeymoon',
    title: 'Coorg Honeymoon Trip',
    category: 'Honeymoon Packages',
    destination: 'Coorg (Madikeri & Kodagu)',
    description:
      'Misty coffee estate drives, private viewpoints, Abbey Falls, and unhurried scenic stops tailored for newlyweds.',
    duration: '3 Days / 2 Nights (Customizable)',
    idealGroupSize: 'Couples (Private AC Sedan / SUV)',
    highlights: ['Raja’s Seat Sunset', 'Mandalpatti Jeep Point', 'Coffee Estate Drives', 'Private Chauffeur-Driven Car'],
    mockStartingPrice: '₹12,500',
    priceBasis: 'per couple (Cab + Itinerary)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Misty coffee plantations in Coorg for romantic honeymoon trips from Mysore',
    featured: true,
  },
  {
    id: 'ooty-honeymoon',
    title: 'Ooty Honeymoon Trip',
    category: 'Honeymoon Packages',
    destination: 'Ooty & Coonoor',
    description:
      'Romantic Nilgiri mountain journey via Bandipur forest road, covering Ooty Lake, Botanical Gardens, Doddabetta, and Coonoor tea valleys.',
    duration: '3 – 4 Days (Customizable)',
    idealGroupSize: 'Couples (Private Car)',
    highlights: ['Bandipur Scenic Transit', 'Coonoor Tea Estates', 'Pykara Lake & Waterfalls', 'Flexible Resort Transfers'],
    mockStartingPrice: '₹13,500',
    priceBasis: 'per couple (Cab + Itinerary)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Lush tea plantations in Ooty and Coonoor for honeymoon packages from Mysore',
  },
  {
    id: 'munnar-honeymoon',
    title: 'Munnar Honeymoon Trip',
    category: 'Honeymoon Packages',
    destination: 'Munnar, Kerala',
    description:
      'Emerald rolling tea gardens, misty valleys, Eravikulam views, and serene waterfall trails curated for a memorable honeymoon.',
    duration: '4 – 5 Days (Customizable)',
    idealGroupSize: 'Couples (Private Sedan / Innova)',
    highlights: ['Top Station & Echo Point', 'Mattupetty Dam', 'Tea Museum & Estates', 'Smooth Outstation Chauffeur'],
    mockStartingPrice: '₹18,500',
    priceBasis: 'per couple (Cab + Itinerary)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Munnar tea estate hills for Kerala honeymoon tours from Mysore',
  },
  {
    id: 'wayanad-honeymoon',
    title: 'Wayanad Honeymoon Trip',
    category: 'Honeymoon Packages',
    destination: 'Wayanad, Kerala',
    description:
      'Short scenic drive from Mysore into lush rainforests, Chembra viewpoints, Banasura Sagar Dam, and tranquil hillside stays.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: 'Couples (Private Car)',
    highlights: ['Banasura Sagar Dam', 'Pookode Lake', 'Soochipara Waterfalls', 'Lakkidi Viewpoint'],
    mockStartingPrice: '₹10,500',
    priceBasis: 'per couple (Cab + Itinerary)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Wayanad misty hills and forest roads for weekend honeymoon tours from Mysore',
  },
  {
    id: 'kerala-honeymoon',
    title: 'Kerala Honeymoon Packages',
    category: 'Honeymoon Packages',
    destination: 'Munnar, Thekkady & Alleppey',
    description:
      'Complete God’s Own Country honeymoon trail pairing cool Munnar hills with spice plantations in Thekkady and Alleppey backwaters.',
    duration: '5 – 7 Days (Customizable)',
    idealGroupSize: 'Couples (Private AC Car)',
    highlights: ['Munnar Tea Valleys', 'Thekkady Spice Trails', 'Alleppey Backwater Drop', 'Dedicated Single Chauffeur'],
    mockStartingPrice: '₹24,500',
    priceBasis: 'per couple (Cab + Circuit)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Scenic green Kerala valley for honeymoon packages from Mysore',
  },

  // 3. Mountain and Hill Station Trips
  {
    id: 'hill-coorg',
    title: 'Coorg Hill Station Escape',
    category: 'Mountain and Hill Station Trips',
    destination: 'Coorg (Kodagu)',
    description:
      'Only a scenic 3-hour drive from Mysore—ideal for families and friends seeking cool weather, waterfalls, and lush coffee plantations.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20 Travellers',
    highlights: ['Abbey Falls & Raja’s Seat', 'Dubare Elephant Camp', 'Talacauvery', 'Golden Temple Kushalnagar'],
    mockStartingPrice: '₹8,500',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Coorg hill station trip from Mysore with TC Travels',
    featured: true,
  },
  {
    id: 'hill-ooty',
    title: 'Ooty & Nilgiris Getaway',
    category: 'Mountain and Hill Station Trips',
    destination: 'Ooty & Coonoor',
    description:
      'Experience the Queen of Hill Stations from Mysore via Mudumalai and Bandipur with hill-experienced drivers.',
    duration: '2 – 4 Days (Customizable)',
    idealGroupSize: '2 – 30 Travellers',
    highlights: ['Bandipur Forest Route', 'Doddabetta Peak', 'Ooty Botanical Gardens', 'Coonoor Sim’s Park'],
    mockStartingPrice: '₹9,500',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Ooty Nilgiri tea garden hills reachable by cab from Mysore',
  },
  {
    id: 'hill-chikmagalur',
    title: 'Chikmagalur Coffee Hills',
    category: 'Mountain and Hill Station Trips',
    destination: 'Chikmagalur & Mullayanagiri',
    description:
      'Cloud-kissed peaks, Karnataka’s highest summit Mullayanagiri, Baba Budangiri, and serene heritage waterfalls.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20 Travellers',
    highlights: ['Mullayanagiri Peak', 'Baba Budangiri', 'Hebbe Falls Approach', 'Coffee Heritage Tours'],
    mockStartingPrice: '₹10,500',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Chikmagalur mountain ridges and green valleys from Mysore',
  },
  {
    id: 'hill-munnar',
    title: 'Munnar Mountain Retreat',
    category: 'Mountain and Hill Station Trips',
    destination: 'Munnar, Kerala',
    description:
      'Breathtaking high-altitude tea estates, cool mountain breezes, and panoramic Western Ghats viewpoints.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: '2 – 17 Travellers',
    highlights: ['Eravikulam National Park', 'Kundala Lake', 'Top Station', 'Tea Plantation Walks'],
    mockStartingPrice: '₹16,500',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Munnar mountain retreat accessible with Mysore outstation vehicles',
  },
  {
    id: 'hill-wayanad',
    title: 'Wayanad Misty Escapes',
    category: 'Mountain and Hill Station Trips',
    destination: 'Wayanad, Kerala',
    description:
      'A refreshing forest and hill getaway close to Mysore featuring caves, waterfalls, dams, and scenic spice estates.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '2 – 20 Travellers',
    highlights: ['Edakkal Caves', 'Chembra Foothills', 'Kuruva Island Access', 'Banasura Dam'],
    mockStartingPrice: '₹8,900',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Wayanad hill station tour from Mysore',
  },
  {
    id: 'hill-kodaikanal',
    title: 'Kodaikanal Princess of Hills',
    category: 'Mountain and Hill Station Trips',
    destination: 'Kodaikanal, Tamil Nadu',
    description:
      'Shola forests, misty Coaker’s Walk, Pillar Rocks, and pine valleys arranged with comfortable long-route vehicles.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: '4 – 20 Travellers',
    highlights: ['Coaker’s Walk', 'Pillar Rocks & Guna Caves', 'Kodai Lake', 'Pine Forest & Berijam'],
    mockStartingPrice: '₹17,500',
    priceBasis: 'per trip (Sedan / SUV)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-ooty-kerala.webp'),
    imageAlt: 'Kodaikanal hill station road trip package from Mysore',
  },

  // 4. Trekking and Adventure Trips
  {
    id: 'trek-coorg',
    title: 'Coorg Trekking',
    category: 'Trekking and Adventure Trips',
    destination: 'Coorg Trails (Brahmagiri / Pushpagiri)',
    description:
      'Reliable base-camp transport and early-morning drops for Coorg’s iconic forest and ridge trekking routes.',
    duration: '2 Days (Customizable)',
    idealGroupSize: '4 – 20 Trekkers',
    highlights: ['Early Morning Trailhead Drops', 'Group Tempo Travellers', 'Backpack Storage Space', 'Return Pickups'],
    mockStartingPrice: '₹9,000',
    priceBasis: 'per group vehicle',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Western Ghats green mountain ridge for Coorg trekking transport',
    featured: true,
  },
  {
    id: 'trek-kudremukh',
    title: 'Kudremukh Trekking',
    category: 'Trekking and Adventure Trips',
    destination: 'Kudremukh National Park',
    description:
      'Coordinated transport from Mysore to Kudremukh trail bases for groups exploring Karnataka’s famed horse-face peak.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '4 – 20 Trekkers',
    highlights: ['Rolling Shola Grasslands', 'Misty Peak Views', 'Overnight Base Transfers', 'Group-Friendly Fleet'],
    mockStartingPrice: '₹12,000',
    priceBasis: 'per group vehicle',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Kudremukh mountain trails in Western Ghats Karnataka',
  },
  {
    id: 'trek-tadiandamol',
    title: 'Tadiandamol Trekking',
    category: 'Trekking and Adventure Trips',
    destination: 'Tadiandamol, Coorg',
    description:
      'Transport to the highest peak in Kodagu near Kakkabe, suited for weekend trekking clubs and college adventure groups.',
    duration: '1 – 2 Days (Customizable)',
    idealGroupSize: '4 – 17 Trekkers',
    highlights: ['Nalknad Palace Base', 'Coorg Highest Peak Trail', 'Weekend Friendly', 'Tempo & SUV Options'],
    mockStartingPrice: '₹8,200',
    priceBasis: 'per group vehicle',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Tadiandamol mountain trekking hills in Coorg',
  },
  {
    id: 'trek-skandagiri',
    title: 'Skandagiri Trekking',
    category: 'Trekking and Adventure Trips',
    destination: 'Skandagiri (Kalavara Durga)',
    description:
      'Sunrise cloud-walk trek transfers with punctual night departures and comfortable return rides.',
    duration: '1 Day / Overnight Drive',
    idealGroupSize: '4 – 20 Trekkers',
    highlights: ['Above-the-Clouds Sunrise', 'Punctual Night Pickups', 'Safe Highway Chauffeurs', 'Group Seating'],
    mockStartingPrice: '₹6,800',
    priceBasis: 'per group vehicle',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Sunrise mountain trail for Skandagiri trekking trip',
  },
  {
    id: 'trek-adventure-camping',
    title: 'Adventure and Camping Trips',
    category: 'Trekking and Adventure Trips',
    destination: 'Bheemeshwari, Sakleshpur & Dandeli',
    description:
      'Custom group vehicle arrangements for river rafting, jungle camping, and outdoor team retreats across Karnataka.',
    duration: '2 – 3 Days (Customizable)',
    idealGroupSize: '6 – 40 Travellers',
    highlights: ['Sakleshpur & Dandeli Trails', 'Camping Gear Luggage Capacity', 'Flexible Pickup Points', 'Group Coaches'],
    mockStartingPrice: '₹13,500',
    priceBasis: 'per group vehicle',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Western Ghats forest adventure and camping trip from Mysore',
  },

  // 5. Family and Holiday Packages
  {
    id: 'family-trips',
    title: 'Family Trips',
    category: 'Family and Holiday Packages',
    destination: 'Mysore, Coorg, Ooty, Kabini & Wayanad',
    description:
      'Thoughtfully paced multi-generational holidays with comfortable AC Innovas and Tempo Travellers and courteous drivers.',
    duration: '2 – 6 Days (Customizable)',
    idealGroupSize: '4 – 20 Family Members',
    highlights: ['Senior & Kid Friendly Pace', 'Clean Sanitized Fleet', 'Doorstep Pickup in Mysore', 'Flexible Meal & Sightseeing Stops'],
    mockStartingPrice: '₹12,000',
    priceBasis: 'per trip (Innova / MUV)',
    confirmedStartingPrice: null,
    image: assetUrl('images/fleet-innova.webp'),
    imageAlt: 'Family holiday vehicle tour starting from Mysore Palace',
    featured: true,
  },
  {
    id: 'weekend-getaways',
    title: 'Weekend Getaways',
    category: 'Family and Holiday Packages',
    destination: 'Coorg, Bandipur, Kabini, Wayanad & Chikmagalur',
    description:
      'Quick Friday-to-Sunday escapes from Mysore and Bengaluru with zero driving fatigue.',
    duration: '2 – 3 Days',
    idealGroupSize: '2 – 17 Travellers',
    highlights: ['Minimal Transit Time', 'Nature & Wildlife Circuits', 'Sunrise Departures', 'All-Round Vehicle Choices'],
    mockStartingPrice: '₹7,900',
    priceBasis: 'per trip (Sedan)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-coorg-hills.webp'),
    imageAlt: 'Weekend getaway drive through green hills from Mysore',
  },
  {
    id: 'group-tours',
    title: 'Group Tours',
    category: 'Family and Holiday Packages',
    destination: 'Karnataka, Kerala & Tamil Nadu Circuits',
    description:
      'Coordinated Tempo Traveller and 30/40/50-seater bus tours for associations, community groups, and extended reunions.',
    duration: '2 – 8 Days (Customizable)',
    idealGroupSize: '12 – 50 Travellers',
    highlights: ['12 to 50 Seater Fleet', 'Unified Group Coordination', 'Generous Luggage Bays', 'Custom Multi-Stop Routes'],
    mockStartingPrice: '₹18,000',
    priceBasis: 'per group (Tempo Traveller)',
    confirmedStartingPrice: null,
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: 'Group tour Tempo Traveller and bus rental in Mysore',
  },
  {
    id: 'friends-trips',
    title: 'Friends Trips',
    category: 'Family and Holiday Packages',
    destination: 'Goa, Gokarna, Pondicherry, Varkala & Munnar',
    description:
      'Memorable road trips with your squad in spacious SUVs or Tempo Travellers without worrying about driving shifts.',
    duration: '3 – 5 Days (Customizable)',
    idealGroupSize: '5 – 20 Friends',
    highlights: ['Beach & Hill Road Trips', 'Music-Ready Executive Vans', 'Flexible Pit Stops', 'Transparent Trip Planning'],
    mockStartingPrice: '₹16,000',
    priceBasis: 'per group (SUV / Tempo)',
    confirmedStartingPrice: null,
    image: assetUrl('images/dest-trekking.webp'),
    imageAlt: 'Road trip with friends through scenic Western Ghats',
  },
  {
    id: 'corporate-trips',
    title: 'Corporate Trips',
    category: 'Family and Holiday Packages',
    destination: 'Mysore, Bengaluru, Coorg & Kabini Resorts',
    description:
      'Punctual executive sedans, Innova Crystas, and multi-bus logistics for corporate offsites, conferences, and client visits.',
    duration: '1 – 4 Days (Customizable)',
    idealGroupSize: '4 – 50+ Delegates',
    highlights: ['Punctual Reporting', 'Uniformed Chauffeurs', 'Multi-Vehicle Dispatch', 'Airport & Resort Shuttles'],
    mockStartingPrice: '₹6,500',
    priceBasis: 'per vehicle / day class',
    confirmedStartingPrice: null,
    image: assetUrl('images/driver-service.webp'),
    imageAlt: 'Corporate travel and executive chauffeur service in Mysore',
  },
];
