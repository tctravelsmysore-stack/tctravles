import { assetUrl } from '../utils/assets';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  MapPin,
  Car,
  UserCheck,
  Compass,
  Clock,
  ChevronDown,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { PackageCard } from '../components/PackageCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { TOUR_PACKAGES } from '../data/packages';
import { VERIFIED_TESTIMONIALS } from '../data/testimonials';
import { HOME_FAQS, getFaqSchema, getLocalBusinessSchema } from '../data/seoMetadata';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const POPULAR_DESTINATIONS = [
  {
    name: 'Coorg (Kodagu)',
    distance: '~120 km from Mysore',
    tag: 'Hills & Coffee Estates',
    image: assetUrl('images/dest-coorg-hills.webp'),
    alt: 'Coorg misty coffee plantations and hills accessible by cab from Mysore',
  },
  {
    name: 'Ooty & Coonoor',
    distance: '~125 km via Bandipur',
    tag: 'Nilgiri Tea Valleys',
    image: assetUrl('images/dest-ooty-kerala.webp'),
    alt: 'Ooty emerald tea plantations for Mysore to Ooty taxi trips',
  },
  {
    name: 'Kudremukh & Chikmagalur',
    distance: '~240 km from Mysore',
    tag: 'Peaks & Trekking',
    image: assetUrl('images/dest-trekking.webp'),
    alt: 'Kudremukh trekking ridges and green shola hills in Karnataka',
  },
  {
    name: 'Mysore & South India Temples',
    distance: 'Mysore, Tirupati & Karnataka',
    tag: 'Heritage & Pilgrimage',
    image: assetUrl('images/dest-temple.webp'),
    alt: 'Mysore heritage palace and South India temple tour circuits',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Affordable & Transparent',
    desc: 'Clear per-km rates starting at ₹12/km* with no surprise charges.',
  },
  {
    icon: Car,
    title: '14 Clean Fleet Options',
    desc: 'Hatchbacks, Sedans, Innova Crysta, Tempo Travellers & 50-seater buses.',
  },
  {
    icon: UserCheck,
    title: 'Drivers for Your Car',
    desc: 'Hire trusted local or outstation drivers for 1-day or multi-day trips.',
  },
  {
    icon: Clock,
    title: 'On-Time Pickups',
    desc: 'Punctual Mysore city, railway station, and Bangalore Airport drops.',
  },
];

