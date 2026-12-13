import { useState, useEffect, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Calendar,
  MapPin,
  Users,
  Car,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  UserCheck,
} from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { TOUR_PACKAGES } from '../data/packages';
import { LeadFormPayload, LeadSubmissionResult, ServiceMode } from '../types/booking';
import {
  submitLeadToGoogleSheets,
  validateLeadPayload,
  validateStepOne,
  ValidationErrors,
} from '../services/leadService';
import { buildWhatsAppUrlFromLead } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export interface BookingEnquiryFormProps {
  defaultServiceMode?: ServiceMode;
  defaultTravelType?: string;
  defaultVehicleType?: string;
  defaultDestination?: string;
  defaultPackageName?: string;
  defaultAdditionalRequirements?: string;
  leadSource?: string;
  heading?: string;
  subheading?: string;
  onSuccessSubmit?: () => void;
}

const VEHICLE_TRAVEL_TYPES = [
  'Vehicle with Driver — Outstation Trip',
  'Vehicle with Driver — Local Mysuru Sightseeing',
  'Vehicle with Driver — Airport Transfer',
  'Vehicle with Driver — Tour Package',
  'Vehicle with Driver — Corporate / Event Travel',
  'Vehicle with Driver — Custom Trip Plan',
];

export function BookingEnquiryForm({
  defaultServiceMode = 'vehicle_with_driver',
  defaultTravelType = 'Vehicle with Driver — Outstation Trip',
  defaultVehicleType = 'Innova Crysta',
  defaultDestination = '',
  defaultPackageName = '',
  defaultAdditionalRequirements = '',
  leadSource = 'Website Two-Step Booking Form',
  heading = 'Request a Travel Quote',
  subheading = 'Chauffeur-driven vehicles & drivers for your own car. Save your Enquiry ID, then continue on WhatsApp.',
  onSuccessSubmit,
}: BookingEnquiryFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [startedTracked, setStartedTracked] = useState(false);

  const [form, setForm] = useState<LeadFormPayload>({
    customerName: '',
    phoneNumber: '',
    whatsappNumber: '',
    email: '',
    serviceMode: defaultServiceMode,
    travelType:
      defaultServiceMode === 'driver_for_own_car'
        ? 'Driver Only (Customer Own Vehicle)'
        : defaultTravelType,
    vehicleType:
      defaultServiceMode === 'driver_for_own_car'
        ? 'Customer Own Vehicle (Driver Only)'
        : defaultVehicleType,
    driverRequired:
      defaultServiceMode === 'driver_for_own_car'
        ? 'Yes (Driver for Customer Own Vehicle)'
        : 'Yes (Chauffeur-Driven — No Self-Drive)',
    pickupLocation: 'Mysuru',
    destination: defaultDestination,
    journeyStartDate: '',
    returnDate: '',
    passengers: '4',
    packageName: defaultPackageName,
    additionalRequirements: defaultAdditionalRequirements,
    leadSource,
    websiteTrap: '',
  });

  const [sameAsMobile, setSameAsMobile] = useState(true);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceMode: defaultServiceMode,
      travelType:
        defaultServiceMode === 'driver_for_own_car'
          ? 'Driver Only (Customer Own Vehicle)'
          : defaultTravelType || prev.travelType,
      vehicleType:
        defaultServiceMode === 'driver_for_own_car'
          ? 'Customer Own Vehicle (Driver Only)'
          : defaultVehicleType || prev.vehicleType,
      driverRequired:
        defaultServiceMode === 'driver_for_own_car'
          ? 'Yes (Driver for Customer Own Vehicle)'
          : 'Yes (Chauffeur-Driven — No Self-Drive)',
      destination: defaultDestination || prev.destination,
      packageName: defaultPackageName || prev.packageName,
      additionalRequirements: defaultAdditionalRequirements || prev.additionalRequirements,
      leadSource,
    }));
  }, [
    defaultServiceMode,
    defaultTravelType,
    defaultVehicleType,
    defaultDestination,
    defaultPackageName,
    defaultAdditionalRequirements,
    leadSource,
  ]);

  const markFormStarted = () => {
    if (!startedTracked) {
      setStartedTracked(true);
      trackEvent('lead_form_start', { lead_source: leadSource });
    }
  };

  const handleFieldChange = <K extends keyof LeadFormPayload>(key: K, value: LeadFormPayload[K]) => {
    markFormStarted();
    setForm((prev) => {
      const updated = { ...prev, [key]: value };
      if (key === 'phoneNumber' && sameAsMobile) {
        updated.whatsappNumber = String(value);
      }
      return updated;
    });

    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (result && !result.success) {
      setResult(null);
    }
  };

  const handleServiceModeChange = (mode: ServiceMode) => {
    markFormStarted();
    setForm((prev) => ({
      ...prev,
      serviceMode: mode,
      travelType:
        mode === 'driver_for_own_car'
          ? 'Driver Only (Customer Own Vehicle)'
          : VEHICLE_TRAVEL_TYPES.includes(prev.travelType)
            ? prev.travelType
            : 'Vehicle with Driver — Outstation Trip',
      vehicleType:
        mode === 'driver_for_own_car'
          ? 'Customer Own Vehicle (Driver Only)'
          : prev.vehicleType === 'Customer Own Vehicle (Driver Only)'
            ? 'Innova Crysta'
            : prev.vehicleType,
      driverRequired:
        mode === 'driver_for_own_car'
          ? 'Yes (Driver for Customer Own Vehicle)'
          : 'Yes (Chauffeur-Driven — No Self-Drive)',
      packageName: mode === 'driver_for_own_car' ? '' : prev.packageName,
    }));
    setErrors({});
  };

  const handleSameAsMobileToggle = (checked: boolean) => {
    setSameAsMobile(checked);
    if (checked) {
      setForm((prev) => ({ ...prev, whatsappNumber: prev.phoneNumber }));
      setErrors((prev) => ({ ...prev, whatsappNumber: undefined }));
    }
  };

  const handleNextStep = () => {
    const step1Errors = validateStepOne(form);
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const payload: LeadFormPayload = {
      ...form,
      whatsappNumber: sameAsMobile ? form.phoneNumber : form.whatsappNumber,
    };

    const validation = validateLeadPayload(payload);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      if (validation.customerName || validation.phoneNumber || validation.destination) {
        setStep(1);
      }
      setResult({
        success: false,
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    setResult(null);

    const response = await submitLeadToGoogleSheets(payload);
    setSubmitting(false);
    setResult(response);

    if (response.success) {
      trackEvent('lead_form_submit_success', {
        service_mode: payload.serviceMode,
        travel_type: payload.travelType,
        vehicle_category: payload.vehicleType,
        lead_source: leadSource,
      });
      onSuccessSubmit?.();
    } else {
      trackEvent('lead_form_submit_error', {
        service_mode: payload.serviceMode,
        lead_source: leadSource,
        is_duplicate: Boolean(response.isDuplicate),
      });
    }
  };

  const handleResetAfterSuccess = () => {
    setResult(null);
    setStep(1);
    setForm((prev) => ({
      ...prev,
      destination: '',
      journeyStartDate: '',
      returnDate: '',
      additionalRequirements: '',
    }));
  };

  const todayIso = new Date().toISOString().split('T')[0];

  if (result?.success && result.enquiryId) {
    const whatsappHref = buildWhatsAppUrlFromLead(
      { ...form, whatsappNumber: sameAsMobile ? form.phoneNumber : form.whatsappNumber },
      result.enquiryId,
    );

    return (
      <div
        id="enquiry-form"
        className="bg-white rounded-2xl border border-emerald-200 shadow-lg p-6 sm:p-8 animate-fade-up"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full mb-2">
              Enquiry Saved &bull; Ref: {result.enquiryId}
            </span>
            <h3 className="font-display text-2xl font-bold text-[#1F2937] mb-2">
              Thank You, {form.customerName}!
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
              {result.message}
            </p>
            <div className="bg-[#FAF8F5] rounded-xl p-4 border border-[#EFE8F8] text-sm text-slate-700 space-y-1.5 mb-5">
              <p>
                <strong>Enquiry ID:</strong> {result.enquiryId}
              </p>
              <p>
                <strong>Service:</strong> {form.travelType}
              </p>
              <p>
                <strong>Route:</strong> {form.pickupLocation} &rarr; {form.destination}
              </p>
              <p>
                <strong>Dates:</strong> {form.journeyStartDate}
                {form.returnDate ? ` to ${form.returnDate}` : ''}
              </p>
              <p>
                <strong>Vehicle / Driver:</strong> {form.vehicleType} ({form.driverRequired})
              </p>
            </div>
            <p className="text-xs text-[#32135B] bg-[#EFE8F8] border border-[#6D28D9]/20 rounded-lg px-3 py-2 mb-5">
              Saving your enquiry registers your request—your trip is confirmed after our Mysuru
              team verifies availability and shares your quotation on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    context: 'post_submit_continuation',
                    service_mode: form.serviceMode,
                  })
                }
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-6 py-3.5 rounded-xl shadow-sm transition-colors text-base min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAfterSuccess}
                className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 rounded-xl transition-colors text-sm cursor-pointer min-h-[48px]"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="enquiry-form"
      className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8"
    >
      {/* Header & Step Progress */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#32135B] bg-[#EFE8F8] px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6D28D9]" aria-hidden="true" />
            No Self-Drive Rentals &bull; Chauffeur Included
          </span>
          <span className="text-xs font-bold text-[#6D28D9]">Step {step} of 2</span>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">{heading}</h2>
        <p className="text-slate-600 text-sm sm:text-base mt-1.5">{subheading}</p>

        {/* Step Bar */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              step === 1
                ? 'border-[#32135B] bg-[#EFE8F8] text-[#32135B]'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            1. Contact &amp; Service
          </button>
          <button
            type="button"
            onClick={() => {
              if (Object.keys(validateStepOne(form)).length === 0) setStep(2);
            }}
            className={`text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              step === 2
                ? 'border-[#32135B] bg-[#EFE8F8] text-[#32135B]'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            2. Trip Dates &amp; Details
          </button>
        </div>
      </div>

      {result && !result.success && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-red-900"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-bold">Enquiry Could Not Be Saved</p>
            <p className="mt-0.5 text-red-800">{result.message}</p>
            {result.isDuplicate && result.enquiryId && (
              <a
                href={buildWhatsAppUrlFromLead(form, result.enquiryId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-2 font-bold text-[#16A34A] underline"
              >
                <MessageCircle className="w-4 h-4" />
                Continue existing enquiry {result.enquiryId} on WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam trap */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="websiteTrap">Leave this field empty</label>
          <input
            id="websiteTrap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.websiteTrap || ''}
            onChange={(e) => handleFieldChange('websiteTrap', e.target.value)}
          />
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-up">
            {/* Two Clear Service Choices (No Self-Drive) */}
            <div>
              <span className="block text-sm font-semibold text-[#1F2937] mb-2">
                Choose Service Type <span className="text-red-600">*</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleServiceModeChange('vehicle_with_driver')}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    form.serviceMode === 'vehicle_with_driver'
                      ? 'border-[#32135B] bg-[#EFE8F8]/70 ring-2 ring-[#6D28D9]/25'
                      : 'border-slate-200 hover:border-[#6D28D9]/50'
                  }`}
                >
                  <Car className="w-5 h-5 text-[#32135B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-sm font-bold text-[#32135B]">
                      A. Book a TC Travels Vehicle
                    </span>
                    <span className="block text-xs text-slate-600 mt-0.5">
                      Professional driver always included (No self-drive)
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleServiceModeChange('driver_for_own_car')}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    form.serviceMode === 'driver_for_own_car'
                      ? 'border-[#32135B] bg-[#EFE8F8]/70 ring-2 ring-[#6D28D9]/25'
                      : 'border-slate-200 hover:border-[#6D28D9]/50'
                  }`}
                >
                  <UserCheck className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-sm font-bold text-[#32135B]">
                      B. Hire a Driver for Your Own Car
                    </span>
                    <span className="block text-xs text-slate-600 mt-0.5">
                      Local Mysuru or outstation acting driver
                    </span>
                  </div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Customer Name */}
              <div>
                <label htmlFor="customerName" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Customer Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="customerName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.customerName}
                  onChange={(e) => handleFieldChange('customerName', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.customerName
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.customerName && (
                  <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Mobile Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="phoneNumber"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  value={form.phoneNumber}
                  onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.phoneNumber
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.phoneNumber && (
                  <p className="text-xs text-red-600 mt-1">{errors.phoneNumber}</p>
                )}
              </div>

              {/* Travel Type (shown for Service A; fixed clearly for Service B) */}
              {form.serviceMode === 'vehicle_with_driver' ? (
                <div>
                  <label htmlFor="travelType" className="block text-sm font-semibold text-[#1F2937] mb-1">
                    Trip Purpose <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="travelType"
                    value={form.travelType}
                    onChange={(e) => handleFieldChange('travelType', e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#1F2937] focus:border-[#32135B] focus:outline-none focus:ring-2 focus:ring-[#EFE8F8]"
                  >
                    {VEHICLE_TRAVEL_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label htmlFor="travelType" className="block text-sm font-semibold text-[#1F2937] mb-1">
                    Driver Duty Type <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="travelType"
                    value={form.travelType}
                    onChange={(e) => handleFieldChange('travelType', e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#1F2937] focus:border-[#32135B] focus:outline-none focus:ring-2 focus:ring-[#EFE8F8]"
                  >
                    <option value="Driver Only (Customer Own Vehicle)">
                      Driver for Customer Own Car (Local / Outstation)
                    </option>
                    <option value="Driver Only — One-Day Mysuru Duty">
                      One-Day Local Mysuru Driver
                    </option>
                    <option value="Driver Only — Multi-Day Outstation">
                      Multi-Day Outstation Driver
                    </option>
                    <option value="Driver Only — Corporate Car">Corporate Own-Car Driver</option>
                  </select>
                </div>
              )}

              {/* Destination */}
              <div>
                <label htmlFor="destination" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Destination / Route <span className="text-red-600">*</span>
                </label>
                <input
                  id="destination"
                  type="text"
                  required
                  placeholder="e.g., Coorg, Ooty, Bangalore Airport"
                  value={form.destination}
                  onChange={(e) => handleFieldChange('destination', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.destination
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.destination && (
                  <p className="text-xs text-red-600 mt-1">{errors.destination}</p>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center justify-center gap-2 bg-[#32135B] hover:bg-[#240D43] text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all text-base cursor-pointer min-h-[48px]"
              >
                Continue to Trip Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-slate-500">
                Step 1 of 2 &bull; Takes less than 30 seconds
              </p>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-up">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Pickup Location */}
              <div>
                <label htmlFor="pickupLocation" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#32135B]" aria-hidden="true" />
                    Pickup Location <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="pickupLocation"
                  type="text"
                  required
                  placeholder="e.g., Mysuru Railway Station / Home"
                  value={form.pickupLocation}
                  onChange={(e) => handleFieldChange('pickupLocation', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.pickupLocation
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.pickupLocation && (
                  <p className="text-xs text-red-600 mt-1">{errors.pickupLocation}</p>
                )}
              </div>

              {/* Passengers */}
              <div>
                <label htmlFor="passengers" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#32135B]" aria-hidden="true" />
                    Number of Passengers <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="passengers"
                  type="number"
                  min={1}
                  max={200}
                  required
                  value={form.passengers}
                  onChange={(e) => handleFieldChange('passengers', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.passengers
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.passengers && (
                  <p className="text-xs text-red-600 mt-1">{errors.passengers}</p>
                )}
              </div>

              {/* Starting Date */}
              <div>
                <label htmlFor="journeyStartDate" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#32135B]" aria-hidden="true" />
                    Starting Date <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="journeyStartDate"
                  type="date"
                  min={todayIso}
                  required
                  value={form.journeyStartDate}
                  onChange={(e) => handleFieldChange('journeyStartDate', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.journeyStartDate
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.journeyStartDate && (
                  <p className="text-xs text-red-600 mt-1">{errors.journeyStartDate}</p>
                )}
              </div>

              {/* Return Date */}
              <div>
                <label htmlFor="returnDate" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Return Date <span className="text-slate-400 font-normal">(Optional for one-way)</span>
                </label>
                <input
                  id="returnDate"
                  type="date"
                  min={form.journeyStartDate || todayIso}
                  value={form.returnDate}
                  onChange={(e) => handleFieldChange('returnDate', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.returnDate
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.returnDate && (
                  <p className="text-xs text-red-600 mt-1">{errors.returnDate}</p>
                )}
              </div>

              {/* Vehicle Category (applicable for Service A) */}
              {form.serviceMode === 'vehicle_with_driver' && (
                <div>
                  <label htmlFor="vehicleType" className="block text-sm font-semibold text-[#1F2937] mb-1">
                    Vehicle Category (Driver Included) <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="vehicleType"
                    value={form.vehicleType}
                    onChange={(e) => handleFieldChange('vehicleType', e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#1F2937] focus:border-[#32135B] focus:outline-none focus:ring-2 focus:ring-[#EFE8F8]"
                  >
                    <option value="Suggest Best Option (with Driver)">
                      Suggest Best Option (with Driver)
                    </option>
                    {VEHICLE_CATEGORIES.map((v) => (
                      <option key={v.id} value={v.categoryName}>
                        {v.categoryName} — {v.passengerCapacityExclDriver}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Package Selection (applicable for Service A) */}
              {form.serviceMode === 'vehicle_with_driver' && (
                <div>
                  <label htmlFor="packageName" className="block text-sm font-semibold text-[#1F2937] mb-1">
                    Package Selection <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <select
                    id="packageName"
                    value={form.packageName}
                    onChange={(e) => handleFieldChange('packageName', e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#1F2937] focus:border-[#32135B] focus:outline-none focus:ring-2 focus:ring-[#EFE8F8]"
                  >
                    <option value="">Vehicle with Driver Only / Custom Route</option>
                    <option value="Custom Travel Package">Custom Travel Itinerary</option>
                    {TOUR_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.title}>
                        {pkg.title} ({pkg.category})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* WhatsApp Number (Same as Mobile by default, editable) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="whatsappNumber" className="block text-sm font-semibold text-[#1F2937]">
                    WhatsApp Number <span className="text-red-600">*</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sameAsMobile}
                      onChange={(e) => handleSameAsMobileToggle(e.target.checked)}
                      className="rounded border-slate-300 text-[#32135B] focus:ring-[#32135B]"
                    />
                    Same as mobile
                  </label>
                </div>
                <input
                  id="whatsappNumber"
                  type="tel"
                  required
                  disabled={sameAsMobile}
                  placeholder="WhatsApp contact number"
                  value={sameAsMobile ? form.phoneNumber : form.whatsappNumber}
                  onChange={(e) => handleFieldChange('whatsappNumber', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-600 ${
                    errors.whatsappNumber
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.whatsappNumber && (
                  <p className="text-xs text-red-600 mt-1">{errors.whatsappNumber}</p>
                )}
              </div>

              {/* Email (Optional) */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[#1F2937] focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#32135B] focus:ring-[#EFE8F8]'
                  }`}
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label
                htmlFor="additionalRequirements"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                Additional Requirements
              </label>
              <textarea
                id="additionalRequirements"
                rows={3}
                placeholder={
                  form.serviceMode === 'driver_for_own_car'
                    ? 'Please mention your car model, Manual/Automatic transmission, reporting time, and trip notes...'
                    : 'Share AC/Non-AC preference, luggage carrier need, pickup time, or sightseeing notes...'
                }
                value={form.additionalRequirements}
                onChange={(e) => handleFieldChange('additionalRequirements', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-[#1F2937] focus:border-[#32135B] focus:outline-none focus:ring-2 focus:ring-[#EFE8F8]"
              />
            </div>

            {/* Privacy & Consent Notice */}
            <p className="text-xs text-slate-600 bg-[#FAF8F5] border border-[#EFE8F8] rounded-xl p-3 leading-relaxed">
              <strong>Privacy &amp; Consent:</strong> By submitting this form, you agree that TC
              Travels may use your contact and trip details to respond to your travel enquiry by
              phone or WhatsApp. Read our{' '}
              <Link to="/privacy-policy" className="text-[#32135B] font-semibold underline">
                Privacy Policy
              </Link>
              .
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center justify-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-3.5 rounded-xl transition-colors text-sm cursor-pointer min-h-[48px]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#32135B] hover:bg-[#240D43] disabled:opacity-70 text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all text-base cursor-pointer min-h-[48px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      Saving Enquiry...
                    </>
                  ) : (
                    <>Submit Booking Enquiry</>
                  )}
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Saved directly before opening WhatsApp.
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
