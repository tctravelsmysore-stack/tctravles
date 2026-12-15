import { Link } from 'react-router-dom';
import { Check, ChevronRight, MessageCircle, Phone, Route, Users } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { KmGuide } from '../components/KmGuide';
import { VehicleImage } from '../components/VehicleImage';
import { PackageCard } from '../components/PackageCard';
import { LandingPageConfig } from '../data/landingPages';
import { LANDING_EXTRAS, LandingKind } from '../data/landingExtras';
import { TOUR_PACKAGES } from '../data/packages';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { getLandingSchemas } from '../data/seoMetadata';
import { KM_PER_DAY } from '../data/tripDetails';
import { photo } from '../utils/assets';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface ServiceLandingPageProps {
  config: LandingPageConfig;
}

/** Each kind of page has its own colour, so a route page feels different from a vehicle page. */
const THEMES: Record<LandingKind, { hero: string; accent: string; tint: string }> = {
  vehicle: { hero: 'from-[#EFE8F8]', accent: 'text-[#6D28D9]', tint: 'bg-[#F6F1FC]' },
  route: { hero: 'from-emerald-100', accent: 'text-emerald-800', tint: 'bg-emerald-50' },
  tour: { hero: 'from-amber-100', accent: 'text-amber-800', tint: 'bg-amber-50' },
  driver: { hero: 'from-sky-100', accent: 'text-sky-800', tint: 'bg-sky-50' },
};

