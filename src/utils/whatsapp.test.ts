import { describe, it, expect } from 'vitest';
import { buildWhatsAppMessage, buildWhatsAppUrlFromLead } from './whatsapp';
import { SITE_CONFIG } from '../config/siteConfig';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { TOUR_PACKAGES } from '../data/packages';

describe('WhatsApp booking integration and catalog completeness', () => {
  it('uses the verified +91 9741422544 WhatsApp link and pre-fills trip details', () => {
    const url = buildWhatsAppUrlFromLead(
      {
        customerName: 'Ananya Rao',
        phoneNumber: '9880011223',
        whatsappNumber: '9880011223',
        email: '',
        travelType: 'Tour Package',
        vehicleType: 'Tempo Traveller',
        driverRequired: 'Yes',
        pickupLocation: 'Mysore',
        destination: 'Ooty',
        journeyStartDate: '2026-12-25',
        returnDate: '2026-12-27',
        passengers: '12',
        packageName: 'Ooty & Nilgiris Getaway',
        additionalRequirements: 'AC Tempo Traveller',
        leadSource: 'Test',
      },
      'TCT-261213-ABCD',
    );

    expect(url.startsWith(`${SITE_CONFIG.whatsappBaseUrl}?text=`)).toBe(true);
    expect(url).toContain('919741422544');
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('Enquiry ID: TCT-261213-ABCD');
    expect(decoded).toContain('Name: Ananya Rao');
    expect(decoded).toContain('Destination: Ooty');
    expect(decoded).toContain('Vehicle Required: Tempo Traveller');
  });

  it('builds standard greeting message when defaults are used', () => {
    const msg = buildWhatsAppMessage({ pickupLocation: 'Mysore' });
    expect(msg).toContain('Hello TC Travels, I am interested in booking a trip.');
    expect(msg).toContain('Please share the availability and quotation.');
  });

  it('includes all 14 vehicle categories with per-km rate, min km/day, and null confirmed prices', () => {
    expect(VEHICLE_CATEGORIES).toHaveLength(14);
    for (const v of VEHICLE_CATEGORIES) {
      expect(v.ratePerKm).toBeGreaterThan(0);
      expect(v.minKmPerDay).toBeGreaterThan(0);
      expect(v.driverAllowancePerDay).toBeGreaterThan(0);
      expect(v.isMockPricing).toBe(true);
      expect(v.confirmedStartingPrice).toBeNull();
      expect(v.registrationDetails).toBeNull();
    }
  });

  it('includes all 5 tour package categories with indicative mock starting prices', () => {
    const categories = new Set(TOUR_PACKAGES.map((p) => p.category));
    expect(categories.size).toBe(5);
    for (const p of TOUR_PACKAGES) {
      expect(p.mockStartingPrice).toMatch(/^₹/);
      expect(p.confirmedStartingPrice).toBeNull();
    }
  });
});
