import { describe, it, expect, beforeEach } from 'vitest';
import {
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
  travelType: 'Outstation Trip',
  vehicleType: 'Innova and Innova Crysta',
  driverRequired: 'Yes',
  pickupLocation: 'Mysore Railway Station',
  destination: 'Coorg',
  journeyStartDate: '2026-12-20',
  returnDate: '2026-12-22',
  passengers: '5',
  packageName: 'Coorg Hill Station Escape',
  additionalRequirements: 'Need roof carrier for luggage',
  leadSource: 'Unit Test',
  websiteTrap: '',
};

describe('leadService validation and Google Sheets submission', () => {
  beforeEach(() => {
    clearDuplicateCacheForTesting();
  });

  it('normalizes and validates Indian & international phone numbers properly', () => {
    expect(normalizePhoneNumber('+91 97414-22544')).toBe('9741422544');
    expect(normalizePhoneNumber('09741422544')).toBe('9741422544');
    expect(isValidPhoneNumber('9741422544')).toBe(true);
    expect(isValidPhoneNumber('9999999999')).toBe(false);
    expect(isValidPhoneNumber('1234567890')).toBe(false);
    expect(isValidPhoneNumber('12345')).toBe(false);
  });

  it('rejects missing fields and invalid date ranges', () => {
    const errors = validateLeadPayload({
      ...BASE_VALID_LEAD,
      customerName: 'A',
      phoneNumber: '123',
      returnDate: '2026-12-18',
      passengers: '0',
    });

    expect(errors.customerName).toBeDefined();
    expect(errors.phoneNumber).toBeDefined();
    expect(errors.returnDate).toBeDefined();
    expect(errors.passengers).toBeDefined();
  });

  it('blocks spam when honeypot field is populated', async () => {
    const res = await submitLeadToGoogleSheets(
      { ...BASE_VALID_LEAD, websiteTrap: 'http://spam.example' },
      { endpointUrl: 'https://example.invalid/exec' },
    );
    expect(res.success).toBe(false);
    expect(res.message).toMatch(/spam/i);
  });

  it('never reports success if Google Apps Script endpoint URL is missing', async () => {
    const res = await submitLeadToGoogleSheets(BASE_VALID_LEAD, { endpointUrl: '' });
    expect(res.success).toBe(false);
    expect(res.enquiryId).toBeUndefined();
  });

  it('never reports success if endpoint returns HTTP 500 or success:false', async () => {
    const failingFetch: typeof fetch = async () =>
      new Response(JSON.stringify({ success: false, message: 'Sheet unavailable' }), {
        status: 500,
      });

    const res = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://mock.local/exec',
      fetchImpl: failingFetch,
    });
    expect(res.success).toBe(false);
  });

  it('never reports success if network fetch throws an error', async () => {
    const throwingFetch: typeof fetch = async () => {
      throw new Error('Network disconnected');
    };

    const res = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://mock.local/exec',
      fetchImpl: throwingFetch,
    });
    expect(res.success).toBe(false);
    expect(res.message).toMatch(/network error/i);
  });

  it('serializes all lead columns accurately, confirms success, and blocks duplicates', async () => {
    const capturedRows: Record<string, unknown>[] = [];
    let capturedHeaders: HeadersInit | undefined;

    const mockGasFetch: typeof fetch = async (_input, init) => {
      capturedHeaders = init?.headers;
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

    const firstResult = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://script.google.com/macros/s/demo/exec',
      fetchImpl: mockGasFetch,
    });

    expect(firstResult.success).toBe(true);
    expect(firstResult.enquiryId).toMatch(/^TCT-\d{6}-[A-Z0-9]{4}$/);
    expect(capturedRows).toHaveLength(1);
    expect(capturedHeaders).toEqual({ 'Content-Type': 'text/plain;charset=utf-8' });
    expect(capturedRows[0].bookingStatus).toBe('New Lead');
    expect(capturedRows[0].phoneNumber).toBe('9845012345');
    expect(capturedRows[0].whatsappNumber).toBe('9845012345');
    expect(capturedRows[0].vehicleType).toBe('Innova and Innova Crysta');
    expect(capturedRows[0].driverRequired).toBe('Yes');
    expect(capturedRows[0].packageName).toBe('Coorg Hill Station Escape');

    // Immediate duplicate submission should be blocked locally without calling endpoint again
    const duplicateResult = await submitLeadToGoogleSheets(BASE_VALID_LEAD, {
      endpointUrl: 'https://script.google.com/macros/s/demo/exec',
      fetchImpl: mockGasFetch,
    });
    expect(duplicateResult.success).toBe(false);
    expect(duplicateResult.isDuplicate).toBe(true);
    expect(duplicateResult.enquiryId).toBe(firstResult.enquiryId);
    expect(capturedRows).toHaveLength(1);
  });
});
