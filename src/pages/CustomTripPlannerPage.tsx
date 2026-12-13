import { useState, useMemo } from 'react';
import { Check, MapPin, Compass, Calculator, IndianRupee } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { VEHICLE_CATEGORIES } from '../data/vehicles';

interface DestinationEstimate {
  name: string;
  approxRoundTripKm: number;
}

const DESTINATION_OPTIONS: DestinationEstimate[] = [
  { name: 'Mysore Local Sightseeing', approxRoundTripKm: 80 },
  { name: 'Coorg (Madikeri)', approxRoundTripKm: 260 },
  { name: 'Ooty & Coonoor', approxRoundTripKm: 280 },
  { name: 'Wayanad', approxRoundTripKm: 270 },
  { name: 'Chikmagalur', approxRoundTripKm: 380 },
  { name: 'Munnar', approxRoundTripKm: 720 },
  { name: 'Kodaikanal', approxRoundTripKm: 740 },
  { name: 'Bandipur / Kabini', approxRoundTripKm: 160 },
  { name: 'Tirupati', approxRoundTripKm: 780 },
  { name: 'Dharmasthala & Kukke Subramanya', approxRoundTripKm: 420 },
  { name: 'Kudremukh Trek Base', approxRoundTripKm: 460 },
  { name: 'Bengaluru / Airport', approxRoundTripKm: 320 },
];

