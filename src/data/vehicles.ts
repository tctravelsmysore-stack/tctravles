import { assetUrl } from '../utils/assets';

export interface ConfirmedFareBreakdown {
  ratePerKm: string;
  minKmPerDay: string;
  driverAllowance: string;
  fuelInclusion: string;
  tollAndParking: string;
  interstatePermit: string;
  taxes: string;
  nightCharges: string;
  waitingCharges: string;
  extraExpenses: string;
}

export type VehicleSectionGroup =
  | 'Cars'
  | 'SUV and MUV'
  | 'Premium Vehicles'
  | 'Tempo Travellers'
  | 'Buses';

export interface VehicleCategoryItem {
  id: string;
  sectionGroup: VehicleSectionGroup;
  categoryName: string;
  representativeModels: string;
  fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)';
  passengerCapacityExclDriver: string;
  acOption: string;
  luggageCapacity: string;
  suitableTravelPurpose: string;
  driverPolicy: 'Professional Driver Included (No Self-Drive)';
  availabilityStatus: string;
  image: string;
  imageAlt: string;
  /**
   * Keep null until the business owner supplies confirmed tariffs.
   * When populated, VehicleCard displays the complete transparent fare breakdown.
   */
  confirmedFareBreakdown: ConfirmedFareBreakdown | null;
  description: string;
}

export const VEHICLE_SECTION_GROUPS: VehicleSectionGroup[] = [
  'Cars',
  'SUV and MUV',
  'Premium Vehicles',
  'Tempo Travellers',
  'Buses',
];

