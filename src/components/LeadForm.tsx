import { FormEvent, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Loader2, MessageCircle } from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { LeadFormPayload, LeadSubmissionResult, ServiceMode } from '../types/booking';
import { submitLeadToGoogleSheets, cleanPhoneInput, getPhoneError, validateLeadPayload, ValidationErrors } from '../services/leadService';
import { buildWhatsAppUrlFromLead } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const LEAD_SAVED_KEY = 'tc_travels_lead_saved';

/** True once an enquiry was sent in this browser tab. A new visit in a new tab asks again. */
export function hasSavedLead(): boolean {
  try {
    return window.sessionStorage.getItem(LEAD_SAVED_KEY) !== null;
  } catch {
    return false;
  }
}

const NEED_OPTIONS = [
  { value: 'Vehicle with Driver — Outstation Trip', label: 'Outstation trip' },
  { value: 'Vehicle with Driver — Local Mysuru Sightseeing', label: 'Local Mysore sightseeing' },
  { value: 'Vehicle with Driver — Airport Transfer', label: 'Airport pickup / drop' },
  { value: 'Vehicle with Driver — Tour Package', label: 'Tour package' },
  { value: 'Vehicle with Driver — Corporate / Event Travel', label: 'Wedding, event or corporate' },
  { value: 'Vehicle with Driver — Custom Trip Plan', label: 'Custom trip plan' },
  { value: 'Driver Only (Customer Own Vehicle)', label: 'Driver for my own car' },
];

const INPUT_CLASS =
  'w-full min-h-[48px] rounded-xl border bg-white px-3.5 py-2.5 text-[#1F2937] placeholder:text-slate-400 focus:outline-none focus:ring-2';

export interface LeadFormProps {
  leadSource: string;
  serviceMode?: ServiceMode;
  travelType?: string;
  vehicleType?: string;
  destination?: string;
  packageName?: string;
  additionalRequirements?: string;
  buttonLabel?: string;
  /** `row` puts the fields side by side on wide screens. */
  layout?: 'stack' | 'row';
  /** Adds the optional date, service, vehicle and notes fields. */
  withTripDetails?: boolean;
  onSaved?: () => void;
}

