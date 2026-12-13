import { useState, useEffect, FormEvent } from 'react';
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
} from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { TOUR_PACKAGES } from '../data/packages';
import { LeadFormPayload, LeadSubmissionResult } from '../types/booking';
import { submitLeadToGoogleSheets, validateLeadPayload, ValidationErrors } from '../services/leadService';
import { buildWhatsAppUrlFromLead } from '../utils/whatsapp';

export interface BookingEnquiryFormProps {
  defaultTravelType?: string;
  defaultVehicleType?: string;
  defaultDriverRequired?: 'Yes' | 'No';
  defaultDestination?: string;
  defaultPackageName?: string;
  defaultAdditionalRequirements?: string;
  leadSource?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

const TRAVEL_TYPES = [
  'Local Mysore Sightseeing',
  'Outstation Trip',
  'Airport Transfer',
  'Tour Package',
  'Driver Service (Own Vehicle)',
  'Corporate / Event Travel',
  'Custom Trip Plan',
];

export function BookingEnquiryForm({
  defaultTravelType = 'Outstation Trip',
  defaultVehicleType = 'Innova and Innova Crysta',
  defaultDriverRequired = 'Yes',
  defaultDestination = '',
  defaultPackageName = '',
  defaultAdditionalRequirements = '',
  leadSource = 'Website Booking Form',
  heading = 'Book a Vehicle, Driver or Tour Package',
  subheading = 'Submit your journey details to register an enquiry ID in our system, then continue directly on WhatsApp for availability & quotation.',
  compact = false,
}: BookingEnquiryFormProps) {
  const [form, setForm] = useState<LeadFormPayload>({
    customerName: '',
    phoneNumber: '',
    whatsappNumber: '',
    email: '',
    travelType: defaultTravelType,
    vehicleType: defaultVehicleType,
    driverRequired: defaultDriverRequired,
    pickupLocation: 'Mysore',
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
      travelType: defaultTravelType || prev.travelType,
      vehicleType: defaultVehicleType || prev.vehicleType,
      driverRequired: defaultDriverRequired || prev.driverRequired,
      destination: defaultDestination || prev.destination,
      packageName: defaultPackageName || prev.packageName,
      additionalRequirements: defaultAdditionalRequirements || prev.additionalRequirements,
      leadSource,
    }));
  }, [
    defaultTravelType,
    defaultVehicleType,
    defaultDriverRequired,
    defaultDestination,
    defaultPackageName,
    defaultAdditionalRequirements,
    leadSource,
  ]);

  const handleFieldChange = <K extends keyof LeadFormPayload>(key: K, value: LeadFormPayload[K]) => {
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

  const handleSameAsMobileToggle = (checked: boolean) => {
    setSameAsMobile(checked);
    if (checked) {
      setForm((prev) => ({ ...prev, whatsappNumber: prev.phoneNumber }));
      setErrors((prev) => ({ ...prev, whatsappNumber: undefined }));
    }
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
  };

  const handleResetAfterSuccess = () => {
    setResult(null);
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
            <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
              Thank You, {form.customerName}!
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
              {result.message}
            </p>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-sm text-slate-700 space-y-1.5 mb-6">
              <p>
                <strong>Enquiry ID:</strong> {result.enquiryId}
              </p>
              <p>
                <strong>Route:</strong> {form.pickupLocation} &rarr; {form.destination}
              </p>
              <p>
                <strong>Dates:</strong> {form.journeyStartDate}
                {form.returnDate ? ` to ${form.returnDate}` : ''}
              </p>
              <p>
                <strong>Vehicle / Service:</strong> {form.vehicleType} (Driver: {form.driverRequired})
              </p>
            </div>
            <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-5">
              Note: Saving an enquiry registers your request—your trip is confirmed once our Mysore
              team verifies vehicle availability and shares your quotation on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-6 py-3.5 rounded-xl shadow-sm transition-colors text-base"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAfterSuccess}
                className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 rounded-xl transition-colors text-sm"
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
      className={`bg-white rounded-2xl border border-slate-200/90 shadow-lg ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-2">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Verified Lead Enquiry
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">{heading}</h2>
        <p className="text-slate-600 text-sm sm:text-base mt-1.5">{subheading}</p>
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
                className="inline-flex items-center gap-1.5 mt-2 font-bold text-emerald-700 underline"
              >
                <MessageCircle className="w-4 h-4" />
                Continue existing enquiry {result.enquiryId} on WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam trap (hidden from users, catches automated bots) */}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Customer Name */}
          <div>
            <label htmlFor="customerName" className="block text-sm font-semibold text-slate-800 mb-1">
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
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.customerName
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.customerName && <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>}
          </div>

          {/* Mobile Number */}
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-semibold text-slate-800 mb-1">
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
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.phoneNumber
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.phoneNumber && <p className="text-xs text-red-600 mt-1">{errors.phoneNumber}</p>}
          </div>

          {/* WhatsApp Number */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="whatsappNumber" className="block text-sm font-semibold text-slate-800">
                WhatsApp Number <span className="text-red-600">*</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sameAsMobile}
                  onChange={(e) => handleSameAsMobileToggle(e.target.checked)}
                  className="rounded border-slate-300 text-[#0F3D3E] focus:ring-[#0F3D3E]"
                />
                Same as Mobile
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
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-600 ${
                errors.whatsappNumber
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.whatsappNumber && (
              <p className="text-xs text-red-600 mt-1">{errors.whatsappNumber}</p>
            )}
          </div>

          {/* Email (Optional) */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-800 mb-1">
              Email Address <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.email
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>

          {/* Travel Type */}
          <div>
            <label htmlFor="travelType" className="block text-sm font-semibold text-slate-800 mb-1">
              Travel Type <span className="text-red-600">*</span>
            </label>
            <select
              id="travelType"
              value={form.travelType}
              onChange={(e) => handleFieldChange('travelType', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-teal-200"
            >
              {TRAVEL_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Vehicle Selection */}
          <div>
            <label htmlFor="vehicleType" className="block text-sm font-semibold text-slate-800 mb-1">
              <span className="inline-flex items-center gap-1">
                <Car className="w-3.5 h-3.5 text-[#0F3D3E]" aria-hidden="true" />
                Vehicle Selection <span className="text-red-600">*</span>
              </span>
            </label>
            <select
              id="vehicleType"
              value={form.vehicleType}
              onChange={(e) => handleFieldChange('vehicleType', e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-teal-200"
            >
              <option value="Not Sure / Suggest Best Option">Not Sure / Suggest Best Option</option>
              <option value="Customer Own Vehicle (Driver Only)">
                Customer Own Vehicle (Driver Only)
              </option>
              {VEHICLE_CATEGORIES.map((v) => (
                <option key={v.id} value={v.categoryName}>
                  {v.categoryName} ({v.seatingCapacity})
                </option>
              ))}
            </select>
          </div>

          {/* Driver Required */}
          <div>
            <label htmlFor="driverRequired" className="block text-sm font-semibold text-slate-800 mb-1">
              Driver Required <span className="text-red-600">*</span>
            </label>
            <select
              id="driverRequired"
              value={form.driverRequired}
              onChange={(e) => handleFieldChange('driverRequired', e.target.value as 'Yes' | 'No')}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-teal-200"
            >
              <option value="Yes">Yes — Include Professional Driver</option>
              <option value="No">No</option>
            </select>
          </div>

          {/* Number of Passengers */}
          <div>
            <label htmlFor="passengers" className="block text-sm font-semibold text-slate-800 mb-1">
              <span className="inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#0F3D3E]" aria-hidden="true" />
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
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.passengers
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.passengers && <p className="text-xs text-red-600 mt-1">{errors.passengers}</p>}
          </div>

          {/* Pickup Location */}
          <div>
            <label htmlFor="pickupLocation" className="block text-sm font-semibold text-slate-800 mb-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0F3D3E]" aria-hidden="true" />
                Pickup Location <span className="text-red-600">*</span>
              </span>
            </label>
            <input
              id="pickupLocation"
              type="text"
              required
              placeholder="e.g., Mysore Railway Station / Home"
              value={form.pickupLocation}
              onChange={(e) => handleFieldChange('pickupLocation', e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.pickupLocation
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.pickupLocation && (
              <p className="text-xs text-red-600 mt-1">{errors.pickupLocation}</p>
            )}
          </div>

          {/* Destination */}
          <div>
            <label htmlFor="destination" className="block text-sm font-semibold text-slate-800 mb-1">
              Destination <span className="text-red-600">*</span>
            </label>
            <input
              id="destination"
              type="text"
              required
              placeholder="e.g., Coorg / Ooty / Bangalore Airport"
              value={form.destination}
              onChange={(e) => handleFieldChange('destination', e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.destination
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.destination && (
              <p className="text-xs text-red-600 mt-1">{errors.destination}</p>
            )}
          </div>

          {/* Journey Start Date */}
          <div>
            <label htmlFor="journeyStartDate" className="block text-sm font-semibold text-slate-800 mb-1">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0F3D3E]" aria-hidden="true" />
                Journey Start Date <span className="text-red-600">*</span>
              </span>
            </label>
            <input
              id="journeyStartDate"
              type="date"
              min={todayIso}
              required
              value={form.journeyStartDate}
              onChange={(e) => handleFieldChange('journeyStartDate', e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.journeyStartDate
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.journeyStartDate && (
              <p className="text-xs text-red-600 mt-1">{errors.journeyStartDate}</p>
            )}
          </div>

          {/* Return Date */}
          <div>
            <label htmlFor="returnDate" className="block text-sm font-semibold text-slate-800 mb-1">
              Return Date <span className="text-slate-400 font-normal">(Optional for one-way)</span>
            </label>
            <input
              id="returnDate"
              type="date"
              min={form.journeyStartDate || todayIso}
              value={form.returnDate}
              onChange={(e) => handleFieldChange('returnDate', e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 ${
                errors.returnDate
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-300 focus:border-[#0F3D3E] focus:ring-teal-200'
              }`}
            />
            {errors.returnDate && <p className="text-xs text-red-600 mt-1">{errors.returnDate}</p>}
          </div>
        </div>

        {/* Package Selection */}
        <div>
          <label htmlFor="packageName" className="block text-sm font-semibold text-slate-800 mb-1">
            Package Selection <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <select
            id="packageName"
            value={form.packageName}
            onChange={(e) => handleFieldChange('packageName', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-teal-200"
          >
            <option value="">No Specific Package / Vehicle Only</option>
            <option value="Custom Travel Package">Custom Travel Package (Build My Itinerary)</option>
            {TOUR_PACKAGES.map((pkg) => (
              <option key={pkg.id} value={pkg.title}>
                {pkg.title} ({pkg.category})
              </option>
            ))}
          </select>
        </div>

        {/* Additional Requirements */}
        <div>
          <label
            htmlFor="additionalRequirements"
            className="block text-sm font-semibold text-slate-800 mb-1"
          >
            Additional Requirements
          </label>
          <textarea
            id="additionalRequirements"
            rows={3}
            placeholder="Share AC preference, luggage carrier, child/elderly needs, flight timings, or car model if hiring a driver..."
            value={form.additionalRequirements}
            onChange={(e) => handleFieldChange('additionalRequirements', e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092829] disabled:opacity-70 text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all text-base cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                Saving Your Enquiry...
              </>
            ) : (
              <>Submit Booking Enquiry</>
            )}
          </button>
          <p className="text-xs text-slate-500">
            Your enquiry is saved securely before opening WhatsApp so we never lose your request.
          </p>
        </div>
      </form>
    </div>
  );
}

