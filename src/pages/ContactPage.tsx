import { Phone, MessageCircle, MapPin, Navigation, Clock, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { SITE_CONFIG } from '../config/siteConfig';
import { getLocalBusinessSchema } from '../data/seoMetadata';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function ContactPage() {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Contact Page Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <>
      <SeoHead path="/contact" schema={getLocalBusinessSchema()} />

      <section className="bg-[#32135B] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D6AF62] mb-2">
            Mysuru Booking &amp; Support Desk
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Contact TC Travels
          </h1>
          <p className="text-[#EFE8F8] max-w-2xl text-sm sm:text-base leading-relaxed">
            Reach us for chauffeur-driven cars, Tempo Travellers, buses, acting drivers for your
            own car, airport cabs, and customized tour packages from Mysuru.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#32135B]">Direct Contact</h2>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EFE8F8] text-[#32135B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {SITE_CONFIG.streetAddress ? 'Office Address' : 'Service Area Hub'}
                </p>
                <p className="font-semibold text-[#1F2937]">
                  {SITE_CONFIG.streetAddress
                    ? `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.location}`
                    : `${SITE_CONFIG.location} (Service-area dispatch across Mysuru & South India)`}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EFE8F8] text-[#32135B] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone Number
                </p>
                <a
                  href={SITE_CONFIG.telHref}
                  onClick={() => trackEvent('phone_call_click', { location: 'contact_page' })}
                  className="font-bold text-lg text-[#32135B] hover:underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#16A34A] flex items-center justify-center shrink-0">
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
                  onClick={() => trackEvent('whatsapp_click', { context: 'contact_page' })}
                  className="inline-flex items-center gap-1.5 font-bold text-[#16A34A] hover:underline mt-0.5"
                >
                  Chat with {SITE_CONFIG.phoneDisplay} on WhatsApp
                </a>
              </div>
            </div>

            {SITE_CONFIG.businessHours && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFE8F8] text-[#32135B] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Business Hours
                  </p>
                  <p className="font-semibold text-[#1F2937]">{SITE_CONFIG.businessHours}</p>
                </div>
              </div>
            )}

            {SITE_CONFIG.googleBusinessProfileUrl && (
              <a
                href={SITE_CONFIG.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:underline"
              >
                View Verified Google Business Profile <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-[#32135B] mb-3 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#6D28D9]" />
              Service Areas
            </h2>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Doorstep pickups across Mysuru city, Mysuru Railway Station, Mysuru Airport (MYQ),
              and outstation travel to Bengaluru, BLR Airport, Coorg, Ooty, Wayanad, Chikmagalur,
              Munnar, and Tirupati.
            </p>

            {SITE_CONFIG.googleMapsEmbedUrl ? (
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/10]">
                <iframe
                  title="TC Travels Mysuru Location Map"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="rounded-xl bg-[#FAF8F5] border border-dashed border-[#6D28D9]/30 p-4 text-xs text-slate-600">
                <p className="font-semibold text-[#32135B] mb-1">
                  Service-Area Business in Mysuru, Karnataka
                </p>
                <p>
                  Doorstep pickup is provided across Mysuru. If a customer-facing office address
                  and verified Google Maps embed are added in <code>src/config/siteConfig.ts</code>,
                  the interactive map will display here automatically.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <BookingEnquiryForm leadSource="Contact Page Two-Step Form" />
        </div>
      </section>
    </>
  );
}
