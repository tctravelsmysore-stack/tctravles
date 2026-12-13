import { Clock, Users, Check, MessageCircle } from 'lucide-react';
import { TourPackageItem } from '../data/packages';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface PackageCardProps {
  pkg: TourPackageItem;
  onSelectForEnquiry?: (pkg: TourPackageItem) => void;
}

export function PackageCard({ pkg, onSelectForEnquiry }: PackageCardProps) {
  const displayPrice = pkg.confirmedStartingPrice || pkg.mockStartingPrice;
  const isMock = !pkg.confirmedStartingPrice;

  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Tour Package',
      destination: pkg.destination,
      packageName: pkg.title,
      pickupLocation: 'Mysore',
      additionalRequirements: `Indicative Package Tariff shown: ${displayPrice} (${pkg.priceBasis})`,
    }),
  );

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider bg-[#0F3D3E]/90 text-amber-200 px-2.5 py-1 rounded-full backdrop-blur-sm">
          {pkg.category}
        </span>
        <div className="absolute bottom-3 right-3 bg-white/95 text-[#0F3D3E] px-3 py-1 rounded-lg shadow-sm border border-amber-200 text-xs font-bold">
          From {displayPrice}
          {isMock ? '*' : ''}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <p className="text-xs font-semibold text-amber-700">{pkg.destination}</p>
          <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">{pkg.title}</h3>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{pkg.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 bg-[#FAF8F5] rounded-xl p-3 border border-amber-900/10 mb-3">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" aria-hidden="true" />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" aria-hidden="true" />
            <span>{pkg.idealGroupSize}</span>
          </div>
        </div>

        <ul className="space-y-1.5 mb-4 text-xs sm:text-sm text-slate-700">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-3 border-t border-slate-100">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <span className="text-xs text-slate-500 font-medium">
              {isMock ? 'Indicative Package Rate*' : 'Starting Package Tariff'}
            </span>
            <span className="font-bold text-base text-[#0F3D3E]">
              {displayPrice}
              <span className="text-[11px] font-normal text-slate-500 ml-1">{pkg.priceBasis}</span>
            </span>
          </div>
          {isMock && (
            <p className="text-[11px] text-slate-500 mb-3">
              *Mock estimate for reference — exact quote confirmed on WhatsApp.
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            {onSelectForEnquiry && (
              <button
                type="button"
                onClick={() => onSelectForEnquiry(pkg)}
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#0F3D3E] hover:bg-[#092829] text-white font-semibold text-sm py-2.5 px-3.5 transition-colors cursor-pointer"
              >
                Plan &amp; Enquire
              </button>
            )}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm py-2.5 px-3.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