export function HomePage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const featuredPackages = TOUR_PACKAGES.filter((p) => p.featured).slice(0, 4);
  const previewVehicles = [
    VEHICLE_CATEGORIES[1], // Sedan
    VEHICLE_CATEGORIES[4], // Innova Crysta
    VEHICLE_CATEGORIES[5], // Tempo Traveller
    VEHICLE_CATEGORIES[10], // 30-Seater Bus
  ];

  const heroWhatsAppUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Trip Booking Enquiry',
      pickupLocation: 'Mysore',
    }),
  );

  return (
    <>
      <SeoHead path="/" schema={[getLocalBusinessSchema(), getFaqSchema()]} />

      {/* HERO SECTION */}
      <section className="relative bg-[#092829] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={assetUrl('images/hero-mysore.webp')}
            alt="Luxury travel vehicle parked near illuminated Mysore Palace at golden hour with TC Travels"
            width={1408}
            height={792}
            fetchPriority="high"
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#092829]/95 via-[#092829]/75 to-[#092829]/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-400/30 px-3.5 py-1.5 rounded-full mb-5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Mysore &bull; Affordable Cabs, Buses &amp; Tours
            </span>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.12] tracking-tight text-white mb-5">
              Affordable Cars, Buses &amp; Tour Packages in Mysore
            </h1>

            <p className="text-base sm:text-xl text-slate-100 leading-relaxed mb-8 max-w-2xl">
              Starting at <span className="text-amber-300 font-bold">₹12/km*</span> — book clean AC
              cars, Innova Crysta, Tempo Travellers, buses, or drivers for your own car.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Link
                to="/vehicles"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-base"
              >
                See Vehicles &amp; Rates
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/tour-packages"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-6 py-3.5 rounded-xl backdrop-blur-sm transition-all text-base"
              >
                Tour Packages
              </Link>
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-base"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Book on WhatsApp
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-200">
              <span className="font-semibold text-amber-300">Cars from ₹12/km*</span>
              <span className="hidden sm:inline text-amber-400">&bull;</span>
              <span>Drivers for Your Own Car</span>
              <span className="hidden sm:inline text-amber-400">&bull;</span>
              <span>No Hidden Charges</span>
              <span className="hidden sm:inline text-amber-400">&bull;</span>
              <a href={SITE_CONFIG.telHref} className="font-bold text-white hover:text-amber-300">
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
              Explore South India from Mysore
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F3D3E]">
              Popular Destinations
            </h2>
          </div>
          <Link
            to="/tour-packages"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:text-amber-700"
          >
            View All Tour Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              to="/tour-packages"
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/4.2] bg-slate-900 shadow-md"
            >
              <img
                src={dest.image}
                alt={dest.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full mb-2">
                  {dest.tag}
                </span>
                <h3 className="font-display text-xl font-bold leading-snug">{dest.name}</h3>
                <p className="text-xs text-slate-200 mt-1">{dest.distance}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* VEHICLE CATEGORIES OVERVIEW */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                14 Dedicated Fleet Categories
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F3D3E]">
                Available Vehicle Categories
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Budget-friendly cars, Tempo Travellers, and buses with clear per-km rates.
              </p>
            </div>
            <Link
              to="/vehicles"
              className="inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092829] text-white font-semibold px-5 py-3 rounded-xl text-sm shrink-0 transition-colors"
            >
              See All 14 Categories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {previewVehicles.map((v) => (
              <div
                key={v.id}
                className="rounded-2xl border border-slate-200 bg-[#FAF8F5] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-bold text-slate-900">{v.categoryName}</h3>
                  <p className="text-xs text-slate-600 mt-1">{v.seatingCapacity}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{v.acOption}</p>
                  <div className="mt-2.5 flex items-center justify-between text-xs font-bold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[#0F3D3E]">
                    <span>
                      ₹{v.ratePerKm}/km{v.isMockPricing ? '*' : ''}
                    </span>
                    <span className="text-amber-700">Min {v.minKmPerDay} km/day</span>
                  </div>
                  <div className="mt-auto pt-3">
                    <Link
                      to="/vehicles"
                      className="text-sm font-bold text-[#0F3D3E] hover:text-amber-700 inline-flex items-center gap-1"
                    >
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* All 14 Category Chips for Fast Discovery & Internal SEO */}
          <div className="flex flex-wrap gap-2">
            {VEHICLE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to="/vehicles"
                className="text-xs sm:text-sm font-medium bg-slate-100 hover:bg-amber-100 text-slate-800 hover:text-slate-950 px-3 py-1.5 rounded-lg transition-colors"
              >
                {cat.categoryName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TRAVEL PACKAGES */}
      <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
              Curated &amp; Customizable Tours
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F3D3E]">
              Featured Travel Packages
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/custom-trip-planner"
              className="inline-flex items-center gap-1.5 text-sm font-bold bg-amber-100 text-amber-900 hover:bg-amber-200 px-4 py-2 rounded-xl transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Build Custom Itinerary
            </Link>
            <Link
              to="/tour-packages"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:text-amber-700 py-2"
            >
              All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* DRIVER SERVICES SPOTLIGHT */}
      <section className="py-12 sm:py-14 bg-[#0F3D3E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full mb-3">
              Professional Chauffeur Hire in Mysore
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold mb-4">
              Have Your Own Vehicle? Let Our Driver Take You There!
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
              Sit back in your own car while our trained Mysore driver handles city traffic, night
              highways, and hill roads — for 1 day or multi-day outstation trips.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/driver-services"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition-colors"
              >
                Hire a Driver
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  buildWhatsAppMessage({
                    travelType: 'Driver Service (Own Vehicle)',
                    vehicleRequired: 'Customer Own Vehicle (Driver Only)',
                    driverRequired: 'Yes',
                    pickupLocation: 'Mysore',
                  }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Driver Enquiry on WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[16/10]">
              <img
                src={assetUrl('images/driver-service.webp')}
                alt="Experienced uniformed TC Travels driver ready for customer car service in Mysore"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TC TRAVELS */}
      <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
            Built Around Reliability
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F3D3E]">
            Why Choose TC Travels?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#0F3D3E] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS (HONEST / ADMIN-CONFIGURABLE) */}
      <section className="py-12 sm:py-14 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                Verified Traveller Feedback
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">
                Customer Testimonials
              </h2>
            </div>
            {SITE_CONFIG.googleReviewUrl && (
              <a
                href={SITE_CONFIG.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:underline"
              >
                View Google Business Reviews <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          {VERIFIED_TESTIMONIALS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-2xl border border-slate-200 bg-[#FAF8F5] p-6 flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">“{t.quote}”</p>
                  <footer className="text-xs">
                    <strong className="block text-slate-900 text-sm">{t.customerName}</strong>
                    <span className="text-slate-500">
                      {t.tripRoute} &bull; {t.dateLabel}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#FAF8F5] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
                  Real Traveller Reviews Coming Soon
                </h3>
                <p className="text-sm text-slate-600">
                  We only publish genuine passenger reviews. Travelled with TC Travels? Share your
                  feedback on WhatsApp!
                </p>
              </div>
              <a
                href={buildWhatsAppUrl('Hello TC Travels, I would like to share feedback about my recent journey.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F3D3E] hover:bg-[#092829] text-white font-semibold px-5 py-3 rounded-xl text-sm shrink-0 transition-colors"
              >
                <Compass className="w-4 h-4" />
                Share Your Journey Review
              </a>
            </div>
          )}
        </div>
      </section>

      {/* BOOKING ENQUIRY SECTION */}
      <section className="py-14 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <BookingEnquiryForm leadSource="Homepage Booking Form" />
      </section>

      {/* FAQS & CONTACT SUMMARY */}
      <section className="py-14 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E] mb-6">
              Planning Your Mysore Trip
            </h2>
            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-[#FAF8F5] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900 text-sm sm:text-base cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0F3D3E] text-white p-6 sm:p-8 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                Contact Information
              </p>
              <h3 className="font-display text-2xl font-bold mb-4">
                {SITE_CONFIG.businessName} – Mysore
              </h3>
              <p className="text-sm text-slate-200 mb-5 leading-relaxed">
                Reach our Mysore travel desk for local cabs, airport drops, Tempo Travellers,
                tourist buses, acting drivers, and customized holiday itineraries.
              </p>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    {SITE_CONFIG.streetAddress
                      ? `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.location}`
                      : SITE_CONFIG.location}
                  </span>
                </div>
                <a
                  href={SITE_CONFIG.telHref}
                  className="flex items-center gap-2.5 font-bold text-amber-300 hover:text-amber-200"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={SITE_CONFIG.telHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#0F3D3E] font-bold py-3 px-4 rounded-xl text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold py-3 px-4 rounded-xl text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

