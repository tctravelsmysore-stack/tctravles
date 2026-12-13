import { Phone, MessageCircle, MapPin, Navigation } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { SITE_CONFIG } from '../config/siteConfig';
import { getLocalBusinessSchema } from '../data/seoMetadata';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Contact Page Enquiry',
      pickupLocation: 'Mysore',
    }),
  );

  return (
    <>
      <SeoHead path="/contact" schema={getLocalBusinessSchema()} />

      <section className="bg-[#0F3D3E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
            Mysore Booking &amp; Support Desk
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Contact TC Travels
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Reach us for car rentals, Tempo Travellers, tourist buses, driver hire, airport cabs,
            and customized South India holiday packages from Mysore.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details & Map Readiness */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#0F3D3E]">Direct Contact</h2>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#0F3D3E] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Base Location
                </p>
                <p className="font-semibold text-slate-900">
                  {SITE_CONFIG.streetAddress
                    ? `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.location}`
                    : SITE_CONFIG.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#0F3D3E] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone Number
                </p>
                <a
                  href={SITE_CONFIG.telHref}
                  className="font-bold text-lg text-[#0F3D3E] hover:underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  WhatsApp Booking Desk
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:underline mt-0.5"
                >
                  Chat with {SITE_CONFIG.phoneDisplay} on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Service Areas & Google Maps Placeholder (Admin-Configurable) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-[#0F3D3E] mb-3 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-amber-600" />
              Mysore &amp; Outstation Coverage
            </h2>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Doorstep pickups across Mysore city, Mysore Railway Station, Mysore Airport (MYQ),
              and outstation trips to Bengaluru, Coorg, Ooty, Wayanad, Chikmagalur, Munnar, and
              Tirupati.
            </p>

            {SITE_CONFIG.googleMapsEmbedUrl ? (
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/10]">
                <iframe
                  title="TC Travels Mysore Location Map"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="rounded-xl bg-[#FAF8F5] border border-dashed border-slate-300 p-4 text-xs text-slate-600">
                <p className="font-semibold text-slate-800 mb-1">
                  Google Maps &amp; Google Business Profile Ready
                </p>
                <p>
                  Once your verified office street address and Google Maps embed URL are added to{' '}
                  <code>src/config/siteConfig.ts</code>, the interactive map will appear here
                  automatically.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Full Booking Enquiry Form */}
        <div className="lg:col-span-7">
          <BookingEnquiryForm leadSource="Contact Page Booking Form" />
        </div>
      </section>
    </>
  );
}

