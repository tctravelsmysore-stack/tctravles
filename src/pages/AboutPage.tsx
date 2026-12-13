import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Users, Car, Compass, ArrowRight, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/siteConfig';
import { assetUrl } from '../utils/assets';
import { getLocalBusinessSchema } from '../data/seoMetadata';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function AboutPage() {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'About / General Enquiry',
      pickupLocation: 'Mysore',
    }),
  );

  return (
    <>
      <SeoHead path="/about" schema={getLocalBusinessSchema()} />

      <section className="bg-[#0F3D3E] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
            About TC Travels &bull; Mysore, Karnataka
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Your Trusted Travel &amp; Fleet Partner in Mysore
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
            At TC Travels, we believe every trip should feel calm, safe, and well-planned. Based in
            Mysore, Karnataka, we serve families, pilgrims, honeymooners, trekkers, and corporate
            travellers across South India.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">
            Your Journey, Our Responsibility
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Whether it is an early morning Kempegowda Airport transfer from Mysore, a weekend hill
            escape to Coorg or Ooty, a multi-state South India temple pilgrimage, or hiring a
            dependable driver for your personal car, TC Travels coordinates every detail transparently.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Instead of showing misleading placeholder pricing or automated guesses, every enquiry
            submitted on our website receives a dedicated Enquiry ID and is reviewed by our Mysore
            team so you get accurate vehicle availability and honest quotations directly on WhatsApp.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <Car className="w-5 h-5 text-[#0F3D3E] mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">Complete Fleet Range</h3>
              <p className="text-xs text-slate-600 mt-1">
                14 categories from Hatchbacks and Innova Crysta to 50-seater tourist buses.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <Users className="w-5 h-5 text-[#0F3D3E] mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">Own-Car Driver Service</h3>
              <p className="text-xs text-slate-600 mt-1">
                Experienced local &amp; outstation chauffeurs for customer-owned vehicles.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <ShieldCheck className="w-5 h-5 text-[#0F3D3E] mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">Transparent Process</h3>
              <p className="text-xs text-slate-600 mt-1">
                No hidden surprises—all route &amp; tariff terms confirmed before journey start.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <Compass className="w-5 h-5 text-[#0F3D3E] mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">South India Coverage</h3>
              <p className="text-xs text-slate-600 mt-1">
                Karnataka, Tamil Nadu, Kerala, and Andhra Pradesh pilgrimage &amp; leisure routes.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[16/10]">
            <img
              src={assetUrl('images/hero-mysore.webp')}
              alt="TC Travels luxury touring vehicle in Mysore near Mysore Palace"
              width={1408}
              height={792}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-display text-xl font-bold text-[#0F3D3E] mb-3">
              Regions We Serve from Mysore
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {SITE_CONFIG.serviceRegions.map((region) => (
                <span
                  key={region}
                  className="inline-flex items-center gap-1 text-xs font-medium bg-[#FAF8F5] border border-amber-900/10 text-slate-800 px-3 py-1.5 rounded-lg"
                >
                  <MapPin className="w-3 h-3 text-amber-600" aria-hidden="true" />
                  {region}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center gap-2 bg-[#0F3D3E] text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
              >
                Submit Enquiry <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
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

