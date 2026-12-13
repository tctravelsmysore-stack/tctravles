export type ServiceMode = 'vehicle_with_driver' | 'driver_for_own_car';

export type TravelType =
  | 'Vehicle with Driver — Local Mysuru Sightseeing'
  | 'Vehicle with Driver — Outstation Trip'
  | 'Vehicle with Driver — Airport Transfer'
  | 'Vehicle with Driver — Tour Package'
  | 'Vehicle with Driver — Corporate / Event Travel'
  | 'Vehicle with Driver — Custom Trip Plan'
  | 'Driver Only (Customer Own Vehicle)';

export interface LeadFormPayload {
  customerName: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  serviceMode: ServiceMode;
  travelType: TravelType | string;
  vehicleType: string;
  /**
   * TC Travels strictly provides chauffeur-driven vehicles or drivers for customer cars.
   * Self-drive rentals are never offered, so driverRequired is always 'Yes (Driver Included)' or 'Yes (Driver Only)'.
   */
  driverRequired: string;
  pickupLocation: string;
  destination: string;
  journeyStartDate: string;
  returnDate: string;
  passengers: string;
  packageName: string;
  additionalRequirements: string;
  leadSource: string;
  /** Attribution fields (20–24) */
  landingPageUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  deviceCategory?: 'mobile' | 'tablet' | 'desktop';
  /** Honeypot anti-spam field; must remain empty for legitimate users. */
  websiteTrap?: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  enquiryId?: string;
  enquiryDate?: string;
  message: string;
  isDuplicate?: boolean;
}
