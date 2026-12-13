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
  Clock,
  ChevronDown,
  Sparkles,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { PackageCard } from '../components/PackageCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { VEHICLE_CATEGORIES, VEHICLE_SECTION_GROUPS } from '../data/vehicles';
import { TOUR_PACKAGES } from '../data/packages';
import { VERIFIED_TESTIMONIALS } from '../data/testimonials';
import { HOME_FAQS, getFaqSchema, getLocalBusinessSchema } from '../data/seoMetadata';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const POPULAR_DESTINATIONS = [
  {
    name: 'Coorg (Kodagu)',
    distance: '~120 km from Mysuru',
    tag: 'Coffee Estates & Hills',
    to: '/mysore-to-coorg-cab',
    image: assetUrl('images/dest-coorg-hills.webp'),
    alt: 'Misty coffee plantations in Coorg reachable by chauffeur-driven cab from Mysuru',
  },
  {
    name: 'Ooty & Coonoor',
    distance: '~125 km via Bandipur',
    tag: 'Nilgiri Hills',
    to: '/mysore-to-ooty-taxi',
    image: assetUrl('images/dest-ooty-kerala.webp'),
    alt: 'Ooty tea plantations for Mysuru to Ooty taxi trips',
  },
  {
    name: 'Kudremukh & Chikmagalur',
    distance: 'Western Ghats Peaks',
    tag: 'Trekking & Mountains',
    to: '/karnataka-trekking-tours-from-mysore',
    image: assetUrl('images/dest-trekking.webp'),
    alt: 'Kudremukh trekking ridges and green shola hills in Karnataka',
  },
  {
    name: 'Mysuru & South India Temples',
    distance: 'Mysuru, Tirupati & Karnataka',
    tag: 'Spiritual Circuits',
    to: '/mysore-temple-tour-packages',
    image: assetUrl('images/dest-temple.webp'),
    alt: 'Mysuru heritage architecture and South India temple tour routes',
  },
];

const HOW_BOOKING_WORKS = [
  {
    step: '01',
    title: 'Choose Your Service',
    desc: 'Pick a TC Travels vehicle with driver, or hire a driver for your own car.',
  },
  {
    step: '02',
    title: 'Submit the 2-Step Enquiry',
    desc: 'Your details are saved securely and assigned a unique Enquiry ID.',
  },
  {
    step: '03',
    title: 'Confirm on WhatsApp',
    desc: 'Receive confirmed availability and a clear quotation directly from our Mysuru desk.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: '100% Chauffeur-Driven',
    desc: 'Every TC Travels vehicle comes with an experienced driver. No self-drive rentals.',
  },
  {
    icon: Car,
    title: 'Hatchbacks to 50-Seater Buses',
    desc: 'Cars, SUVs, Innova Crysta, 12/17/20-seater Tempo Travellers, and tourist coaches.',
  },
  {
    icon: UserCheck,
    title: 'Drivers for Your Own Car',
    desc: 'Trusted acting drivers in Mysuru for 1-day city errands or multi-day outstation trips.',
  },
  {
    icon: Clock,
    title: 'Transparent Quotations',
    desc: 'Clear confirmation of availability, route details, and applicable trip charges before travel.',
  },
];

