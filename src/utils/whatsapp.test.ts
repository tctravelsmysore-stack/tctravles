import { describe, it, expect } from 'vitest';
import { buildWhatsAppMessage, buildWhatsAppUrlFromLead } from './whatsapp';
import { SITE_CONFIG } from '../config/siteConfig';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { TOUR_PACKAGES } from '../data/packages';
import { LANDING_PAGES } from '../data/landingPages';

describe('WhatsApp integration, no self-drive, zero mock prices, and landing pages', () => {
  it('uses verified +91 9741422544 link and includes all required enquiry fields', () => {
    const url = buildWhatsAppUrlFromLead(
      {
        customerName: 'Ananya Rao',
        phoneNumber: '9880011223',
        whatsappNumber: '9880011223',
        email: '',
        serviceMode: 'vehicle_with_driver',
        travelType: 'Vehicle with Driver — Tour Package',
        vehicleType: '12-Seater Tempo Traveller',
        driverRequired: 'Yes (Chauffeur-Driven — No Self-Drive)',
        pickupLocation: 'Mysuru',
        destination: 'Ooty',
        journeyStartDate: '2026-12-25',
        returnDate: '2026-12-27',
        passengers: '12',
        packageName: 'Ooty',
        additionalRequirements: 'AC Tempo Traveller',
        leadSource: 'Test',
      },
      'TCT-261213-ABCD',
    );

    expect(url.startsWith(`${SITE_CONFIG.whatsappBaseUrl}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('Enquiry ID: TCT-261213-ABCD');
    expect(decoded).toContain('Customer Name: Ananya Rao');
    expect(decoded).toContain('Return Date: 2026-12-27');
    expect(decoded).toContain('Package Name: Ooty');
    expect(decoded).toContain('No Self-Drive');
  });

  it('builds clean message defaults without self-drive options', () => {
    const msg = buildWhatsAppMessage({ pickupLocation: 'Mysuru' });
    expect(msg).toContain('Included (No Self-Drive)');
  });

  it('includes all 14 vehicle categories with zero mock prices and driver always included', () => {
    expect(VEHICLE_CATEGORIES).toHaveLength(14);
    for (const v of VEHICLE_CATEGORIES) {
      expect(v.confirmedFareBreakdown).toBeNull();
      expect(v.driverPolicy).toContain('No Self-Drive');
      expect(v.passengerCapacityExclDriver).toContain('excl.');
    }
  });

  it('includes all 5 tour package categories with zero mock prices', () => {
    const categories = new Set(TOUR_PACKAGES.map((p) => p.category));
    expect(categories.size).toBe(5);
    for (const p of TOUR_PACKAGES) {
      expect(p.confirmedStartingPrice).toBeNull();
    }
  });

  it('provides all 11 dedicated SEO landing pages', () => {
    expect(LANDING_PAGES).toHaveLength(11);
  });
});
