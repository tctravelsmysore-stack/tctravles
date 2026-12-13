import { Users, Wind, Briefcase, Compass, ShieldCheck, MessageCircle } from 'lucide-react';
import { VehicleCategoryItem } from '../data/vehicles';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface VehicleCardProps {
  vehicle: VehicleCategoryItem;
  onSelectForEnquiry?: (vehicleName: string) => void;
}

export function VehicleCard({ vehicle, onSelectForEnquiry }: VehicleCardProps) {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Vehicle with Driver — Enquiry',
      vehicleRequired: vehicle.categoryName,
      driverRequired: 'Included (No Self-Drive)',
      pickupLocation: 'Mysuru',
    }),
  );

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider bg-[#32135B]/90 text-[#EFE8F8] px-2.5 py-1 rounded-full backdrop-blur-sm">
            {vehicle.sectionGroup}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="text-xs font-bold bg-white/95 text-[#32135B] px-3 py-1 rounded-lg shadow-sm border border-[#D6AF62]/50">
            {vehicle.confirmedFareBreakdown
              ? `From ${vehicle.confirmedFareBreakdown.ratePerKm}`
              : 'Request a Quote'}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
              {vehicle.availabilityStatus}
            </span>
            <span className="text-[11px] font-semibold bg-[#EFE8F8] text-[#32135B] px-2 py-0.5 rounded-md">
              Driver Included
            </span>
          </div>
          <h3 className="font-display text-xl font-bold text-[#1F2937] mt-1">
            {vehicle.categoryName}
          </h3>
          <p className="text-xs font-medium text-slate-500 mt-0.5">{vehicle.representativeModels}</p>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">{vehicle.description}</p>
        </div>

        <dl className="space-y-2 text-xs sm:text-sm text-slate-700 bg-[#FAF8F5] rounded-xl p-3.5 border border-[#EFE8F8] mb-3">
          <div className="flex items-start gap-2">
            <Users className="w-4 h-4 text-[#32135B] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Capacity:</strong> {vehicle.passengerCapacityExclDriver}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <Wind className="w-4 h-4 text-[#32135B] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Climate:</strong> {vehicle.acOption}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <Briefcase className="w-4 h-4 text-[#32135B] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Luggage:</strong> {vehicle.luggageCapacity}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <Compass className="w-4 h-4 text-[#32135B] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Ideal For:</strong> {vehicle.suitableTravelPurpose}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Policy:</strong> {vehicle.driverPolicy}
            </dd>
          </div>
        </dl>

        <p className="text-[11px] text-slate-500 mb-3">{vehicle.fleetArrangement}</p>

        {vehicle.confirmedFareBreakdown && (
          <div className="mb-3 rounded-xl border border-[#D6AF62]/40 bg-[#FAF8F5] p-3 text-xs space-y-1 text-slate-700">
            <p className="font-bold text-[#32135B]">Confirmed Fare Breakdown</p>
            <p>Per KM: {vehicle.confirmedFareBreakdown.ratePerKm}</p>
            <p>Min KM/Day: {vehicle.confirmedFareBreakdown.minKmPerDay}</p>
            <p>Driver Allowance: {vehicle.confirmedFareBreakdown.driverAllowance}</p>
            <p>Fuel: {vehicle.confirmedFareBreakdown.fuelInclusion}</p>
            <p>Tolls &amp; Parking: {vehicle.confirmedFareBreakdown.tollAndParking}</p>
            <p>Permit &amp; Taxes: {vehicle.confirmedFareBreakdown.interstatePermit} / {vehicle.confirmedFareBreakdown.taxes}</p>
            <p>Night / Waiting: {vehicle.confirmedFareBreakdown.nightCharges} / {vehicle.confirmedFareBreakdown.waitingCharges}</p>
          </div>
        )}

        <div className="mt-auto pt-1 flex flex-col sm:flex-row gap-2.5">
          {onSelectForEnquiry && (
            <button
              type="button"
              onClick={() => {
                trackEvent('vehicle_enquiry', { vehicle_category: vehicle.categoryName, action: 'select_form' });
                onSelectForEnquiry(vehicle.categoryName);
              }}
              className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#32135B] hover:bg-[#240D43] text-white font-semibold text-sm py-2.5 px-4 transition-colors cursor-pointer min-h-[44px]"
            >
              Enquire Now
            </button>
          )}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent('vehicle_enquiry', { vehicle_category: vehicle.categoryName, action: 'whatsapp' });
              trackEvent('whatsapp_click', { context: 'vehicle_card', vehicle_category: vehicle.categoryName });
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm py-2.5 px-4 transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp Quote
          </a>
        </div>
      </div>
    </article>
  );
}