export function LeadForm({
  leadSource,
  serviceMode = 'vehicle_with_driver',
  travelType = 'Vehicle with Driver — Outstation Trip',
  vehicleType = '',
  destination: defaultDestination = '',
  packageName = '',
  additionalRequirements = '',
  buttonLabel = 'Get My Free Quote',
  layout = 'stack',
  withTripDetails = false,
  onSaved,
}: LeadFormProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  // null means "not touched yet", so the page's own default is used.
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState<string | null>(null);
  const [need, setNeed] = useState<string | null>(null);
  const [vehicle, setVehicle] = useState<string | null>(null);
  const [startDate, setStartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('');
  const [notes, setNotes] = useState('');
  const [trap, setTrap] = useState('');

  const [showMore, setShowMore] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);
  const [sentLead, setSentLead] = useState<LeadFormPayload | null>(null);

  const pageNeed = serviceMode === 'driver_for_own_car' ? 'Driver Only (Customer Own Vehicle)' : travelType;
  const selectedNeed = need ?? pageNeed;
  const driverOnly = selectedNeed.startsWith('Driver Only');
  const selectedVehicle = vehicle ?? vehicleType;

  const buildPayload = (): LeadFormPayload => ({
    customerName: name,
    phoneNumber: phone,
    whatsappNumber: phone,
    email: '',
    serviceMode: driverOnly ? 'driver_for_own_car' : 'vehicle_with_driver',
    travelType: selectedNeed,
    vehicleType: driverOnly ? 'Customer Own Vehicle (Driver Only)' : selectedVehicle,
    driverRequired: driverOnly ? 'Yes (Driver for Customer Own Vehicle)' : 'Yes (Chauffeur-Driven — No Self-Drive)',
    pickupLocation: '',
    destination: destination ?? defaultDestination,
    journeyStartDate: startDate,
    returnDate,
    passengers,
    packageName: driverOnly ? '' : packageName,
    additionalRequirements: [additionalRequirements, notes.trim()].filter(Boolean).join(' | '),
    leadSource,
    websiteTrap: trap,
  });

  const onEdit = (field?: keyof ValidationErrors) => {
    if (!started.current) {
      started.current = true;
      trackEvent('lead_form_start', { lead_source: leadSource });
    }
    if (field) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (result) setResult(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const payload = buildPayload();
    const found = validateLeadPayload(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      if (found.returnDate || found.passengers) setShowMore(true);
      const firstBad = found.customerName ? 'name' : found.phoneNumber ? 'phone' : null;
      if (firstBad) document.getElementById(`${id}-${firstBad}`)?.focus();
      return;
    }

    setSubmitting(true);
    setResult(null);
    const response = await submitLeadToGoogleSheets(payload);
    setSubmitting(false);
    setSentLead(payload);
    setResult(response);
    trackEvent(response.success ? 'lead_form_submit_success' : 'lead_form_submit_error', {
      lead_source: leadSource,
      travel_type: payload.travelType,
      is_duplicate: Boolean(response.isDuplicate),
    });

    if (response.success || response.isDuplicate) {
      try {
        window.sessionStorage.setItem(LEAD_SAVED_KEY, String(Date.now()));
      } catch {
        // Storage unavailable (private mode)
      }
    }
    if (response.success) onSaved?.();
    requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  };

  const whatsappButton = (label: string) =>
    sentLead && (
      <a
        href={buildWhatsAppUrlFromLead(sentLead, result?.enquiryId)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { context: 'after_enquiry', lead_source: leadSource })}
        className="inline-flex items-center justify-center gap-2 min-h-[48px] mt-3 rounded-xl bg-[#15803D] hover:bg-[#166534] px-5 py-3 font-bold text-white transition-colors"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        {label}
      </a>
    );

  if (result?.success && sentLead) {
    return (
      <div ref={rootRef} role="status" className="scroll-mt-28">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-8 h-8 text-[#15803D] shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display text-xl font-bold text-[#1F2937]">
              Thank you, {sentLead.customerName.trim()}!
            </p>
            <p className="text-sm text-slate-600 mt-1">{result.message}</p>
            <p className="text-xs text-slate-500 mt-1">Reference: {result.enquiryId}</p>
            {whatsappButton('Chat on WhatsApp now')}
          </div>
        </div>
      </div>
    );
  }

  const border = (bad?: string) =>
    bad ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:border-[#6D28D9] focus:ring-[#6D28D9]/20';
  const label = 'block text-sm font-semibold text-[#1F2937] mb-1';
  const errorText = (field: string, msg?: string) =>
    msg && (
      <p id={`${id}-${field}-error`} className="text-xs text-red-700 mt-1">
        {msg}
      </p>
    );
  const today = new Date().toLocaleDateString('en-CA');

  return (
    <div ref={rootRef} className="scroll-mt-28">
      {result && !result.success && (
        <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <p className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            {result.message}
          </p>
          {whatsappButton(result.isDuplicate ? 'Continue on WhatsApp' : 'Send my details on WhatsApp')}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </div>

        <div className={layout === 'row' ? 'grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto] lg:items-start' : 'space-y-3'}>
          <div>
            <label htmlFor={`${id}-name`} className={label}>
              Your name
            </label>
            <input
              id={`${id}-name`}
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.customerName)}
              aria-describedby={errors.customerName ? `${id}-name-error` : undefined}
              placeholder="Full name"
              value={name}
              onChange={(e) => {
                onEdit('customerName');
                setName(e.target.value);
              }}
              className={`${INPUT_CLASS} ${border(errors.customerName)}`}
            />
            {errorText('name', errors.customerName)}
          </div>

          <div>
            <label htmlFor={`${id}-phone`} className={label}>
              Mobile number
            </label>
            <input
              id={`${id}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={errors.phoneNumber ? `${id}-phone-error` : undefined}
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => {
                onEdit('phoneNumber');
                setPhone(cleanPhoneInput(e.target.value));
              }}
              onBlur={() => {
                if (phone.trim()) setErrors((prev) => ({ ...prev, phoneNumber: getPhoneError(phone) }));
              }}
              className={`${INPUT_CLASS} ${border(errors.phoneNumber)}`}
            />
            {errorText('phone', errors.phoneNumber)}
          </div>

          <div>
            <label htmlFor={`${id}-destination`} className={label}>
              Where to? <span className="font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id={`${id}-destination`}
              type="text"
              placeholder="Coorg, Ooty, airport…"
              value={destination ?? defaultDestination}
              onChange={(e) => {
                onEdit();
                setDestination(e.target.value);
              }}
              className={`${INPUT_CLASS} ${border()}`}
            />
          </div>

          {withTripDetails && (
            <div>
              <button
                type="button"
                onClick={() => setShowMore((open) => !open)}
                aria-expanded={showMore}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#6D28D9] hover:text-[#32135B] cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
                Add date and trip details (optional)
              </button>

              {showMore && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label htmlFor={`${id}-need`} className={label}>
                      What do you need?
                    </label>
                    <select
                      id={`${id}-need`}
                      value={selectedNeed}
                      onChange={(e) => {
                        onEdit();
                        setNeed(e.target.value);
                      }}
                      className={`${INPUT_CLASS} ${border()}`}
                    >
                      {NEED_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {!driverOnly && (
                    <div>
                      <label htmlFor={`${id}-vehicle`} className={label}>
                        Vehicle
                      </label>
                      <select
                        id={`${id}-vehicle`}
                        value={selectedVehicle}
                        onChange={(e) => {
                          onEdit();
                          setVehicle(e.target.value);
                        }}
                        className={`${INPUT_CLASS} ${border()}`}
                      >
                        <option value="">Suggest the best one</option>
                        {VEHICLE_CATEGORIES.map((v) => (
                          <option key={v.id} value={v.categoryName}>
                            {v.categoryName}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label htmlFor={`${id}-start`} className={label}>
                      Travel date
                    </label>
                    <input
                      id={`${id}-start`}
                      type="date"
                      min={today}
                      value={startDate}
                      onChange={(e) => {
                        onEdit('returnDate');
                        setStartDate(e.target.value);
                      }}
                      className={`${INPUT_CLASS} ${border()}`}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${id}-return`} className={label}>
                      Return date
                    </label>
                    <input
                      id={`${id}-return`}
                      type="date"
                      min={startDate || today}
                      value={returnDate}
                      onChange={(e) => {
                        onEdit('returnDate');
                        setReturnDate(e.target.value);
                      }}
                      className={`${INPUT_CLASS} ${border(errors.returnDate)}`}
                    />
                    {errorText('return', errors.returnDate)}
                  </div>

                  <div>
                    <label htmlFor={`${id}-pax`} className={label}>
                      Passengers
                    </label>
                    <input
                      id={`${id}-pax`}
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={200}
                      value={passengers}
                      onChange={(e) => {
                        onEdit('passengers');
                        setPassengers(e.target.value);
                      }}
                      className={`${INPUT_CLASS} ${border(errors.passengers)}`}
                    />
                    {errorText('pax', errors.passengers)}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${id}-notes`} className={label}>
                      Anything else?
                    </label>
                    <textarea
                      id={`${id}-notes`}
                      rows={2}
                      placeholder={driverOnly ? 'Car model, manual or automatic, pickup time…' : 'Pickup place, time, luggage…'}
                      value={notes}
                      onChange={(e) => {
                        onEdit();
                        setNotes(e.target.value);
                      }}
                      className={`${INPUT_CLASS} ${border()}`}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={`inline-flex w-full items-center justify-center gap-2 min-h-[48px] rounded-xl bg-[#32135B] hover:bg-[#4C1D95] disabled:opacity-70 px-6 py-3 font-bold text-white whitespace-nowrap transition-colors cursor-pointer ${
              layout === 'row' ? 'md:self-end lg:self-start lg:mt-6' : ''
            }`}
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                {buttonLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-3">
          We will only call or WhatsApp you about this trip.{' '}
          <Link to="/privacy-policy" className="underline hover:text-[#32135B]">
            Privacy policy
          </Link>
        </p>
      </form>
    </div>
  );
}
