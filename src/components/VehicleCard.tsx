import { Users, Wind, Compass, UserCheck, MessageCircle } from 'lucide-react';
import { VehicleCategoryItem } from '../data/vehicles';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface VehicleCardProps {
  vehicle: VehicleCategoryItem;
  onSelectForEnquiry?: (vehicleName: string) => void;
}

export function VehicleCard({ vehicle, onSelectForEnquiry }: VehicleCardProps) {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Vehicle Rental Enquiry',
      vehicleRequired: vehicle.categoryName,
      pickupLocation: 'Mysore',
    }),
  );

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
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
          <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0F3D3E]/90 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
            {vehicle.groupTag}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="text-xs font-bold bg-white/95 text-[#0F3D3E] px-3 py-1.5 rounded-lg shadow-sm border border-amber-200">
            {vehicle.confirmedStartingPrice
              ? `From ${vehicle.confirmedStartingPrice}`
              : `₹${vehicle.ratePerKm}/km${vehicle.isMockPricing ? '*' : ''}`}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Category {String(vehicle.categoryNumber).padStart(2, '0')}
            </p>
            <span className="text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-md">
              Min {vehicle.minKmPerDay} km/day
            </span>
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
            {vehicle.vehicleName}
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{vehicle.description}</p>
        </div>

        {/* Highlighted Tariff Strip */}
        <div className="grid grid-cols-3 gap-2 bg-[#0F3D3E]/5 border border-[#0F3D3E]/15 rounded-xl p-2.5 text-center mb-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Rate / KM
            </span>
            <span className="font-bold text-sm text-[#0F3D3E]">
              ₹{vehicle.ratePerKm}/km{vehicle.isMockPricing ? '*' : ''}
            </span>
          </div>
          <div className="border-x border-[#0F3D3E]/15">
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Min KM / Day
            </span>
            <span className="font-bold text-sm text-[#0F3D3E]">{vehicle.minKmPerDay} km</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Driver Bata
            </span>
            <span className="font-bold text-sm text-[#0F3D3E]">
              ₹{vehicle.driverAllowancePerDay}/day
            </span>
          </div>
        </div>

        <dl className="space-y-1.5 text-xs sm:text-sm text-slate-700 bg-[#FAF8F5] rounded-xl p-3.5 border border-amber-900/10 mb-3">
          <div className="flex items-start gap-2">
            <Users className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Seats:</strong> {vehicle.seatingCapacity}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <Wind className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>AC:</strong> {vehicle.acOption} &bull; <strong>Luggage:</strong>{' '}
              {vehicle.luggageCapacity}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <Compass className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Ideal For:</strong> {vehicle.suitableTravelType}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <UserCheck className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" aria-hidden="true" />
            <dd>
              <strong>Driver:</strong> {vehicle.driverAvailability}
            </dd>
          </div>
          {vehicle.registrationDetails && (
            <div className="pt-1 text-xs text-slate-500">
              <strong>Fleet Note:</strong> {vehicle.registrationDetails}
            </div>
          )}
        </dl>

        {vehicle.isMockPricing && (
          <p className="text-[11px] text-slate-500 mb-3">
            *Affordable indicative rate (excl. toll &amp; parking). Final quote on WhatsApp.
          </p>
        )}

        <div className="mt-auto pt-1 flex flex-col sm:flex-row gap-2.5">
          {onSelectForEnquiry && (
            <button
              type="button"
              onClick={() => onSelectForEnquiry(vehicle.categoryName)}
              className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#0F3D3E] hover:bg-[#092829] text-white font-semibold text-sm py-2.5 px-4 transition-colors cursor-pointer"
            >
              Book / Enquire
            </button>
          )}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm py-2.5 px-4 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
