import { SITE_CONFIG } from '../config/siteConfig';
import { LeadFormPayload, LeadSubmissionResult } from '../types/booking';
import { getLeadAttribution } from '../utils/analytics';

const DUPLICATE_COOLDOWN_MS = 10 * 60 * 1000;
const STORAGE_KEY = 'tc_travels_recent_leads_v1';
const memoryDedupStore = new Map<string, { timestamp: number; enquiryId: string }>();

export interface ValidationErrors {
  customerName?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  email?: string;
  returnDate?: string;
  passengers?: string;
}

export function normalizePhoneNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '').replace(/^00/, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/** Keeps only characters that belong in a phone number while the customer types or pastes. */
export function cleanPhoneInput(raw: string): string {
  return raw.replace(/[^\d+\-() ]/g, '').replace(/(?!^)\+/g, '');
}

/** Says what is wrong with a mobile number, or returns undefined when it is fine. */
export function getPhoneError(raw: string): string | undefined {
  const digits = normalizePhoneNumber(raw);
  if (!digits) return 'Please enter your mobile number.';
  if (/^(\d)\1+$/.test(digits) || ['1234567890', '0123456789', '9876543210'].includes(digits)) {
    return 'Please enter your real mobile number so we can call you.';
  }

  // Numbers from other countries must start with + (or 00) and the country code.
  const typed = raw.trim();
  if (/^(\+|00)/.test(typed) && !/^(\+|00)[\s(-]*91/.test(typed)) {
    return digits.length >= 10 && digits.length <= 15
      ? undefined
      : 'Please check the number, including the country code.';
  }

  if (digits.length !== 10) {
    return digits.length < 10
      ? `Mobile number must have 10 digits. You entered ${digits.length}.`
      : 'Mobile number must have 10 digits. This one is too long.';
  }
  if (!/^[6-9]/.test(digits)) return 'Indian mobile numbers start with 6, 7, 8 or 9. Please check the number.';
  return undefined;
}

export function isValidPhoneNumber(raw: string): boolean {
  return getPhoneError(raw) === undefined;
}

/** Only name and mobile number are required, so customers can enquire in seconds. */
export function validateLeadPayload(payload: LeadFormPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (payload.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name.';
  }

  const phoneError = getPhoneError(payload.phoneNumber);
  if (phoneError) errors.phoneNumber = phoneError;

  if (payload.whatsappNumber && !isValidPhoneNumber(payload.whatsappNumber)) {
    errors.whatsappNumber = 'Enter a valid WhatsApp number.';
  }

  if (payload.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }

  if (payload.journeyStartDate && payload.returnDate && payload.returnDate < payload.journeyStartDate) {
    errors.returnDate = 'Return date cannot be earlier than the starting date.';
  }

  if (payload.passengers) {
    const pax = Number(payload.passengers);
    if (!Number.isInteger(pax) || pax < 1 || pax > 200) {
      errors.passengers = 'Enter a passenger count between 1 and 200.';
    }
  }

  return errors;
}

export function createSubmissionFingerprint(payload: LeadFormPayload): string {
  return [
    normalizePhoneNumber(payload.phoneNumber),
    payload.serviceMode,
    payload.travelType.trim().toLowerCase(),
    payload.vehicleType.trim().toLowerCase(),
    payload.pickupLocation.trim().toLowerCase(),
    payload.destination.trim().toLowerCase(),
    payload.journeyStartDate.trim(),
    payload.packageName.trim().toLowerCase(),
  ].join('|');
}

export function generateEnquiryId(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const y = String(date.getFullYear()).slice(-2);
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TCT-${y}${m}${d}-${rand}`;
}

export function formatEnquiryDateTime(date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

function getRecentRecord(fingerprint: string): { timestamp: number; enquiryId: string } | null {
  const now = Date.now();
  const inMemory = memoryDedupStore.get(fingerprint);
  if (inMemory && now - inMemory.timestamp < DUPLICATE_COOLDOWN_MS) {
    return inMemory;
  }

  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, { timestamp: number; enquiryId: string }>;
        const entry = parsed[fingerprint];
        if (entry && now - entry.timestamp < DUPLICATE_COOLDOWN_MS) {
          return entry;
        }
      }
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return null;
}

function recordSuccessfulSubmission(fingerprint: string, enquiryId: string): void {
  const record = { timestamp: Date.now(), enquiryId };
  memoryDedupStore.set(fingerprint, record);
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      const parsed: Record<string, { timestamp: number; enquiryId: string }> = raw ? JSON.parse(raw) : {};
      parsed[fingerprint] = record;
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
  } catch {
    // Ignore storage write errors
  }
}

export function clearDuplicateCacheForTesting(): void {
  memoryDedupStore.clear();
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore
  }
}

export interface SubmitLeadOptions {
  endpointUrl?: string;
  fetchImpl?: typeof fetch;
}

/**
 * Submits a validated lead to Google Apps Script Web App with all 24 columns.
 * Guarantees that a success status is ONLY returned when Google Apps Script
 * confirms a successful write.
 */
export async function submitLeadToGoogleSheets(
  payload: LeadFormPayload,
  options: SubmitLeadOptions = {},
): Promise<LeadSubmissionResult> {
  if (payload.websiteTrap && payload.websiteTrap.trim().length > 0) {
    return {
      success: false,
      message: 'Submission blocked by spam protection. Please refresh and try again.',
    };
  }

  // Enforce No Self-Drive policy on payload level
  const normalizedDriverPolicy =
    payload.serviceMode === 'driver_for_own_car'
      ? 'Yes (Driver for Customer Own Vehicle)'
      : 'Yes (Chauffeur-Driven — No Self-Drive)';

  const validationErrors = validateLeadPayload(payload);
  if (Object.keys(validationErrors).length > 0) {
    const firstError = Object.values(validationErrors)[0];
    return {
      success: false,
      message: firstError || 'Please complete all required booking details.',
    };
  }

  const fingerprint = createSubmissionFingerprint(payload);
  const recent = getRecentRecord(fingerprint);
  if (recent) {
    return {
      success: false,
      isDuplicate: true,
      enquiryId: recent.enquiryId,
      message: `We already received this enquiry (Ref: ${recent.enquiryId}). You can continue on WhatsApp or update your dates to send a new request.`,
    };
  }

  const endpointUrl = (options.endpointUrl ?? SITE_CONFIG.googleAppsScriptUrl).trim();
  if (!endpointUrl) {
    return {
      success: false,
      message:
        'Our online enquiry form is temporarily unavailable. Please send these details on WhatsApp or call +91 9741422544.',
    };
  }

  const attribution = getLeadAttribution();
  const enquiryId = generateEnquiryId();
  const enquiryDate = formatEnquiryDateTime();

  const requestBody = {
    enquiryId,
    enquiryDate,
    customerName: payload.customerName.trim(),
    phoneNumber: normalizePhoneNumber(payload.phoneNumber),
    whatsappNumber: normalizePhoneNumber(payload.whatsappNumber || payload.phoneNumber),
    email: payload.email.trim(),
    travelType: payload.travelType.trim(),
    vehicleType:
      payload.serviceMode === 'driver_for_own_car'
        ? 'Customer Own Vehicle (Driver Only)'
        : payload.vehicleType.trim(),
    driverRequired: normalizedDriverPolicy,
    pickupLocation: payload.pickupLocation.trim(),
    destination: payload.destination.trim(),
    journeyStartDate: payload.journeyStartDate,
    returnDate: payload.returnDate || '',
    passengers: String(payload.passengers).trim(),
    packageName:
      payload.serviceMode === 'driver_for_own_car' ? '' : payload.packageName.trim(),
    additionalRequirements: payload.additionalRequirements.trim(),
    leadSource: payload.leadSource || 'TC Travels Website',
    bookingStatus: 'New Lead',
    followUpDate: '',
    landingPageUrl: payload.landingPageUrl || attribution.landingPageUrl,
    utmSource: payload.utmSource ?? attribution.utmSource,
    utmMedium: payload.utmMedium ?? attribution.utmMedium,
    utmCampaign: payload.utmCampaign ?? attribution.utmCampaign,
    deviceCategory: payload.deviceCategory || attribution.deviceCategory,
    websiteTrap: '',
  };

  const fetchFn = options.fetchImpl ?? fetch;

  try {
    const response = await fetchFn(endpointUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      return {
        success: false,
        message: `Could not save your enquiry (server returned status ${response.status}). Please retry or contact us on WhatsApp.`,
      };
    }

    const data = (await response.json()) as {
      success?: boolean;
      enquiryId?: string;
      enquiryDate?: string;
      message?: string;
      isDuplicate?: boolean;
    };

    if (!data || data.success !== true) {
      return {
        success: false,
        isDuplicate: Boolean(data?.isDuplicate),
        enquiryId: data?.enquiryId,
        message:
          data?.message ||
          'We could not verify that your enquiry was saved. Please retry or send your trip details on WhatsApp.',
      };
    }

    const confirmedId = data.enquiryId || enquiryId;
    recordSuccessfulSubmission(fingerprint, confirmedId);

    return {
      success: true,
      enquiryId: confirmedId,
      enquiryDate: data.enquiryDate || enquiryDate,
      message: 'We have your details and will contact you with availability and a quotation.',
    };
  } catch {
    return {
      success: false,
      message:
        'Network error while saving your enquiry. Your details were NOT saved—please retry or contact +91 9741422544 on WhatsApp.',
    };
  }
}
