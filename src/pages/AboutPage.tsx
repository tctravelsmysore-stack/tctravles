import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Users, Car, Compass, ArrowRight, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/siteConfig';
import { getLocalBusinessSchema } from '../data/seoMetadata';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function AboutPage() {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'About / General Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <>
      <SeoHead path="/about" schema={getLocalBusinessSchema()} />

      <section className="bg-[#32135B] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D6AF62] mb-2">
            About TC Travels &bull; Mysuru, Karnataka
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            {SITE_CONFIG.brandTagline}
          </h1>
          <p className="text-[#EFE8F8] text-base sm:text-lg leading-relaxed max-w-2xl">
            {SITE_CONFIG.supportingTagline} Based in Mysuru, Karnataka, TC Travels provides
            chauffeur-driven vehicle rentals, experienced drivers for customer-owned cars, and
            customized South India tour packages.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-block bg-white rounded-2xl p-3 border border-[#EFE8F8] shadow-xs">
            <img
              src={assetUrl('images/tc-travels-logo.webp')}
              alt="TC Travels Official Logo - Explore. Experience. Create Memories."
              width={799}
              height={522}
              className="h-16 w-auto object-contain"
            />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
            Chauffeur-Driven Travel Only &mdash; No Self-Drive Rentals
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Whether you need a Kempegowda Airport transfer from Mysuru, a hill-station getaway to
            Coorg or Ooty, a South India temple tour, or a trustworthy driver for your own personal
            car, every TC Travels journey is supported by experienced local and outstation
            chauffeurs.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Depending on availability and group size, we coordinate vehicles from our own fleet and
            verified partner operators. We never show placeholder pricing—every enquiry receives an
            accurate, confirmed quotation before your trip begins.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <Car className="w-5 h-5 text-[#32135B] mb-2" />
              <h3 className="font-bold text-[#1F2937] text-sm">Chauffeur-Driven Fleet</h3>
              <p className="text-xs text-slate-600 mt-1">
                Hatchbacks, Sedans, SUVs, Innova Crystas, Tempo Travellers, and 30/40/50-seater
                buses with drivers.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <Users className="w-5 h-5 text-[#32135B] mb-2" />
              <h3 className="font-bold text-[#1F2937] text-sm">Own-Car Driver Service</h3>
              <p className="text-xs text-slate-600 mt-1">
                Experienced local &amp; outstation acting drivers for customer-owned vehicles.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <ShieldCheck className="w-5 h-5 text-[#32135B] mb-2" />
              <h3 className="font-bold text-[#1F2937] text-sm">Honest Quotations</h3>
              <p className="text-xs text-slate-600 mt-1">
                Availability, vehicle class, and applicable trip charges confirmed transparently on
                WhatsApp.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <Compass className="w-5 h-5 text-[#32135B] mb-2" />
              <h3 className="font-bold text-[#1F2937] text-sm">South India Coverage</h3>
              <p className="text-xs text-slate-600 mt-1">
                Karnataka, Tamil Nadu, Kerala, and Andhra Pradesh spiritual &amp; holiday routes.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[16/10]">
            <img
              src={assetUrl('images/hero-mysore.webp')}
              alt="TC Travels chauffeur-driven touring vehicle near Mysuru heritage avenue"
              width={1408}
              height={792}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-display text-xl font-bold text-[#32135B] mb-3">
              Regions We Serve from Mysuru
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {SITE_CONFIG.serviceRegions.map((region) => (
                <span
                  key={region}
                  className="inline-flex items-center gap-1 text-xs font-medium bg-[#FAF8F5] border border-[#EFE8F8] text-[#1F2937] px-3 py-1.5 rounded-lg"
                >
                  <MapPin className="w-3 h-3 text-[#6D28D9]" aria-hidden="true" />
                  {region}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center gap-2 bg-[#32135B] hover:bg-[#240D43] text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
              >
                Get a Travel Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'about_page' })}
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
