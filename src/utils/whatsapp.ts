import { SITE_CONFIG } from '../config/siteConfig';
import { LeadFormPayload } from '../types/booking';

export interface WhatsAppMessageParams {
  enquiryId?: string;
  name?: string;
  travelType?: string;
  pickupLocation?: string;
  destination?: string;
  journeyStartDate?: string;
  returnDate?: string;
  passengers?: string;
  vehicleRequired?: string;
  driverRequired?: string;
  packageName?: string;
  additionalRequirements?: string;
}

/**
 * Generates a structured WhatsApp message including all required booking fields.
 * Never suggests self-drive options.
 */
export function buildWhatsAppMessage(params: WhatsAppMessageParams = {}): string {
  const lines = [
    'Hello TC Travels, I would like to enquire about a trip.',
    '',
    ...(params.enquiryId ? [`Enquiry ID: ${params.enquiryId}`] : []),
    `Customer Name: ${params.name || 'Not specified'}`,
    `Travel Type: ${params.travelType || 'General Enquiry'}`,
    `Pickup Location: ${params.pickupLocation || 'Mysuru'}`,
    `Destination: ${params.destination || 'To be discussed'}`,
    `Travel Date: ${params.journeyStartDate || 'Flexible'}`,
    `Return Date: ${params.returnDate || 'Same day / One-way / Flexible'}`,
    `Passengers: ${params.passengers || 'To be confirmed'}`,
    `Vehicle Selection: ${params.vehicleRequired || 'Suggest best option (with driver)'}`,
    `Driver Policy: ${params.driverRequired || 'Included (No Self-Drive)'}`,
    `Package Name: ${params.packageName || 'Not specified'}`,
    `Additional Details: ${params.additionalRequirements || 'None'}`,
    '',
    'Please share availability and a quotation.',
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrlFromLead(lead: LeadFormPayload, enquiryId?: string): string {
  const msg = buildWhatsAppMessage({
    enquiryId,
    name: lead.customerName,
    travelType: lead.travelType,
    pickupLocation: lead.pickupLocation,
    destination: lead.destination,
    journeyStartDate: lead.journeyStartDate,
    returnDate: lead.returnDate,
    passengers: lead.passengers,
    vehicleRequired: lead.vehicleType,
    driverRequired: lead.driverRequired,
    packageName: lead.packageName,
    additionalRequirements: lead.additionalRequirements,
  });
  return buildWhatsAppUrl(msg);
}
