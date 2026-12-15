import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LANDING_PAGES } from '../data/landingPages';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

/** Already linked in the columns above, so the list at the bottom leaves them out. */
const LINKED_ABOVE = [
  '/car-rental-in-mysore-with-driver',
  '/innova-crysta-rental-mysore',
  '/tempo-traveller-rental-mysore',
  '/bus-rental-mysore',
  '/driver-for-own-car-mysore',
  '/mysore-to-coorg-cab',
  '/mysore-to-ooty-taxi',
  '/mysore-to-bangalore-airport-cab',
  '/taxi-service-in-mysore',
  '/outstation-cabs-from-mysore',
  '/mysore-temple-tour-packages',
  '/honeymoon-packages-from-mysore',
  '/karnataka-trekking-tours-from-mysore',
];
const MORE_PAGES = LANDING_PAGES.filter((page) => !LINKED_ABOVE.includes(page.path));

export function Footer() {
  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'General Travel Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <footer className="bg-[#32135B] text-slate-200 pt-14 pb-24 sm:pb-12 border-t border-[#6D28D9]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column with Unchanged Official Logo */}
          <div>
            <Link
              to="/"
              className="inline-block bg-white rounded-2xl p-3 shadow-md mb-4"
              aria-label="TC Travels Home"
            >
              <img
                src={assetUrl('images/tc-travels-logo.webp')}
                alt="TC Travels - Explore. Experience. Create Memories."
                width={799}
                height={522}
                loading="lazy"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-200 leading-relaxed mb-4">
              {SITE_CONFIG.supportingTagline} Chauffeur-driven car rentals, Tempo Travellers,
              tourist buses, acting drivers for your own car, and South India tour packages from
              Mysuru. <strong>No self-drive rentals.</strong>
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2 text-slate-200">
                <MapPin className="w-4 h-4 text-[#D6AF62] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.streetAddress
                    ? `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.location}`
                    : SITE_CONFIG.location}
                </span>
              </div>
              <a
                href={SITE_CONFIG.telHref}
                onClick={() => trackEvent('phone_call_click', { location: 'footer' })}
                className="flex items-center gap-2 text-white font-semibold hover:text-[#D6AF62] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D6AF62] shrink-0" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'footer' })}
                className="inline-flex items-center gap-2 text-emerald-300 font-semibold hover:text-emerald-200 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp: {SITE_CONFIG.phoneDisplay}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Pages */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#D6AF62] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About TC Travels
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-white transition-colors">
                  Chauffeur-Driven Vehicles
                </Link>
              </li>
              <li>
                <Link to="/driver-services" className="hover:text-white transition-colors">
                  Driver for Your Own Car
                </Link>
              </li>
              <li>
                <Link to="/tour-packages" className="hover:text-white transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/custom-trip-planner" className="hover:text-white transition-colors">
                  Custom Trip Planner
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Enquiry Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Dedicated Service Landing Pages */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#D6AF62] mb-4">
              Popular Services &amp; Routes
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <Link to="/car-rental-in-mysore-with-driver" className="hover:text-white transition-colors">
                  Car Rental in Mysore with Driver
                </Link>
              </li>
              <li>
                <Link to="/innova-crysta-rental-mysore" className="hover:text-white transition-colors">
                  Innova Crysta Rental Mysore
                </Link>
              </li>
              <li>
                <Link to="/tempo-traveller-rental-mysore" className="hover:text-white transition-colors">
                  Tempo Traveller Rental Mysore
                </Link>
              </li>
              <li>
                <Link to="/bus-rental-mysore" className="hover:text-white transition-colors">
                  Bus Rental Mysore (20 to 50 Seater)
                </Link>
              </li>
              <li>
                <Link to="/driver-for-own-car-mysore" className="hover:text-white transition-colors">
                  Driver for Own Car Mysore
                </Link>
              </li>
              <li>
                <Link to="/mysore-to-coorg-cab" className="hover:text-white transition-colors">
                  Mysore to Coorg Cab
                </Link>
              </li>
              <li>
                <Link to="/mysore-to-ooty-taxi" className="hover:text-white transition-colors">
                  Mysore to Ooty Taxi
                </Link>
              </li>
              <li>
                <Link to="/mysore-to-bangalore-airport-cab" className="hover:text-white transition-colors">
                  Mysore to Bangalore Airport Cab
                </Link>
              </li>
              <li>
                <Link to="/taxi-service-in-mysore" className="hover:text-white transition-colors">
                  Taxi Service in Mysore
                </Link>
              </li>
              <li>
                <Link to="/outstation-cabs-from-mysore" className="hover:text-white transition-colors">
                  Outstation Cabs from Mysore
                </Link>
              </li>
            </ul>
          </div>

          {/* Tour Categories & Legal */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#D6AF62] mb-4">
              Tour Circuits &amp; Support
            </h2>
            <ul className="space-y-2 text-sm text-slate-200 mb-4">
              <li>
                <Link to="/mysore-temple-tour-packages" className="hover:text-white transition-colors">
                  Mysore Temple Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/honeymoon-packages-from-mysore" className="hover:text-white transition-colors">
                  Honeymoon Packages from Mysore
                </Link>
              </li>
              <li>
                <Link to="/karnataka-trekking-tours-from-mysore" className="hover:text-white transition-colors">
                  Karnataka Trekking Tours
                </Link>
              </li>
            </ul>
            <div className="bg-[#240D43] border border-[#6D28D9]/40 rounded-xl p-4 mb-4">
              <p className="text-xs uppercase tracking-wider text-[#D6AF62] font-semibold mb-1">
                Enquiry Desk
              </p>
              <p className="text-xs text-slate-200 mb-3">
                Leave your name and number and we will call you with vehicle options and a
                quote.
              </p>
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-lg bg-[#D6AF62] hover:bg-[#c99e4c] text-[#1F2937] font-bold text-sm transition-colors"
              >
                Get a Travel Quote
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-slate-300">
              <Link to="/photo-credits" className="hover:text-white transition-colors">
                Photo Credits
              </Link>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>

        <nav aria-label="More cabs and routes" className="mt-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#D6AF62] mb-3">More cabs and routes</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
            {MORE_PAGES.map((page) => (
              <li key={page.slug}>
                <Link to={page.path} className="hover:text-white transition-colors">
                  {page.breadcrumbLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 pt-6 border-t border-[#6D28D9]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            &copy; {year} {SITE_CONFIG.businessName}, {SITE_CONFIG.location}. All rights reserved.
          </p>
          <p>All vehicle rentals include a professional driver. No self-drive rentals.</p>
        </div>
      </div>
    </footer>
  );
}
