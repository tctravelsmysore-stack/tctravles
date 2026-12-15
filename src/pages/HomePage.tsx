import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  ChevronDown,
  Clock,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { KmGuide } from '../components/KmGuide';
import { LeadForm } from '../components/LeadForm';
import { VehicleImage } from '../components/VehicleImage';
import { PackageCard } from '../components/PackageCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { LANDING_PAGES } from '../data/landingPages';
import { TOUR_PACKAGES } from '../data/packages';
import { HOME_FAQS, getFaqSchema, getLocalBusinessSchema } from '../data/seoMetadata';
import { VERIFIED_TESTIMONIALS } from '../data/testimonials';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { KM_PER_DAY } from '../data/tripDetails';
import { assetUrl, photo } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const HOME_VEHICLES = [
  { id: 'swift', to: '/taxi-service-in-mysore' },
  { id: 'ertiga', to: '/car-rental-in-mysore-with-driver' },
  { id: 'innova-crysta', to: '/innova-crysta-rental-mysore' },
  { id: 'etios', to: '/car-rental-in-mysore-with-driver' },
  { id: 'innova', to: '/innova-crysta-rental-mysore' },
  { id: 'tavera', to: '/car-rental-in-mysore-with-driver' },
  { id: 'tempo-traveller', to: '/tempo-traveller-rental-mysore' },
  { id: 'force-urbania', to: '/tempo-traveller-rental-mysore' },
  { id: 'bus-20', to: '/bus-rental-mysore' },
  { id: 'bus-24', to: '/bus-rental-mysore' },
  { id: 'bus-50', to: '/bus-rental-mysore' },
].flatMap(({ id, to }) => {
  const vehicle = VEHICLE_CATEGORIES.find((v) => v.id === id);
  return vehicle ? [{ ...vehicle, to }] : [];
});

const DESTINATIONS = [
  { name: 'Coorg', note: 'About 120 km', to: '/mysore-to-coorg-cab', image: 'place-coorg.webp', alt: 'Abbey Falls near Madikeri in Coorg' },
  { name: 'Ooty', note: 'About 125 km', to: '/mysore-to-ooty-taxi', image: 'place-ooty.webp', alt: 'Rows of tea bushes near Ooty' },
  { name: 'Chikmagalur', note: 'About 175 km', to: '/mysore-to-chikmagalur-taxi', image: 'place-chikmagalur.webp', alt: 'Mullayanagiri hills in Chikmagalur' },
  { name: 'Mysore city', note: 'Half or full day', to: '/mysore-sightseeing-cab', image: 'dest-temple.webp', alt: 'Mysore Palace at sunset' },
];

// One package from each main category keeps the home page short.
const HOME_PACKAGES = ['mysore-temple-tour', 'coorg-honeymoon', 'trek-kudremukh'].flatMap((id) =>
  TOUR_PACKAGES.filter((p) => p.id === id),
);