export function ServiceLandingPage({ config }: ServiceLandingPageProps) {
  const extras = LANDING_EXTRAS[config.slug];
  const theme = THEMES[extras.kind];
  const vehicles = (extras.vehicleIds ?? []).flatMap((id) => VEHICLE_CATEGORIES.filter((v) => v.id === id));
  const packages = TOUR_PACKAGES.filter((p) => p.category === extras.packageCategory);

  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: config.defaultTravelType,
      destination: config.defaultDestination,
      vehicleRequired: config.defaultVehicleType,
      packageName: config.defaultPackageName,
      pickupLocation: 'Mysuru',
      driverRequired:
        config.serviceMode === 'driver_for_own_car'
          ? 'Yes (Driver for Customer Own Vehicle)'
          : 'Included (No Self-Drive)',
    }),
  );

  const sectionTitle = 'font-display text-2xl sm:text-3xl font-bold text-[#32135B]';

  const stopsSection = extras.stops && (
    <section key="stops" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className={`${sectionTitle} mb-6`}>{extras.stopsHeading}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
        {extras.stops.map((stop) => (
          <li key={stop.name} className="border-t-2 border-slate-200 pt-3">
            <h3 className="text-lg font-bold text-[#1F2937]">{stop.name}</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">{stop.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );

  const vehiclesSection = vehicles.length > 0 && (
    <section key="vehicles" className={theme.tint}>
      <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`${sectionTitle} mb-1`}>Choose your vehicle</h2>
        <p className="text-sm text-slate-600 mb-6">
          Pictures are for illustration. Toll, parking and permits are extra. We confirm the exact vehicle with your
          quote.
        </p>
        <ul className={`grid grid-cols-2 gap-4 ${vehicles.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {vehicles.map((v) => (
            <li key={v.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <VehicleImage vehicle={v} />
              <div className="p-3 sm:p-4">
                <h3 className="font-bold text-[#1F2937]">{v.categoryName}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-start gap-1.5">
                  <Users className={`w-4 h-4 shrink-0 ${theme.accent}`} aria-hidden="true" />
                  {v.seats}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-start gap-1.5">
                  <Route className={`w-4 h-4 shrink-0 ${theme.accent}`} aria-hidden="true" />
                  Minimum {KM_PER_DAY} km per day
                </p>
                <p className="font-bold text-[#32135B] mt-2">From ₹{v.ratePerKm} per km</p>
                <p className="text-xs sm:text-sm text-slate-600">Driver ₹{v.driverPerDay} per day</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

  const packagesSection = packages.length > 0 && (
    <section key="packages" className={theme.tint}>
      <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`${sectionTitle} mb-6`}>Popular trips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );

  const guideSection = (
    <section key="guide" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
      <div>
        <h2 className={`${sectionTitle} mb-4`}>{extras.guideHeading}</h2>
        <div className="space-y-4 text-slate-700 leading-relaxed max-w-prose">
          {extras.guide.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <div>
        <h2 className={`${sectionTitle} mb-4`}>What you get</h2>
        <ul className="space-y-3 text-slate-700">
          {config.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className={`w-5 h-5 shrink-0 mt-0.5 ${theme.accent}`} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {config.routeOrServiceNotes.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
            {config.routeOrServiceNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );

  const kmSection = vehicles.length > 0 && (
    <section key="km" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <KmGuide vehicleId={vehicles[0].id} />
    </section>
  );

  // Route pages lead with places, vehicle pages with vehicles, and tour pages with packages.
  const sections =
    extras.kind === 'route' || extras.kind === 'driver'
      ? [stopsSection, vehiclesSection, kmSection, guideSection]
      : [vehiclesSection, kmSection, packagesSection, stopsSection, guideSection];

  return (
    <>
      <SeoHead path={config.path} schema={getLandingSchemas(config)} />

      <section className={`bg-gradient-to-b ${theme.hero} to-[#FAF8F5]`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pb-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-600 mb-6">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span aria-current="page">{config.breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 items-start">
            <div>
              <p className={`text-sm font-semibold mb-2 ${theme.accent}`}>{config.eyebrow}</p>
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-[#32135B]">{config.h1}</h1>
              <p className="text-slate-700 sm:text-lg leading-relaxed mt-4 max-w-2xl">{config.intro}</p>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-2 mt-6">
                {extras.facts.map((fact) => (
                  <div key={fact.label} className="flex sm:block items-baseline gap-2">
                    <dt className="text-sm text-slate-600 w-24 sm:w-auto shrink-0">{fact.label}</dt>
                    <dd className="font-bold text-[#1F2937]">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <img
                {...photo(config.image, '(min-width: 1024px) 55vw, 100vw')}
                alt={config.imageAlt}
                width={1200}
                height={750}
                className="hidden sm:block w-full aspect-[16/9] object-cover rounded-2xl shadow-md mt-7"
              />
            </div>

            <div className="lg:sticky lg:top-32">
              <BookingEnquiryForm
                defaultServiceMode={config.serviceMode}
                defaultTravelType={config.defaultTravelType}
                defaultVehicleType={config.defaultVehicleType}
                defaultDestination={config.defaultDestination}
                defaultPackageName={config.defaultPackageName}
                leadSource={`Landing Page: ${config.path}`}
              />
              <div className="grid grid-cols-2 gap-3 mt-3">
                <a
                  href={SITE_CONFIG.telHref}
                  onClick={() => trackEvent('phone_call_click', { location: `landing_${config.slug}` })}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl border border-[#32135B] bg-white font-bold text-[#32135B]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: `landing_${config.slug}` })}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] font-bold text-white"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            <img
              {...photo(config.image, '(min-width: 1024px) 55vw, 100vw')}
              alt=""
              width={1200}
              height={750}
              loading="lazy"
              className="sm:hidden w-full aspect-[16/10] object-cover rounded-2xl shadow-md"
            />
          </div>
        </div>
      </section>

      {sections}

      <section className="py-10 sm:py-14 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className={`${sectionTitle} mb-4`}>Common questions</h2>
          <div className="divide-y divide-slate-200">
            {config.faqs.map((faq) => (
              <div key={faq.question} className="py-4">
                <h3 className="font-bold text-[#1F2937]">{faq.question}</h3>
                <p className="text-slate-600 mt-1 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <h2 className="text-lg font-bold text-[#32135B] mt-8 mb-3">You may also need</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {config.relatedLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={`font-semibold underline underline-offset-4 ${theme.accent}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
