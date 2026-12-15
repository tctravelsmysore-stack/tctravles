import { photo } from '../utils/assets';
import { Clock, Users, MapPin, Car, Check, MessageCircle } from 'lucide-react';
import { TourPackageItem } from '../data/packages';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface PackageCardProps {
  pkg: TourPackageItem;
  onSelectForEnquiry?: (pkg: TourPackageItem) => void;
}

export function PackageCard({ pkg, onSelectForEnquiry }: PackageCardProps) {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Vehicle with Driver — Tour Package',
      destination: pkg.destination,
      packageName: pkg.title,
      pickupLocation: pkg.pickupLocation,
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          {...photo(pkg.image, '(min-width: 1024px) 33vw, 100vw')}
          alt={pkg.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider bg-[#32135B]/90 text-[#EFE8F8] px-2.5 py-1 rounded-full backdrop-blur-sm">
          {pkg.category}
        </span>
        <div className="absolute bottom-3 right-3 bg-white/95 text-[#32135B] px-3 py-1 rounded-lg shadow-sm border border-[#D6AF62]/50 text-xs font-bold">
          {pkg.confirmedStartingPrice ? `From ${pkg.confirmedStartingPrice}` : 'Request a Quote'}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <p className="text-xs font-semibold text-[#6D28D9]">{pkg.destination}</p>
          <h3 className="font-display text-xl font-bold text-[#1F2937] mt-0.5">{pkg.title}</h3>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{pkg.description}</p>
        </div>

        <div className="space-y-1.5 text-xs text-slate-700 bg-[#FAF8F5] rounded-xl p-3 border border-[#EFE8F8] mb-3">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#32135B] shrink-0" aria-hidden="true" />
            <span>
              <strong>Duration:</strong> {pkg.duration}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#32135B] shrink-0" aria-hidden="true" />
            <span>
              <strong>Group Size:</strong> {pkg.idealGroupSize}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#32135B] shrink-0" aria-hidden="true" />
            <span>
              <strong>Pickup:</strong> {pkg.pickupLocation}
            </span>
          </div>
          <div className="flex items-start gap-1.5">
            <Car className="w-3.5 h-3.5 text-[#32135B] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Vehicles (with Driver):</strong> {pkg.availableVehicles}
            </span>
          </div>
        </div>

        <ul className="space-y-1.5 mb-4 text-xs sm:text-sm text-slate-700">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs mb-3">
            <span className="text-slate-500 font-medium">Quotation &amp; Itinerary</span>
            <span className="font-bold text-[#32135B]">
              {pkg.confirmedStartingPrice
                ? `Starts at ${pkg.confirmedStartingPrice}`
                : 'Check Availability / Quote'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            {onSelectForEnquiry && (
              <button
                type="button"
                onClick={() => {
                  trackEvent('package_enquiry', { package_name: pkg.title, action: 'select_form' });
                  onSelectForEnquiry(pkg);
                }}
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#32135B] hover:bg-[#240D43] text-white font-semibold text-sm py-2.5 px-3.5 transition-colors cursor-pointer min-h-[44px]"
              >
                Enquire Now
              </button>
            )}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('package_enquiry', { package_name: pkg.title, action: 'whatsapp' });
                trackEvent('whatsapp_click', { context: 'package_card', package_name: pkg.title });
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm py-2.5 px-3.5 transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Quote
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
