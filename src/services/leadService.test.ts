import { describe, it, expect, beforeEach } from 'vitest';
import {
  cleanPhoneInput,
  getPhoneError,
  isValidPhoneNumber,
  normalizePhoneNumber,
  validateLeadPayload,
  submitLeadToGoogleSheets,
  clearDuplicateCacheForTesting,
} from './leadService';
import { LeadFormPayload } from '../types/booking';

const BASE_VALID_LEAD: LeadFormPayload = {
  customerName: 'Karthik Gowda',
  phoneNumber: '+91 9845012345',
  whatsappNumber: '9845012345',
  email: 'karthik@example.com',
  serviceMode: 'vehicle_with_driver',
  travelType: 'Vehicle with Driver — Outstation Trip',
  vehicleType: 'Innova Crysta',
  driverRequired: 'Yes (Chauffeur-Driven — No Self-Drive)',
  pickupLocation: 'Mysuru Railway Station',
  destination: 'Coorg',
  journeyStartDate: '2026-12-20',
  returnDate: '2026-12-22',
  passengers: '5',
  packageName: 'Coorg',
  additionalRequirements: 'Need roof carrier for luggage',
  leadSource: 'Unit Test',
  landingPageUrl: 'https://tctravelsmysore-stack.github.io/tctravles/mysore-to-coorg-cab',
  utmSource: 'google',
  utmMedium: 'organic',
  utmCampaign: 'coorg_cab',
  deviceCategory: 'mobile',
  websiteTrap: '',
};

describe('leadService validation, no self-drive enforcement, and 24-column submission', () => {
  beforeEach(() => {
    clearDuplicateCacheForTesting();
  });

  it('normalizes and validates Indian & international phone numbers', () => {
    expect(normalizePhoneNumber('+91 97414-22544')).toBe('9741422544');
    expect(normalizePhoneNumber('09741422544')).toBe('9741422544');
    expect(isValidPhoneNumber('9741422544')).toBe(true);
    expect(isValidPhoneNumber('9999999999')).toBe(false);
    expect(isValidPhoneNumber('1234567890')).toBe(false);
  });

  it('accepts the usual ways of writing a number', () => {
    for (const ok of ['9845012345', '98450 12345', '098450-12345', '+91 98450 12345', '919845012345', '0091 9845012345', '+44 7911 123456']) {
      expect(getPhoneError(ok), ok).toBeUndefined();
    }
  });

  it('explains what is wrong with a number', () => {
    expect(getPhoneError('')).toContain('enter your mobile number');
    expect(getPhoneError('984501234')).toContain('You entered 9');
    expect(getPhoneError('98450123456')).toContain('too long');
    expect(getPhoneError('5845012345')).toContain('start with 6, 7, 8 or 9');
    expect(getPhoneError('9876543210')).toContain('real mobile number');
    expect(getPhoneError('+91 98450')).toContain('10 digits');
    expect(getPhoneError('+44 79')).toContain('country code');
  });

  it('drops letters and symbols while typing', () => {
    expect(cleanPhoneInput('+91 98450abc-12345#')).toBe('+91 98450-12345');
    expect(cleanPhoneInput('98+45')).toBe('9845');
  });

  it('requires only a name and a valid mobile number', () => {
    const blank: LeadFormPayload = {
      ...BASE_VALID_LEAD,
      whatsappNumber: '',
      email: '',
      vehicleType: '',
      pickupLocation: '',
      destination: '',
      journeyStartDate: '',
      returnDate: '',
      passengers: '',
      packageName: '',
      additionalRequirements: '',
    };
    expect(validateLeadPayload(blank)).toEqual({});

    const errors = validateLeadPayload({ ...blank, customerName: 'A', phoneNumber: '123' });
    expect(Object.keys(errors).sort()).toEqual(['customerName', 'phoneNumber']);
  });

  it('uses the mobile number for WhatsApp when none is given', async () => {
    let sent: Record<string, unknown> = {};
    await submitLeadToGoogleSheets(
      { ...BASE_VALID_LEAD, whatsappNumber: '' },
      {
        endpointUrl: 'https://mock.local/exec',
        fetchImpl: async (_input, init) => {
          sent = JSON.parse(String(init?.body));
          return new Response(JSON.stringify({ success: true }), { status: 200 });
        },
      },
    );
    expect(sent.whatsappNumber).toBe('9845012345');
  });

  it('checks optional date ranges and passenger counts when filled in', () => {
    const errors = validateLeadPayload({
      ...BASE_VALID_LEAD,
      returnDate: '2026-12-18',
      passengers: '0',
    });
    expect(errors.returnDate).toBeDefined();
    expect(errors.passengers).toBeDefined();
  });

  it('blocks spam when honeypot field is populated', async () => {
    const res = await submitLeadToGoogleSheets(
      { ...BASE_VALID_LEAD, websiteTrap: 'http://spam.example' },
      { endpointUrl: 'https://example.invalid/exec' },
    );
    expect(res.success).toBe(false);
  });

  it('never reports success when VITE_GOOGLE_SCRIPT_URL is missing or server fails', async () => {
    const missing = await submitLeadToGoogleSheets(BASE_VALID_LEAD, { endpointUrl: '' });
    expect(missing.success).toBe(false);
    expect(missing.enquiryId).toBeUndefined();

    const serverErr = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://mock.local/exec',
      fetchImpl: async () => new Response('Server Error', { status: 500 }),
    });
    expect(serverErr.success).toBe(false);
  });

  it('submits all 24 columns with chauffeur-driven policy enforced and blocks duplicates', async () => {
    const capturedRows: Record<string, unknown>[] = [];
    const mockGasFetch: typeof fetch = async (_input, init) => {
      const parsed = JSON.parse(String(init?.body || '{}')) as Record<string, unknown>;
      capturedRows.push(parsed);
      return new Response(
        JSON.stringify({
          success: true,
          enquiryId: parsed.enquiryId,
          enquiryDate: parsed.enquiryDate,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    };

    const first = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://script.google.com/macros/s/demo/exec',
      fetchImpl: mockGasFetch,
    });

    expect(first.success).toBe(true);
    expect(capturedRows).toHaveLength(1);
    expect(capturedRows[0].bookingStatus).toBe('New Lead');
    expect(capturedRows[0].driverRequired).toContain('No Self-Drive');
    expect(capturedRows[0].utmSource).toBe('google');
    expect(capturedRows[0].deviceCategory).toBe('mobile');

    const dup = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://script.google.com/macros/s/demo/exec',
      fetchImpl: mockGasFetch,
    });
    expect(dup.success).toBe(false);
    expect(dup.isDuplicate).toBe(true);
    expect(capturedRows).toHaveLength(1);
  });
});
