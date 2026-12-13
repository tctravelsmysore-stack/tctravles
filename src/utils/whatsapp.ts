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
 * Generates a clean, structured WhatsApp message matching TC Travels requirements.
 */
export function buildWhatsAppMessage(params: WhatsAppMessageParams = {}): string {
  const travelDates = params.journeyStartDate
    ? params.returnDate
      ? `${params.journeyStartDate} to ${params.returnDate}`
      : params.journeyStartDate
    : '';

  const lines = [
    'Hello TC Travels, I am interested in booking a trip.',
    '',
    ...(params.enquiryId ? [`Enquiry ID: ${params.enquiryId}`] : []),
    `Name: ${params.name || 'Not specified'}`,
    `Travel Type: ${params.travelType || 'General Enquiry'}`,
    `Pickup Location: ${params.pickupLocation || 'Mysore'}`,
    `Destination: ${params.destination || 'To be discussed'}`,
    `Travel Date: ${travelDates || 'Flexible'}`,
    `Passengers: ${params.passengers || 'To be confirmed'}`,
    `Vehicle Required: ${params.vehicleRequired || 'Suggest best option'}`,
    `Driver Required: ${params.driverRequired || 'Yes'}`,
    ...(params.packageName ? [`Package Selected: ${params.packageName}`] : []),
    ...(params.additionalRequirements ? [`Notes: ${params.additionalRequirements}`] : []),
    '',
    'Please share the availability and quotation.',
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

