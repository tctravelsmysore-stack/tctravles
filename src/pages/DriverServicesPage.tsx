import { ShieldCheck, MapPin, Calendar, Clock, CheckCircle2, MessageCircle, Briefcase } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const DRIVER_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Driver for Customer-Owned Cars',
    desc: 'Own any car, manual or automatic? Sit back while our driver takes the wheel.',
  },
  {
    icon: MapPin,
    title: 'Local Mysuru Driver Service',
    desc: 'City errands, senior-citizen medical visits, family functions, and full-day Mysuru duties.',
  },
  {
    icon: Calendar,
    title: 'One-Day & Multi-Day Bookings',
    desc: 'Book an acting driver for a single day or multi-day family tours across South India.',
  },
  {
    icon: Clock,
    title: 'Hill-Route & Highway Travel',
    desc: 'Experienced drivers comfortable on Bengaluru expressways as well as Coorg, Ooty, and Wayanad ghats.',
  },
  {
    icon: Briefcase,
    title: 'Corporate Driver Requirements',
    desc: 'Punctual, well-groomed chauffeurs for executive cars and visiting leadership teams.',
  },
];

export function DriverServicesPage() {
  const waDriverUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Driver Only (Customer Own Vehicle)',
      vehicleRequired: 'Customer Own Vehicle (Driver Only)',
      driverRequired: 'Yes (Driver for Customer Own Vehicle)',
      pickupLocation: 'Mysuru',
    }),
  );

  return (
    <>
      <SeoHead path="/driver-services" />

      <PageHero
        eyebrow="Local and outstation drivers in Mysore"
        title="Hire a Driver for Your Own Car"
        image={{ src: assetUrl('images/driver-service.webp'), alt: 'Driver standing beside a car outside a home in Mysore' }}
      >
        <p>
          Have a car but do not want to drive? Book an experienced driver for a day in the city, a family
          trip, hill roads or office travel.
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <a
            href="#enquiry-form"
            className="inline-flex items-center justify-center min-h-[48px] rounded-xl bg-[#32135B] hover:bg-[#4C1D95] px-6 py-3 font-bold text-white transition-colors"
          >
            Hire a driver
          </a>
          <a
            href={waDriverUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { context: 'driver_services_hero' })}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] px-6 py-3 font-bold text-white transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {DRIVER_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE8F8] text-[#32135B] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#1F2937] mb-2">{feat.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#32135B]">
              Helpful Details to Share
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {[
                'Your car model and transmission (Manual or Automatic)',
                'Local Mysuru duty or outstation destination',
                'Reporting pickup address and preferred time',
                'Duration: One-day booking or multi-day schedule',
                'Hill-station or corporate duty requirements',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-600 bg-[#FAF8F5] border border-[#EFE8F8] rounded-xl p-3">
              <strong>Vehicle Readiness:</strong> Customer-owned vehicles must have valid
              registration, insurance, PUC, and be in safe roadworthy condition.
            </p>
          </div>

          <div className="lg:col-span-7">
            <BookingEnquiryForm
              defaultServiceMode="driver_for_own_car"
              defaultTravelType="Driver Only (Customer Own Vehicle)"
              leadSource="Driver Services Page"
              heading="Book a Driver for Your Own Car"
            />
          </div>
        </div>
      </section>
    </>
  );
}