const REASONS = [
  { icon: ShieldCheck, title: 'A driver with every vehicle', text: 'Sit back and enjoy the trip. We do not rent self-drive cars.' },
  { icon: Car, title: 'From 4 seats to 50', text: 'Cars, Tempo Traveller, Force Urbania and buses from one number.' },
  { icon: UserCheck, title: 'Drivers for your own car', text: 'Book a driver for a day in the city or a long family trip.' },
  { icon: Clock, title: 'Clear price before you go', text: 'We explain the charges first. You confirm only if you are happy.' },
];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsAppUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Travel Quote Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  const container = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
  const heading = 'font-display text-2xl sm:text-4xl font-bold text-[#32135B]';
  const textLink = 'inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#6D28D9] hover:text-[#32135B]';

  return (
    <>
      <SeoHead path="/" schema={[getLocalBusinessSchema(), getFaqSchema()]} />

      {/* Hero: real photos with no colour over them. */}
      <section className="bg-gradient-to-b from-[#EFE8F8] to-[#FAF8F5]">
        <div className={`${container} pt-8 sm:pt-12 pb-10 sm:pb-14`}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-7 lg:gap-12 items-center">
            <div>
              <h1 className="text-[2rem] sm:text-5xl font-bold leading-[1.12] text-[#32135B]">
                Car Rental with Driver &amp; Tour Packages in Mysore
              </h1>
              <p className="text-slate-700 sm:text-lg leading-relaxed mt-4 max-w-xl">
                Cabs, Innova Crysta, Tempo Travellers and buses for local trips, airport drops and
                holidays across South India.
              </p>
              <div className="hidden sm:flex flex-wrap gap-3 mt-6">
                <a
                  href={SITE_CONFIG.telHref}
                  onClick={() => trackEvent('phone_call_click', { location: 'hero' })}
                  className="inline-flex items-center gap-2 min-h-[48px] rounded-xl border border-[#32135B] bg-white px-5 font-bold text-[#32135B] hover:bg-[#EFE8F8] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'hero' })}
                  className="inline-flex items-center gap-2 min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] px-5 font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
            </div>
            <img
              {...photo(assetUrl('images/hero-mysore.webp'), '(min-width: 1024px) 50vw, 100vw')}
              alt="White Innova Crysta on the road to Mysore Palace at sunset"
              width={1408}
              height={792}
              className="w-full aspect-[16/10] object-cover rounded-2xl shadow-md"
            />
          </div>

          <div className="mt-7 sm:mt-10 bg-white rounded-2xl shadow-lg border border-slate-200 p-5 sm:p-6">
            <h2 className="text-lg font-bold text-[#32135B] mb-3">Get a free quote</h2>
            <LeadForm leadSource="Homepage Top Form" layout="row" buttonLabel="Get Quote" />
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section className="bg-white py-12 sm:py-16">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-7">
            <h2 className={heading}>Choose your vehicle</h2>
            <Link to="/vehicles" className={textLink}>
              See all vehicles <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {HOME_VEHICLES.map((v) => (
              <li key={v.id}>
                <Link to={v.to} className="group block">
                  <div className="overflow-hidden rounded-2xl">
                    <VehicleImage vehicle={v} />
                  </div>
                  <h3 className="font-bold sm:text-lg text-[#1F2937] group-hover:text-[#6D28D9] mt-3">
                    {v.categoryName}
                  </h3>
                  <p className="text-sm text-slate-600">{v.seats}</p>
                  <p className="font-bold text-[#32135B]">From ₹{v.ratePerKm} per km</p>
                  <p className="text-sm text-slate-600">Driver ₹{v.driverPerDay} per day</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-5">
            Pictures are for illustration. Outstation trips are charged for at least {KM_PER_DAY} km per day. Toll, parking and permits are extra. We confirm the exact vehicle with
            your quote.
          </p>
        </div>
      </section>

      {/* Km limit and charges */}
      <section className="bg-[#F6F1FC] py-12 sm:py-16">
        <div className={container}>
          <KmGuide />
        </div>
      </section>

      {/* Destinations */}
      <section className={`${container} py-12 sm:py-16`}>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-7">
          <h2 className={heading}>Popular trips from Mysore</h2>
          <Link to="/outstation-cabs-from-mysore" className={textLink}>
            All outstation cabs <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {DESTINATIONS.map((d) => (
            <li key={d.name}>
              <Link to={d.to} className="group block">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    {...photo(assetUrl(`images/${d.image}`), '(min-width: 1024px) 25vw, 50vw')}
                    alt={d.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-bold sm:text-lg text-[#1F2937] group-hover:text-[#6D28D9] mt-3">{d.name}</h3>
                <p className="text-sm text-slate-600">{d.note}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Packages */}
      <section className="bg-white py-12 sm:py-16">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-7">
            <h2 className={heading}>Tour packages</h2>
            <Link to="/tour-packages" className={textLink}>
              See all packages <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Driver for own car */}
      <section className="bg-sky-50">
        <div className={`${container} py-12 sm:py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center`}>
          <img
            src={assetUrl('images/driver-service.webp')}
            alt="Driver standing beside a car outside a home in Mysore"
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[16/10] object-cover rounded-2xl shadow-md"
          />
          <div>
            <h2 className={heading}>Have your own car? Hire only a driver</h2>
            <p className="text-slate-700 leading-relaxed mt-4 max-w-prose">
              Book an experienced Mysore driver for hospital visits, weddings, city work or a long family
              trip. You bring the car and we bring the driver.
            </p>
            <Link
              to="/driver-for-own-car-mysore"
              className="inline-flex items-center gap-2 min-h-[48px] mt-6 rounded-xl bg-[#32135B] hover:bg-[#4C1D95] px-6 font-bold text-white transition-colors"
            >
              Hire a driver <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className={`${container} py-12 sm:py-16`}>
        <h2 className={`${heading} mb-8`}>Why travel with us</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon className="w-7 h-7 text-[#6D28D9] mb-3" aria-hidden="true" />
              <h3 className="font-bold text-lg text-[#1F2937]">{title}</h3>
              <p className="text-slate-600 mt-1 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Shown only once real reviews are added in src/data/testimonials.ts */}
      {VERIFIED_TESTIMONIALS.length > 0 && (
        <section className="bg-white py-12 sm:py-16">
          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-7">
              <h2 className={heading}>What our customers say</h2>
              {SITE_CONFIG.googleReviewUrl && (
                <a href={SITE_CONFIG.googleReviewUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                  Read Google reviews <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_TESTIMONIALS.map((t) => (
                <blockquote key={t.id} className="rounded-2xl bg-[#FAF8F5] p-6">
                  <p className="text-slate-700 leading-relaxed mb-4">“{t.quote}”</p>
                  <footer className="text-sm text-slate-600">
                    <strong className="block text-[#1F2937]">{t.customerName}</strong>
                    {t.tripRoute}, {t.dateLabel}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Questions and full enquiry form */}
      <section className="bg-[#F6F1FC] py-12 sm:py-16">
        <div className={`${container} grid lg:grid-cols-2 gap-10 items-start`}>
          <div>
            <h2 className={`${heading} mb-4`}>Common questions</h2>
            <div className="divide-y divide-[#32135B]/15">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 py-4 text-left font-bold text-[#1F2937] cursor-pointer"
                    >
                      {faq.question}
                      <ChevronDown
                        className={`w-5 h-5 text-[#32135B] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {/* Kept in the page when closed so search engines can read every answer. */}
                    <p hidden={!isOpen} className="pb-4 text-slate-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <BookingEnquiryForm leadSource="Homepage Bottom Form" />
        </div>
      </section>

      {/* Links to every service page, for visitors and for search engines */}
      <section className={`${container} py-12`}>
        <h2 className="text-xl font-bold text-[#32135B] mb-4">Find the right service</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6">
          {LANDING_PAGES.map((page) => (
            <li key={page.slug}>
              <Link
                to={page.path}
                className="inline-flex items-center min-h-[40px] text-sm text-slate-700 hover:text-[#6D28D9] hover:underline"
              >
                {page.breadcrumbLabel}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
