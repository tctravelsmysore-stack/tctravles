import { Briefcase, MessageCircle, Route, UserCheck, Users } from 'lucide-react';
import { VehicleCategoryItem } from '../data/vehicles';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { KM_PER_DAY } from '../data/tripDetails';
import { VehicleImage } from './VehicleImage';

interface VehicleCardProps {
  vehicle: VehicleCategoryItem;
  onSelectForEnquiry: (vehicleName: string) => void;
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
    <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-hidden">
        <VehicleImage vehicle={vehicle} />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-xl font-bold text-[#1F2937]">{vehicle.categoryName}</h3>
        <p className="flex items-center gap-2 font-semibold text-[#6D28D9] mt-1">
          <Users className="w-4 h-4" aria-hidden="true" />
          {vehicle.seats}, with driver
        </p>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">{vehicle.description}</p>
        <p className="mt-3 text-[#1F2937]">
          <span className="text-sm text-slate-600">From </span>
          <strong className="text-2xl text-[#32135B]">₹{vehicle.ratePerKm}</strong>
          <span className="font-semibold"> per km</span>
        </p>
        <ul className="text-sm text-slate-700 mt-2 mb-4 space-y-2">
          <li className="flex items-start gap-2">
            <UserCheck className="w-4 h-4 mt-0.5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
            <span>Driver allowance <strong className="text-[#1F2937]">₹{vehicle.driverPerDay} per day</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <Route className="w-4 h-4 mt-0.5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
            <span><strong className="text-[#1F2937]">Minimum {KM_PER_DAY} km per day</strong> on outstation trips</span>
          </li>
          <li className="flex items-start gap-2">
            <Briefcase className="w-4 h-4 mt-0.5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
            {vehicle.luggage}
          </li>
        </ul>
        <p className="text-sm text-slate-600 mb-2">Good for: {vehicle.suitableFor}</p>
        <p className="text-xs text-slate-500 mb-4">Toll, parking and state permits are extra.</p>

        <div className="mt-auto flex gap-2.5">
          <button
            type="button"
            onClick={() => {
              trackEvent('vehicle_enquiry', { vehicle_category: vehicle.categoryName, action: 'select_form' });
              onSelectForEnquiry(vehicle.categoryName);
            }}
            className="flex-1 rounded-xl bg-[#32135B] hover:bg-[#4C1D95] text-white font-semibold text-sm px-3 transition-colors cursor-pointer min-h-[44px]"
          >
            Get a quote
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent('vehicle_enquiry', { vehicle_category: vehicle.categoryName, action: 'whatsapp' });
              trackEvent('whatsapp_click', { context: 'vehicle_card', vehicle_category: vehicle.categoryName });
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm px-3 transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