export const VEHICLE_CATEGORIES: VehicleCategoryItem[] = [
  // Cars
  {
    id: 'hatchback',
    sectionGroup: 'Cars',
    categoryName: 'Hatchback',
    representativeModels: 'Swift / i20 / Baleno Class (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: 'Up to 4 Passengers (excl. driver)',
    acOption: 'AC Available',
    luggageCapacity: 'Confirmed on Enquiry (compact boot)',
    suitableTravelPurpose: 'Mysuru local sightseeing, city travel & short day trips',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-hatchback.webp'),
    imageAlt: 'Compact AC hatchback car category for chauffeur-driven travel in Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Practical, comfortable AC hatchbacks with a dedicated driver for Mysuru city sightseeing and short regional visits.',
  },
  {
    id: 'sedan',
    sectionGroup: 'Cars',
    categoryName: 'Sedan',
    representativeModels: 'Dzire / Etios / City Class (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: 'Up to 4 Passengers (excl. driver)',
    acOption: 'AC Available',
    luggageCapacity: 'Confirmed on Enquiry (sedan boot space)',
    suitableTravelPurpose: 'Mysore to Bangalore Airport (BLR), corporate & outstation trips',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-sedan.webp'),
    imageAlt: 'Chauffeur-driven AC sedan taxi category for Mysuru airport and outstation travel',
    confirmedFareBreakdown: null,
    description:
      'Smooth highway ride with generous luggage boot space—suited for Kempegowda Airport transfers and small family trips.',
  },

  // SUV and MUV
  {
    id: 'suv',
    sectionGroup: 'SUV and MUV',
    categoryName: 'SUV',
    representativeModels: 'XUV700 / Scorpio / Safari Class (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '6 to 7 Passengers (excl. driver, model dependent)',
    acOption: 'Full AC / Multi-Zone Climate',
    luggageCapacity: 'Confirmed on Enquiry (roof carrier on request)',
    suitableTravelPurpose: 'Coorg, Ooty, Wayanad ghat roads & family outstation tours',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-suv.webp'),
    imageAlt: 'Chauffeur-driven SUV vehicle category for Coorg and Ooty hill drives from Mysuru',
    confirmedFareBreakdown: null,
    description:
      'High ground clearance and comfortable suspension suited for Western Ghats hill drives and family road journeys.',
  },
  {
    id: 'muv',
    sectionGroup: 'SUV and MUV',
    categoryName: 'MUV',
    representativeModels: 'Ertiga / Rumion Class (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '6 to 7 Passengers (excl. driver, model dependent)',
    acOption: 'AC Available',
    luggageCapacity: 'Confirmed on Enquiry',
    suitableTravelPurpose: 'Family vacations, temple circuits & multi-day South India tours',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-muv.webp'),
    imageAlt: 'Chauffeur-driven MUV family car category available from TC Travels Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Versatile 3-row family touring vehicles driven by experienced chauffeurs for comfortable multi-day travel.',
  },

  // Premium Vehicles
  {
    id: 'innova',
    sectionGroup: 'Premium Vehicles',
    categoryName: 'Innova',
    representativeModels: 'Toyota Innova Class (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '6 or 7 Passengers (excl. driver)',
    acOption: 'Dual-Row AC',
    luggageCapacity: 'Confirmed on Enquiry (roof carrier option on request)',
    suitableTravelPurpose: 'Long-distance family tours, pilgrimage circuits & airport pickups',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-innova.webp'),
    imageAlt: 'Chauffeur-driven Toyota Innova touring MPV category in Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Trusted long-distance touring MPV offering balanced legroom, smooth suspension, and a seasoned highway driver.',
  },
  {
    id: 'innova-crysta',
    sectionGroup: 'Premium Vehicles',
    categoryName: 'Innova Crysta',
    representativeModels: 'Toyota Innova Crysta Class (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '6 or 7 Passengers (excl. driver)',
    acOption: 'Automatic Dual-Zone AC',
    luggageCapacity: 'Confirmed on Enquiry',
    suitableTravelPurpose: 'Executive travel, premium family tours & multi-state itineraries',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/hero-mysore.webp'),
    imageAlt: 'Premium Innova Crysta chauffeur-driven MPV near Mysuru heritage avenue',
    confirmedFareBreakdown: null,
    description:
      'Premium captain-seat cabin, quiet highway cruising, and spacious legroom for executive guests and family holidays.',
  },
  {
    id: 'luxury-vehicles',
    sectionGroup: 'Premium Vehicles',
    categoryName: 'Luxury Vehicles',
    representativeModels: 'Executive & Luxury Sedans / SUVs (partner-arranged on enquiry)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '4 to 6 Passengers (excl. driver, model dependent)',
    acOption: 'Multi-Zone Climate Control',
    luggageCapacity: 'Confirmed on Enquiry',
    suitableTravelPurpose: 'VIP airport transfers, weddings, corporate protocol & luxury tours',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-luxury.webp'),
    imageAlt: 'Luxury chauffeur-driven executive car category available on enquiry in Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Curated executive and luxury vehicles arranged with uniformed chauffeurs for weddings, VIP delegates, and private events.',
  },

  // Tempo Travellers
  {
    id: '12-seater-tempo',
    sectionGroup: 'Tempo Travellers',
    categoryName: '12-Seater Tempo Traveller',
    representativeModels: '12-Seater Pushback Tempo Traveller (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '12 Passengers (excl. driver)',
    acOption: 'AC / Non-AC Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (rear / carrier storage)',
    suitableTravelPurpose: 'Joint family holidays, Coorg/Ooty trips & trekking groups',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: '12-seater chauffeur-driven Tempo Traveller for group tours from Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Comfortable group travel for up to twelve passengers with pushback seating and dedicated luggage arrangement.',
  },
  {
    id: '17-seater-tempo',
    sectionGroup: 'Tempo Travellers',
    categoryName: '17-Seater Tempo Traveller',
    representativeModels: '17-Seater Executive Tempo Traveller (illustrative)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '17 Passengers (excl. driver)',
    acOption: 'AC / Non-AC Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (dedicated luggage compartment)',
    suitableTravelPurpose: 'Wedding parties, college outings, temple tours & team retreats',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: '17-seater Tempo Traveller with driver for Mysuru outstation group tours',
    confirmedFareBreakdown: null,
    description:
      'Balanced seating capacity for mid-sized family reunions, wedding guest shuttles, and corporate team getaways.',
  },
  {
    id: '20-seater-tempo',
    sectionGroup: 'Tempo Travellers',
    categoryName: '20-Seater Tempo Traveller',
    representativeModels: '20-Seater Traveller Coach (partner-arranged / fleet)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '20 Passengers (excl. driver)',
    acOption: 'AC / Non-AC Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (large luggage bay)',
    suitableTravelPurpose: 'Large family groups, Tirupati/South India pilgrimages & tours',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: '20-seater Tempo Traveller group vehicle with driver in Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Keep twenty travellers together in one coordinated chauffeur-driven coach without splitting into multiple cabs.',
  },

  // Buses
  {
    id: 'mini-bus',
    sectionGroup: 'Buses',
    categoryName: 'Mini Bus',
    representativeModels: '21 to 27 Seater Mini Coach (partner-arranged / fleet)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '21 to 27 Passengers (excl. crew, variant based)',
    acOption: 'AC / Non-AC Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (boot & overhead racks)',
    suitableTravelPurpose: 'Corporate outings, school/college excursions & wedding transport',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-bus.webp'),
    imageAlt: 'Chauffeur-driven tourist mini bus category in Mysuru Karnataka',
    confirmedFareBreakdown: null,
    description:
      'Coach-style mini buses operated by licensed heavy-vehicle crew for Mysuru event shuttles and Karnataka tours.',
  },
  {
    id: '30-seater-bus',
    sectionGroup: 'Buses',
    categoryName: '30-Seater Bus',
    representativeModels: '30-Seater Tourist Bus (partner-arranged / fleet)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '30 Passengers (excl. crew)',
    acOption: 'AC / Non-AC Coach Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (under-floor luggage bay)',
    suitableTravelPurpose: 'Corporate offsites, educational tours & multi-day pilgrimages',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-bus.webp'),
    imageAlt: '30-seater chauffeur-driven tourist bus hire in Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Spacious 30-seater coach suited for comfortable highway travel, reclining seats, and group luggage storage.',
  },
  {
    id: '40-seater-bus',
    sectionGroup: 'Buses',
    categoryName: '40-Seater Bus',
    representativeModels: '40-Seater Deluxe / Luxury Bus (partner-arranged / fleet)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '40 Passengers (excl. crew)',
    acOption: 'AC / Non-AC Coach Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (full under-body bay)',
    suitableTravelPurpose: 'Large wedding contingents, institutional trips & conferences',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-bus.webp'),
    imageAlt: '40-seater tourist bus booking with crew in Mysuru',
    confirmedFareBreakdown: null,
    description:
      'Coordinated 40-seater bus hire with experienced highway crew for weddings, institutions, and large group circuits.',
  },
  {
    id: '50-seater-bus',
    sectionGroup: 'Buses',
    categoryName: '50-Seater Bus',
    representativeModels: '50-Seater Tourist Coach (partner-arranged / fleet)',
    fleetArrangement: 'TC Travels / Verified Partner Fleet (Confirmed on Enquiry)',
    passengerCapacityExclDriver: '50 Passengers (excl. crew)',
    acOption: 'AC / Non-AC Coach Options (Confirm on Enquiry)',
    luggageCapacity: 'Confirmed on Enquiry (high-volume under-floor bay)',
    suitableTravelPurpose: 'Convention delegates, university trips & mega group events',
    driverPolicy: 'Professional Driver Included (No Self-Drive)',
    availabilityStatus: 'Availability on Enquiry',
    image: assetUrl('images/fleet-bus.webp'),
    imageAlt: '50-seater coach bus rental with driver in Mysuru Karnataka',
    confirmedFareBreakdown: null,
    description:
      'Full-scale 50-seater tourist coach arranged with certified commercial crew for large events and multi-day tours.',
  },
];
