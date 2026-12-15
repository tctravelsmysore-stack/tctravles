import { describe, it, expect } from 'vitest';
import { LANDING_EXTRAS } from '../data/landingExtras';
import { HOME_FAQS, ROUTE_SEO } from '../data/seoMetadata';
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
        vehicleType: 'Tempo Traveller',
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

  it('lists exactly the vehicles the business offers', () => {
    expect(VEHICLE_CATEGORIES.map((v) => `${v.categoryName}: ${v.seats}`)).toEqual([
      'Etios: 4 Seater',
      'Swift: 4 Seater',
      'Innova: 7 Seater',
      'Innova Crysta: 7 Seater',
      'Ertiga: 7 Seater',
      'Tavera: 7 Seater',
      'Tempo Traveller: 13 Seater',
      'Force Urbania: 10, 13 or 17 Seater',
      'Bus (20 Seater): 20 Seater',
      'Bus (24 Seater): 24 Seater',
      'Bus (50 Seater): 50 Seater',
    ]);
  });

  it('never names vehicles outside the fleet', () => {
    const text = JSON.stringify([LANDING_PAGES, LANDING_EXTRAS, TOUR_PACKAGES, ROUTE_SEO, HOME_FAQS]);
    expect(text).not.toMatch(/hatchback|sedan|\bSUV|\bMUV|luxury|mini.?bus|\b(12|30|40)[- ]seat/i);
  });

  it('includes all 5 tour package categories with zero mock prices', () => {
    const categories = new Set(TOUR_PACKAGES.map((p) => p.category));
    expect(categories.size).toBe(5);
    for (const p of TOUR_PACKAGES) {
      expect(p.confirmedStartingPrice).toBeNull();
    }
  });

  it('gives every landing page a unique, search-friendly title and working links', () => {
    expect(LANDING_PAGES).toHaveLength(19);
    const paths = LANDING_PAGES.map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(LANDING_PAGES.map((page) => page.metaTitle)).size).toBe(paths.length);

    for (const page of LANDING_PAGES) {
      expect(page.metaTitle.length, page.metaTitle).toBeLessThanOrEqual(62);
      for (const link of page.relatedLinks) {
        expect(Object.keys(ROUTE_SEO), `${page.slug} links to ${link.to}`).toContain(link.to);
      }
      for (const id of LANDING_EXTRAS[page.slug].vehicleIds ?? []) {
        expect(VEHICLE_CATEGORIES.map((v) => v.id)).toContain(id);
      }
    }
  });
});
