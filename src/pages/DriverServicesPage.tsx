import { ShieldCheck, MapPin, Calendar, Clock, CheckCircle2, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const DRIVER_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Driver for Customer-Owned Cars',
    desc: 'Own a hatchback, sedan, SUV, or luxury car? Sit back and travel stress-free with a dependable chauffeur behind the wheel.',
  },
  {
    icon: MapPin,
    title: 'Local Mysore Drivers',
    desc: 'Ideal for senior citizen hospital visits, shopping errands, local sightseeing, wedding duties, or full-day city meetings.',
  },
  {
    icon: Calendar,
    title: 'Outstation & Hill-Route Drivers',
    desc: 'Experienced drivers familiar with Bengaluru highways, Coorg, Ooty, Wayanad ghats, and interstate South India routes.',
  },
  {
    icon: Clock,
    title: 'One-Day & Multi-Day Services',
    desc: 'Flexible engagements—book a driver for a few hours, a single day, weekend trips, or week-long family tours.',
  },
];

export function DriverServicesPage() {
  const waDriverUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Driver Service (Own Vehicle)',
      vehicleRequired: 'Customer Own Vehicle (Driver Only)',
      driverRequired: 'Yes',
      pickupLocation: 'Mysore',
    }),
  );

  return (
    <>
      <SeoHead path="/driver-services" />

      <section className="bg-[#0F3D3E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
              Driver Service in Mysore &bull; Local &amp; Outstation
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
              Have Your Own Vehicle? Let Our Driver Take You There!
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              TC Travels provides experienced, courteous professional drivers in Mysore for
              customers who prefer travelling in their own car—whether for local city errands or
              multi-day outstation journeys across Karnataka, Kerala, and Tamil Nadu.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition-colors text-sm sm:text-base"
              >
                Book a Driver Now
              </a>
              <a
                href={waDriverUrl}
                target="_blank"
                rel="noopener noreferrer"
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
                alt="Professional driver service in Mysore for customer-owned cars by TC Travels"
                width={1200}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {DRIVER_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#0F3D3E] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 mb-2">{feat.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-[#0F3D3E] mb-4">
              What to Mention in Your Driver Enquiry
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {[
                'Your car model and transmission type (Manual or Automatic)',
                'Local Mysore duty or Outstation route details',
                'Reporting pickup address and preferred reporting time',
                'Duration: One-day trip or multi-day schedule',
                'Night driving or hill-station route requirements',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <BookingEnquiryForm
              defaultTravelType="Driver Service (Own Vehicle)"
              defaultVehicleType="Customer Own Vehicle (Driver Only)"
              defaultDriverRequired="Yes"
              leadSource="Driver Services Page"
              heading="Driver Hire Enquiry Form"
              subheading="Share your car transmission (Manual/Automatic) and schedule in Additional Requirements."
            />
          </div>
        </div>
      </section>
    </>
  );
}

