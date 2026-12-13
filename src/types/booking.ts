export type TravelType =
  | 'Local Mysore Sightseeing'
  | 'Outstation Trip'
  | 'Airport Transfer'
  | 'Tour Package'
  | 'Driver Service (Own Vehicle)'
  | 'Corporate / Event Travel'
  | 'Custom Trip Plan';

export interface LeadFormPayload {
  customerName: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  travelType: TravelType | string;
  vehicleType: string;
  driverRequired: 'Yes' | 'No';
  pickupLocation: string;
  destination: string;
  journeyStartDate: string;
  returnDate: string;
  passengers: string;
  packageName: string;
  additionalRequirements: string;
  leadSource: string;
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

