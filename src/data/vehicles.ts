import { assetUrl } from '../utils/assets';

export type VehicleSectionGroup = 'Cars' | 'Tempo Traveller and Urbania' | 'Buses';

export interface VehicleCategoryItem {
  id: string;
  sectionGroup: VehicleSectionGroup;
  categoryName: string;
  /** Seating as given by the business owner. */
  seats: string;
  /** Starting rates in rupees, confirmed by the owner. Toll, parking and permits are extra. */
  ratePerKm: number;
  driverPerDay: number;
  /** Rough guide only. */
  luggage: string;
  suitableFor: string;
  description: string;
  /** Null until there is a photo of this exact model; a neutral panel is shown instead. */
  image: string | null;
  imageAlt: string;
}

export const VEHICLE_SECTION_GROUPS: VehicleSectionGroup[] = [
  'Cars',
  'Tempo Traveller and Urbania',
  'Buses',
];

/** The complete fleet. Only vehicles TC Travels actually offers belong here. */
export const VEHICLE_CATEGORIES: VehicleCategoryItem[] = [
  {
    id: 'etios',
    sectionGroup: 'Cars',
    categoryName: 'Etios',
    seats: '4 Seater',
    ratePerKm: 13,
    driverPerDay: 350,
    luggage: '2 to 3 suitcases',
    suitableFor: 'Airport drops, outstation trips',
    description: 'A comfortable sedan for small families and business travel.',
    image: assetUrl('images/fleet-etios.webp'),
    imageAlt: 'White Toyota Etios, a 4 seater car for hire with driver in Mysore',
  },
  {
    id: 'swift',
    sectionGroup: 'Cars',
    categoryName: 'Swift',
    seats: '4 Seater',
    ratePerKm: 12,
    driverPerDay: 350,
    luggage: '1 to 2 small suitcases',
    suitableFor: 'City travel, short day trips',
    description: 'A compact car that is easy to take around Mysore city.',
    image: assetUrl('images/fleet-swift.webp'),
    imageAlt: 'White Swift, a 4 seater car for hire with driver in Mysore',
  },
  {
    id: 'innova',
    sectionGroup: 'Cars',
    categoryName: 'Innova',
    seats: '7 Seater',
    ratePerKm: 19,
    driverPerDay: 450,
    luggage: '3 to 4 suitcases, fewer when all 7 seats are used',
    suitableFor: 'Family tours, temple trips',
    description: 'A roomy family car that is well suited to long drives.',
    image: assetUrl('images/fleet-innova.webp'),
    imageAlt: 'Silver Toyota Innova 7 seater for hire with driver in Mysore',
  },
  {
    id: 'innova-crysta',
    sectionGroup: 'Cars',
    categoryName: 'Innova Crysta',
    seats: '7 Seater',
    ratePerKm: 19,
    driverPerDay: 450,
    luggage: '3 to 4 suitcases, fewer when all 7 seats are used',
    suitableFor: 'Family holidays, weddings, business travel',
    description: 'More comfort and legroom for long trips and special occasions.',
    image: assetUrl('images/fleet-innova-crysta.webp'),
    imageAlt: 'White Innova Crysta 7 seater for hire with driver in Mysore',
  },
  {
    id: 'ertiga',
    sectionGroup: 'Cars',
    categoryName: 'Ertiga',
    seats: '7 Seater',
    ratePerKm: 16,
    driverPerDay: 400,
    luggage: 'Small bags when all 7 seats are used',
    suitableFor: 'Families, weekend trips',
    description: 'A practical three-row car for families travelling together.',
    image: assetUrl('images/fleet-ertiga.webp'),
    imageAlt: 'Silver Ertiga 7 seater for hire with driver in Mysore',
  },
  {
    id: 'tavera',
    sectionGroup: 'Cars',
    categoryName: 'Tavera',
    seats: '7 Seater',
    ratePerKm: 16,
    driverPerDay: 400,
    luggage: 'Small bags when all 7 seats are used',
    suitableFor: 'Group trips, outstation travel',
    description: 'A simple, spacious vehicle for family and group trips.',
    image: assetUrl('images/fleet-tavera.webp'),
    imageAlt: 'White Tavera 7 seater for hire with driver in Mysore',
  },
  {
    id: 'tempo-traveller',
    sectionGroup: 'Tempo Traveller and Urbania',
    categoryName: 'Tempo Traveller',
    seats: '13 Seater',
    ratePerKm: 22,
    driverPerDay: 500,
    luggage: 'About 1 bag each',
    suitableFor: 'Joint families, group tours',
    description: 'Keeps the whole group together in one vehicle.',
    image: assetUrl('images/fleet-tempo.webp'),
    imageAlt: 'White 13 seater Tempo Traveller for hire in Mysore',
  },
  {
    id: 'force-urbania',
    sectionGroup: 'Tempo Traveller and Urbania',
    categoryName: 'Force Urbania',
    seats: '10, 13 or 17 Seater',
    ratePerKm: 25,
    driverPerDay: 550,
    luggage: 'About 1 bag each',
    suitableFor: 'Group holidays, weddings, corporate travel',
    description: 'A modern van in three sizes. Tell us how many people are travelling.',
    image: assetUrl('images/fleet-urbania.webp'),
    imageAlt: 'White Force Urbania van for hire with driver in Mysore',
  },
  {
    id: 'bus-20',
    sectionGroup: 'Buses',
    categoryName: 'Bus (20 Seater)',
    seats: '20 Seater',
    ratePerKm: 28,
    driverPerDay: 600,
    luggage: 'About 1 bag each',
    suitableFor: 'Family functions, small groups',
    description: 'A small bus for groups that are too large for a van.',
    image: assetUrl('images/fleet-bus-20.webp'),
    imageAlt: 'Tourist bus for hire in Mysore',
  },
  {
    id: 'bus-24',
    sectionGroup: 'Buses',
    categoryName: 'Bus (24 Seater)',
    seats: '24 Seater',
    ratePerKm: 32,
    driverPerDay: 650,
    luggage: 'About 1 bag each',
    suitableFor: 'Office outings, temple tours',
    description: 'A mid-size bus for office, college and pilgrimage groups.',
    image: assetUrl('images/fleet-bus-24.webp'),
    imageAlt: 'Tourist bus for group tours from Mysore',
  },
  {
    id: 'bus-50',
    sectionGroup: 'Buses',
    categoryName: 'Bus (50 Seater)',
    seats: '50 Seater',
    ratePerKm: 52,
    driverPerDay: 900,
    luggage: 'About 1 bag each',
    suitableFor: 'Weddings, college trips, large groups',
    description: 'A full-size bus for weddings, colleges and big group tours.',
    image: assetUrl('images/fleet-bus-50.webp'),
    imageAlt: '50 seater bus for wedding and college trips from Mysore',
  },
];

/** The owner's starting rate, so page text can never show a different price. */
export function ratePerKm(id: string): number {
  const vehicle = VEHICLE_CATEGORIES.find((v) => v.id === id);
  if (!vehicle) throw new Error(`Unknown vehicle: ${id}`);
  return vehicle.ratePerKm;
}
