/** Minimum km charged per day on outstation trips, the same for every vehicle. Confirmed by the owner. */
export const KM_PER_DAY = 300;

export interface TripDistance {
  place: string;
  /** Approximate road distance from Mysore, one way. */
  oneWayKm: number;
  /** Days that keep the round trip inside the daily km limit. */
  days: number;
}

export const TRIP_DISTANCES: TripDistance[] = [
  { place: 'Wayanad', oneWayKm: 115, days: 1 },
  { place: 'Coorg', oneWayKm: 120, days: 1 },
  { place: 'Ooty', oneWayKm: 125, days: 1 },
  { place: 'Bangalore', oneWayKm: 145, days: 1 },
  { place: 'Chikmagalur', oneWayKm: 175, days: 2 },
  { place: 'Dharmasthala', oneWayKm: 215, days: 2 },
  { place: 'Munnar', oneWayKm: 330, days: 3 },
  { place: 'Kodaikanal', oneWayKm: 335, days: 3 },
  { place: 'Tirupati', oneWayKm: 400, days: 3 },
];

/** Km charged (at least the daily minimum) at the per km rate, plus driver allowance. */
export function estimateFare(rates: { ratePerKm: number; driverPerDay: number }, trip: TripDistance): number {
  const km = Math.max(trip.oneWayKm * 2, trip.days * KM_PER_DAY);
  return km * rates.ratePerKm + trip.days * rates.driverPerDay;
}