export function CustomTripPlannerPage() {
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(['Coorg (Madikeri)']);
  const [customStop, setCustomStop] = useState('');
  const [tripDays, setTripDays] = useState<number>(2);
  const [preferredVehicle, setPreferredVehicle] = useState('Innova and Innova Crysta');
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

  const selectedVehicleObj = useMemo(
    () => VEHICLE_CATEGORIES.find((v) => v.categoryName === preferredVehicle) || VEHICLE_CATEGORIES[4],
    [preferredVehicle],
  );

  // Estimate circuit distance based on selected presets + minimum km/day rule
  const estimate = useMemo(() => {
    const selectedKmList = selectedDestinations.map((name) => {
      const found = DESTINATION_OPTIONS.find((d) => d.name === name);
      return found ? found.approxRoundTripKm : 250;
    });
    const baseRouteKm =
      selectedKmList.length === 0
        ? 300
        : selectedKmList.length === 1
          ? selectedKmList[0]
          : Math.round(
              Math.max(...selectedKmList) +
                selectedKmList
                  .slice()
                  .sort((a, b) => b - a)
                  .slice(1)
                  .reduce((sum, km) => sum + km * 0.45, 0),
            );

    const extraCustomKm = customStop.trim() ? 180 : 0;
    const estimatedRouteKm = baseRouteKm + extraCustomKm;
    const minGuaranteedKm = tripDays * selectedVehicleObj.minKmPerDay;
    const billableKm = Math.max(estimatedRouteKm, minGuaranteedKm);

    const vehicleFare = billableKm * selectedVehicleObj.ratePerKm;
    const driverAllowance = tripDays * selectedVehicleObj.driverAllowancePerDay;
    const estimatedTotal = vehicleFare + driverAllowance;

    return {
      estimatedRouteKm,
      minGuaranteedKm,
      billableKm,
      vehicleFare,
      driverAllowance,
      estimatedTotal,
    };
  }, [selectedDestinations, customStop, tripDays, selectedVehicleObj]);

  const formatInr = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <>
      <SeoHead path="/custom-trip-planner" />

      <section className="bg-[#0F3D3E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
            Custom Travel Packages from Mysore
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Custom Trip Planner &amp; Fare Estimator
          </h1>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Build your own travel itinerary by selecting destinations, trip duration, and vehicle.
            See an instant indicative trip estimate using our per-km and minimum km/day rates before
            submitting your enquiry.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step-by-step Interactive Itinerary Builder */}
        <div className="lg:col-span-5 space-y-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Step 1 of 3
            </span>
            <h2 className="font-display text-xl font-bold text-[#0F3D3E] mt-1">
              Pick Your Destinations
            </h2>
            <p className="text-xs text-slate-500 mt-1">Select one or more stops for your circuit.</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {DESTINATION_OPTIONS.map((dest) => {
                const selected = selectedDestinations.includes(dest.name);
                return (
                  <button
                    key={dest.name}
                    type="button"
                    onClick={() => toggleDestination(dest.name)}
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-2 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0F3D3E] text-white border-[#0F3D3E]'
                        : 'bg-[#FAF8F5] text-slate-800 border-slate-200 hover:border-amber-400'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5 text-amber-300" />}
                    {dest.name}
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
                placeholder="e.g., Gokarna, Alleppey, Rameshwaram..."
                value={customStop}
                onChange={(e) => setCustomStop(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-slate-900 text-sm focus:border-[#0F3D3E] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Step 2 of 3
            </span>
            <h2 className="font-display text-xl font-bold text-[#0F3D3E] mt-1 mb-3">
              Duration, Trip Style &amp; Vehicle
            </h2>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="tripDays" className="block text-xs font-semibold text-slate-700 mb-1">
                    Trip Duration (Days)
                  </label>
                  <select
                    id="tripDays"
                    value={tripDays}
                    onChange={(e) => setTripDays(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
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
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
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
                  Preferred Vehicle Category (Rate &amp; Min KM)
                </label>
                <select
                  id="plannerVehicle"
                  value={preferredVehicle}
                  onChange={(e) => setPreferredVehicle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                >
                  {VEHICLE_CATEGORIES.map((v) => (
                    <option key={v.id} value={v.categoryName}>
                      {v.categoryName} — ₹{v.ratePerKm}/km (Min {v.minKmPerDay} km/day)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Route + Mock Price Breakdown Card */}
          <div className="rounded-2xl bg-[#0F3D3E] text-white p-5 space-y-3 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Calculator className="w-4 h-4" />
                Indicative Trip Estimate*
              </div>
              <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded-full text-amber-200">
                Mock Tariff
              </span>
            </div>

            <p className="text-xs text-slate-200 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Mysore &rarr; {destinationSummary}</span>
            </p>

            <div className="border-t border-white/15 pt-3 space-y-1.5 text-xs text-slate-200">
              <div className="flex justify-between">
                <span>Estimated Route Distance:</span>
                <span className="font-semibold text-white">~{estimate.estimatedRouteKm} km</span>
              </div>
              <div className="flex justify-between">
                <span>
                  Minimum KM ({tripDays}d &times; {selectedVehicleObj.minKmPerDay} km):
                </span>
                <span className="font-semibold text-white">{estimate.minGuaranteedKm} km</span>
              </div>
              <div className="flex justify-between">
                <span>
                  Vehicle Charge ({estimate.billableKm} km &times; ₹{selectedVehicleObj.ratePerKm}
                  /km):
                </span>
                <span className="font-semibold text-white">{formatInr(estimate.vehicleFare)}</span>
              </div>
              <div className="flex justify-between">
                <span>
                  Driver Bata ({tripDays}d &times; ₹{selectedVehicleObj.driverAllowancePerDay}/day):
                </span>
                <span className="font-semibold text-white">
                  {formatInr(estimate.driverAllowance)}
                </span>
              </div>
            </div>

            <div className="border-t border-white/20 pt-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-amber-200 flex items-center gap-1">
                <IndianRupee className="w-4 h-4" />
                Estimated Trip Amount:
              </span>
              <span className="font-display text-2xl font-bold text-amber-300">
                {formatInr(estimate.estimatedTotal)}*
              </span>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              *Mock estimate for planning (excludes tolls, parking, interstate taxes &amp; hotel
              stays). Final confirmed tariff will be shared on WhatsApp.
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF8F5] border border-amber-900/15 p-3.5 text-xs text-slate-600 flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Style: <strong>{tripStyle}</strong> &bull; {tripDays}{' '}
              {tripDays === 1 ? 'Day' : 'Days'} &bull; {preferredVehicle}
            </span>
          </div>
        </div>

        {/* Step 3: Live Synced Enquiry Form */}
        <div className="lg:col-span-7">
          <BookingEnquiryForm
            defaultTravelType="Custom Trip Plan"
            defaultVehicleType={preferredVehicle}
            defaultDestination={destinationSummary}
            defaultPackageName="Custom Travel Package"
            defaultAdditionalRequirements={`Trip Style: ${tripStyle} | Duration: ${tripDays} Day(s) | Route: Mysore -> ${destinationSummary} | Indicative Estimate: ${formatInr(estimate.estimatedTotal)} (Rate ₹${selectedVehicleObj.ratePerKm}/km, Min ${selectedVehicleObj.minKmPerDay} km/day)`}
            leadSource="Custom Trip Planner Page"
            heading="Step 3: Save & Send Your Custom Itinerary"
            subheading="Complete your dates and passenger count to save your itinerary & estimate and open WhatsApp."
          />
        </div>
      </section>
    </>
  );
}