export function HomePage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const templePackages = TOUR_PACKAGES.filter((p) => p.category === 'Temple and Spiritual Tours').slice(0, 3);
  const honeymoonPackages = TOUR_PACKAGES.filter((p) => p.category === 'Honeymoon Tours').slice(0, 3);
  const hillPackages = TOUR_PACKAGES.filter((p) => p.category === 'Hill-Station and Mountain Trips').slice(0, 3);
  const trekkingPackages = TOUR_PACKAGES.filter((p) => p.category === 'Trekking and Adventure').slice(0, 3);

  const previewVehicles = [
    VEHICLE_CATEGORIES.find((v) => v.id === 'sedan')!,
    VEHICLE_CATEGORIES.find((v) => v.id === 'innova-crysta')!,
    VEHICLE_CATEGORIES.find((v) => v.id === '12-seater-tempo')!,
    VEHICLE_CATEGORIES.find((v) => v.id === '30-seater-bus')!,
  ];

  const heroWhatsAppUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Travel Quote Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <>
      <SeoHead path="/" schema={[getLocalBusinessSchema(), getFaqSchema()]} />

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#32135B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={assetUrl('images/hero-mysore.webp')}
            alt="Chauffeur-driven touring MPV parked near illuminated Mysore Palace with TC Travels"
            width={1408}
            height={792}
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#32135B]/95 via-[#32135B]/80 to-[#32135B]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#32135B] bg-[#D6AF62] px-3.5 py-1.5 rounded-full mb-5 shadow-sm">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Every vehicle comes with a professional driver. No self-drive rentals.
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.12] tracking-tight text-white mb-4">
              Explore More. Travel Better with TC Travels.
            </h1>

            <p className="text-base sm:text-xl text-[#EFE8F8] leading-relaxed mb-7 max-w-2xl">
              Chauffeur-driven vehicle rentals, professional drivers and unforgettable travel
              packages from Mysuru.
            </p>

            {/* Primary Hero Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                to="/vehicles"
                className="inline-flex items-center justify-center gap-2 bg-[#D6AF62] hover:bg-[#c99e4c] text-[#1F2937] font-bold px-5 py-3.5 rounded-xl shadow-md transition-all text-sm sm:text-base min-h-[48px]"
              >
                Explore Vehicles
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/tour-packages"
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-5 py-3.5 rounded-xl backdrop-blur-sm transition-all text-sm sm:text-base min-h-[48px]"
              >
                Explore Tour Packages
              </Link>
              <Link
                to="/driver-services"
                className="inline-flex items-center justify-center gap-2 bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-semibold px-5 py-3.5 rounded-xl shadow-md transition-all text-sm sm:text-base min-h-[48px]"
              >
                Hire a Driver
              </Link>
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#32135B] hover:bg-[#EFE8F8] font-bold px-5 py-3.5 rounded-xl shadow-md transition-all text-sm sm:text-base min-h-[48px]"
              >
                Get a Travel Quote
              </a>
            </div>

            <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#EFE8F8]">
              <span>{SITE_CONFIG.brandTagline}</span>
              <span className="hidden sm:inline text-[#D6AF62]">&bull;</span>
              <span>{SITE_CONFIG.supportingTagline}</span>
              <span className="hidden sm:inline text-[#D6AF62]">&bull;</span>
              <a
                href={SITE_CONFIG.telHref}
                onClick={() => trackEvent('phone_call_click', { location: 'hero_strip' })}
                className="font-bold text-[#D6AF62] hover:underline"
              >
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VEHICLE RENTAL CATEGORIES */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
                Chauffeur-Driven Only &bull; No Self-Drive Rentals
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#32135B]">
                Vehicle Rental Categories
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Cars, SUVs, Innova Crysta, Tempo Travellers, and Tourist Buses—every vehicle
                includes a professional driver.
              </p>
            </div>
            <Link
              to="/vehicles"
              className="inline-flex items-center justify-center gap-2 bg-[#32135B] hover:bg-[#240D43] text-white font-semibold px-5 py-3 rounded-xl text-sm shrink-0 transition-colors"
            >
              View All Vehicles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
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
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                    {v.sectionGroup}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#1F2937] mt-0.5">
                    {v.categoryName}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">{v.passengerCapacityExclDriver}</p>
                  <p className="text-xs font-semibold text-[#32135B] mt-1">
                    Driver Included &bull; {v.availabilityStatus}
                  </p>
                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#6D28D9]">Request a Quote</span>
                    <Link
                      to="/vehicles"
                      className="text-xs font-bold text-[#32135B] hover:text-[#6D28D9] inline-flex items-center gap-1"
                    >
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {VEHICLE_SECTION_GROUPS.map((group) => (
              <Link
                key={group}
                to="/vehicles"
                className="text-xs sm:text-sm font-semibold bg-[#EFE8F8] hover:bg-[#32135B] text-[#32135B] hover:text-white px-3.5 py-1.5 rounded-lg transition-colors"
              >
                {group}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DRIVER SERVICES FOR CUSTOMER-OWNED VEHICLES */}
      <section className="py-12 sm:py-14 bg-[#32135B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#32135B] bg-[#D6AF62] px-3 py-1 rounded-full mb-3">
              Drivers for Your Own Car
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold mb-4">
              Have Your Own Vehicle? Let Our Driver Take You There!
            </h2>
            <p className="text-[#EFE8F8] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              Book experienced Mysuru drivers for your personal car—available for local city errands,
              one-day trips, multi-day outstation family vacations, hill routes, and corporate travel.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/driver-services"
                className="inline-flex items-center gap-2 bg-[#D6AF62] hover:bg-[#c99e4c] text-[#1F2937] font-bold px-6 py-3 rounded-xl transition-colors"
              >
                Hire a Driver
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  buildWhatsAppMessage({
                    travelType: 'Driver Only (Customer Own Vehicle)',
                    vehicleRequired: 'Customer Own Vehicle (Driver Only)',
                    driverRequired: 'Yes (Driver for Customer Own Vehicle)',
                    pickupLocation: 'Mysuru',
                  }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'home_driver_banner' })}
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
                alt="Professional TC Travels driver opening passenger door for customer car service in Mysuru"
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

      {/* 4. FEATURED TEMPLE AND SPIRITUAL TOURS */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
              Pilgrimage Circuits from Mysuru
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
              Temple and Spiritual Tours
            </h2>
          </div>
          <Link
            to="/mysore-temple-tour-packages"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#32135B] hover:text-[#6D28D9]"
          >
            Explore Temple Tours <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* 5. HONEYMOON TRAVEL PACKAGES */}
      <section className="py-12 bg-white border-y border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
                Private Chauffeur-Driven Escapes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
                Honeymoon Travel Packages
              </h2>
            </div>
            <Link
              to="/honeymoon-packages-from-mysore"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#32135B] hover:text-[#6D28D9]"
            >
              View Honeymoon Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {honeymoonPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. MOUNTAIN AND HILL-STATION TRIPS */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
              Western Ghats &amp; Nilgiris
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
              Mountain and Hill-Station Trips
            </h2>
          </div>
          <Link
            to="/tour-packages"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#32135B] hover:text-[#6D28D9]"
          >
            See All Hill Trips <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hillPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* 7. TREKKING AND ADVENTURE TRIPS */}
      <section className="py-12 bg-white border-y border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
                Trailhead &amp; Camping Transport
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
                Trekking and Adventure Trips
              </h2>
            </div>
            <Link
              to="/karnataka-trekking-tours-from-mysore"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#32135B] hover:text-[#6D28D9]"
            >
              View Trekking Trips <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trekkingPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. POPULAR DESTINATIONS FROM MYSORE */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
              South India Road Routes
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#32135B]">
              Popular Destinations from Mysore
            </h2>
          </div>
          <Link
            to="/custom-trip-planner"
            className="inline-flex items-center gap-1.5 text-sm font-bold bg-[#EFE8F8] text-[#32135B] hover:bg-[#32135B] hover:text-white px-4 py-2 rounded-xl transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Plan Custom Itinerary
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              to={dest.to}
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/95 via-[#1F2937]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-[#D6AF62] text-[#1F2937] px-2.5 py-0.5 rounded-full mb-2">
                  {dest.tag}
                </span>
                <h3 className="font-display text-xl font-bold leading-snug">{dest.name}</h3>
                <p className="text-xs text-slate-200 mt-1">{dest.distance}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. HOW BOOKING WORKS */}
      <section className="py-12 bg-[#EFE8F8]/60 border-y border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
              Simple 3-Step Process
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
              How Booking Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_BOOKING_WORKS.map((item) => (
              <div key={item.step} className="bg-white rounded-2xl border border-[#EFE8F8] p-6 shadow-sm">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#32135B] text-[#D6AF62] font-bold text-sm mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#1F2937] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY CHOOSE TC TRAVELS */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
            {SITE_CONFIG.supportingTagline}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#32135B]">
            Why Choose TC Travels?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFE8F8] text-[#32135B] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#1F2937] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. GENUINE CUSTOMER TESTIMONIALS */}
      <section className="py-12 bg-white border-y border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
                Verified Passenger Feedback
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">
                Customer Testimonials
              </h2>
            </div>
            {SITE_CONFIG.googleReviewUrl && (
              <a
                href={SITE_CONFIG.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#32135B] hover:underline"
              >
                Read Google Reviews <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          {VERIFIED_TESTIMONIALS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-2xl border border-[#EFE8F8] bg-[#FAF8F5] p-6 flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">“{t.quote}”</p>
                  <footer className="text-xs">
                    <strong className="block text-[#1F2937] text-sm">{t.customerName}</strong>
                    <span className="text-slate-500">
                      {t.tripRoute} &bull; {t.dateLabel}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#6D28D9]/30 bg-[#FAF8F5] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1F2937] mb-1">
                  Genuine Customer Reviews Published Only After Verification
                </h3>
                <p className="text-sm text-slate-600">
                  We never publish fake ratings or placeholder reviews. Recently travelled with TC
                  Travels? Share your genuine experience via WhatsApp.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl('Hello TC Travels, I would like to share genuine feedback about my recent journey.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'testimonials_cta' })}
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-5 py-3 rounded-xl text-sm shrink-0 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Share Your Feedback
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 12. TWO-STEP BOOKING ENQUIRY FORM */}
      <section className="py-14 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <BookingEnquiryForm leadSource="Homepage Two-Step Form" />
      </section>

      {/* 13 & 14. FAQS & CONTACT / SERVICE AREAS */}
      <section className="py-14 bg-white border-t border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B] mb-6">
              Booking, Chauffeur &amp; Policy FAQs
            </h2>
            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#EFE8F8] bg-[#FAF8F5] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#1F2937] text-sm sm:text-base cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#32135B] shrink-0 transition-transform ${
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
            <div className="rounded-2xl bg-[#32135B] text-white p-6 sm:p-8 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D6AF62] mb-2">
                Contact &amp; Service Areas
              </p>
              <h3 className="font-display text-2xl font-bold mb-3">
                {SITE_CONFIG.businessName} – Mysuru
              </h3>
              <p className="text-sm text-[#EFE8F8] mb-5 leading-relaxed">
                Serving Mysuru city, Mysuru Airport, Bengaluru Airport (BLR), Coorg, Ooty, Wayanad,
                Chikmagalur, Munnar, Tirupati, and South India routes.
              </p>
              <ul className="space-y-2 text-xs text-[#EFE8F8] mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6AF62] shrink-0" />
                  Chauffeur-driven vehicle rentals (No self-drive)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6AF62] shrink-0" />
                  Acting drivers for customer-owned cars
                </li>
              </ul>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6AF62] shrink-0 mt-0.5" />
                  <span>
                    {SITE_CONFIG.streetAddress
                      ? `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.location}`
                      : SITE_CONFIG.location}
                  </span>
                </div>
                <a
                  href={SITE_CONFIG.telHref}
                  onClick={() => trackEvent('phone_call_click', { location: 'home_contact_card' })}
                  className="flex items-center gap-2.5 font-bold text-[#D6AF62] hover:underline"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={SITE_CONFIG.telHref}
                  onClick={() => trackEvent('phone_call_click', { location: 'home_contact_button' })}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#32135B] font-bold py-3 px-4 rounded-xl text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'home_contact_button' })}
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
