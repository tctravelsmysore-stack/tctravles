import { useState } from 'react';
import { Check, MapPin, Compass, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { trackEvent } from '../utils/analytics';

const DESTINATION_OPTIONS = [
  'Mysuru Local Sightseeing',
  'Coorg (Madikeri)',
  'Ooty & Coonoor',
  'Wayanad',
  'Chikmagalur',
  'Munnar',
  'Kodaikanal',
  'Bandipur / Kabini',
  'Tirupati',
  'Dharmasthala & Kukke Subramanya',
  'Kudremukh Trek Base',
  'Bengaluru / BLR Airport',
];

export function CustomTripPlannerPage() {
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(['Coorg (Madikeri)']);
  const [customStop, setCustomStop] = useState('');
  const [tripDays, setTripDays] = useState<number>(2);
  const [preferredVehicle, setPreferredVehicle] = useState('Innova Crysta');
  const [tripStyle, setTripStyle] = useState('Family Holiday');

  const toggleDestination = (dest: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(dest) ? prev.filter((item) => item !== dest) : [...prev, dest],
    );
  };

  const allSelectedStops = [
    ...selectedDestinations,
    ...(customStop.trim() ? [customStop.trim()] : []),
  ];

  const destinationSummary =
    allSelectedStops.length > 0 ? allSelectedStops.join(' -> ') : 'Custom South India Circuit';

  return (
    <>
      <SeoHead path="/custom-trip-planner" />

      <section className="bg-[#32135B] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D6AF62] mb-2">
            Chauffeur-Driven Custom Itineraries &bull; No Self-Drive
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Custom Trip Planner
          </h1>
          <p className="text-[#EFE8F8] text-sm sm:text-base leading-relaxed">
            Build your own travel itinerary from Mysuru by choosing destinations, duration, trip
            style, and preferred vehicle with driver. Submit your plan to get a tailored quotation.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
              Itinerary Builder &bull; Destinations
            </span>
            <h2 className="font-display text-xl font-bold text-[#32135B] mt-1">
              Select Your Stops
            </h2>
            <p className="text-xs text-slate-500 mt-1">Choose one or more destinations.</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {DESTINATION_OPTIONS.map((dest) => {
                const selected = selectedDestinations.includes(dest);
                return (
                  <button
                    key={dest}
                    type="button"
                    onClick={() => toggleDestination(dest)}
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-2 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#32135B] text-white border-[#32135B]'
                        : 'bg-[#FAF8F5] text-[#1F2937] border-slate-200 hover:border-[#6D28D9]'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5 text-[#D6AF62]" />}
                    {dest}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label htmlFor="customStop" className="block text-xs font-semibold text-slate-700 mb-1">
                Other Destination / Stop (Optional)
              </label>
              <input
                id="customStop"
                type="text"
                placeholder="e.g., Gokarna, Alleppey, Rameswaram..."
                value={customStop}
                onChange={(e) => setCustomStop(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-[#1F2937] text-sm focus:border-[#32135B] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#32135B]">
              Duration, Style &amp; Vehicle
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="tripDays" className="block text-xs font-semibold text-slate-700 mb-1">
                  Planned Days
                </label>
                <select
                  id="tripDays"
                  value={tripDays}
                  onChange={(e) => setTripDays(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1F2937]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14].map((d) => (
                    <option key={d} value={d}>
                      {d} {d === 1 ? 'Day' : 'Days'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="tripStyle" className="block text-xs font-semibold text-slate-700 mb-1">
                  Trip Style
                </label>
                <select
                  id="tripStyle"
                  value={tripStyle}
                  onChange={(e) => setTripStyle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1F2937]"
                >
                  {[
                    'Family Holiday',
                    'Temple & Spiritual Tour',
                    'Honeymoon Getaway',
                    'Friends Road Trip',
                    'Trekking & Camping',
                    'Corporate Offsite',
                  ].map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="plannerVehicle"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Preferred Vehicle Category (Driver Included)
              </label>
              <select
                id="plannerVehicle"
                value={preferredVehicle}
                onChange={(e) => setPreferredVehicle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1F2937]"
              >
                {VEHICLE_CATEGORIES.map((v) => (
                  <option key={v.id} value={v.categoryName}>
                    {v.categoryName} ({v.passengerCapacityExclDriver})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-2xl bg-[#32135B] text-white p-5 space-y-2.5 shadow-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D6AF62]">
              <Compass className="w-4 h-4" />
              Your Custom Route Summary
            </div>
            <p className="text-sm font-semibold flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-[#D6AF62] shrink-0 mt-0.5" />
              <span>Mysuru &rarr; {destinationSummary}</span>
            </p>
            <p className="text-xs text-[#EFE8F8]">
              {tripDays} {tripDays === 1 ? 'Day' : 'Days'} &bull; {tripStyle} &bull;{' '}
              {preferredVehicle}
            </p>
            <p className="text-xs text-[#D6AF62] flex items-center gap-1.5 pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Professional driver included &bull; Final quote shared on enquiry
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <BookingEnquiryForm
            defaultServiceMode="vehicle_with_driver"
            defaultTravelType="Vehicle with Driver — Custom Trip Plan"
            defaultVehicleType={preferredVehicle}
            defaultDestination={destinationSummary}
            defaultPackageName="Custom Travel Package"
            defaultAdditionalRequirements={`Trip Style: ${tripStyle} | Planned Duration: ${tripDays} Day(s) | Route: Mysuru -> ${destinationSummary}`}
            leadSource="Custom Trip Planner Page"
            heading="Request Custom Itinerary Quote"
            subheading="Complete the 2-step form to save your custom trip plan and continue on WhatsApp."
            onSuccessSubmit={() =>
              trackEvent('trip_planner_submission', {
                trip_style: tripStyle,
                days: tripDays,
                vehicle_category: preferredVehicle,
              })
            }
          />
        </div>
      </section>
    </>
  );
}
