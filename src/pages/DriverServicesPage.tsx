import { ShieldCheck, MapPin, Calendar, Clock, CheckCircle2, MessageCircle, Briefcase } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const DRIVER_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Driver for Customer-Owned Cars',
    desc: 'Own a hatchback, sedan, SUV, or luxury car? Sit back while our verified driver takes the wheel.',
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

      <section className="bg-[#32135B] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#D6AF62] mb-2">
              Acting Driver Service in Mysuru &bull; Local &amp; Outstation
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
              Have Your Own Vehicle? Let Our Driver Take You There!
            </h1>
            <p className="text-[#EFE8F8] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              Need an experienced driver for your own car? TC Travels provides trustworthy local and
              outstation drivers in Mysuru for one-day duties, multi-day family tours, hill drives,
              and corporate cars. (Note: This service is strictly for customer-owned vehicles; TC
              Travels never rents self-drive cars.)
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center bg-[#D6AF62] hover:bg-[#c99e4c] text-[#1F2937] font-bold px-6 py-3 rounded-xl transition-colors text-sm sm:text-base"
              >
                Hire a Driver Now
              </a>
              <a
                href={waDriverUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'driver_services_hero' })}
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[16/10]">
              <img
                src={assetUrl('images/driver-service.webp')}
                alt="Professional driver service in Mysuru for customer-owned vehicles"
                width={1200}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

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
              subheading="Share your route and car details—your enquiry saves to our desk before opening WhatsApp."
            />
          </div>
        </div>
      </section>
    </>
  );
}
