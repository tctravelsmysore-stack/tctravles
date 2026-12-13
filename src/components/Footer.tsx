import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'General Travel Enquiry',
      pickupLocation: 'Mysore',
    }),
  );

  return (
    <footer className="bg-[#092829] text-slate-200 pt-14 pb-24 sm:pb-12 border-t border-teal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column with Uploaded Full Logo */}
          <div>
            <Link
              to="/"
              className="inline-block bg-white rounded-2xl p-3 shadow-md mb-4 hover:scale-[1.02] transition-transform"
              aria-label="TC Travels Home"
            >
              <img
                src={assetUrl('images/tc-travels-logo.webp')}
                alt="TC Travels - Explore, Experience, Create Memories"
                width={799}
                height={522}
                loading="lazy"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Your Journey, Our Responsibility. Reliable car rentals, Innova Crysta, Tempo
              Travellers, tourist buses, professional driver services, and customized South India
              tour packages from Mysore.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.streetAddress
                    ? `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.location}`
                    : SITE_CONFIG.location}
                </span>
              </div>
              <a
                href={SITE_CONFIG.telHref}
                className="flex items-center gap-2 text-white font-semibold hover:text-amber-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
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
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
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
                  Vehicle Rentals (14 Categories)
                </Link>
              </li>
              <li>
                <Link to="/driver-services" className="hover:text-white transition-colors">
                  Driver Services (Own Car)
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
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Travel &amp; Fleet Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Booking Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Routes & Services (SEO internal anchors) */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Popular Mysore Routes
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/vehicles" className="hover:text-white transition-colors">
                  Mysore Local &amp; Airport Taxi
                </Link>
              </li>
              <li>
                <Link to="/tour-packages" className="hover:text-white transition-colors">
                  Mysore to Coorg &amp; Wayanad Packages
                </Link>
              </li>
              <li>
                <Link to="/tour-packages" className="hover:text-white transition-colors">
                  Mysore to Ooty &amp; Coonoor Trips
                </Link>
              </li>
              <li>
                <Link to="/tour-packages" className="hover:text-white transition-colors">
                  Mysore to Bengaluru Cab &amp; BLR Airport
                </Link>
              </li>
              <li>
                <Link to="/tour-packages" className="hover:text-white transition-colors">
                  Karnataka &amp; Tirupati Temple Tours
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-white transition-colors">
                  12 / 17 / 20-Seater Tempo Traveller
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-white transition-colors">
                  30 / 40 / 50-Seater Bus Rentals
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Legal */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Service Coverage
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Serving Mysore, Srirangapatna, Bengaluru, Coorg, Ooty, Wayanad, Chikmagalur,
              Munnar, Kodaikanal, Tirupati, Dharmasthala, Kukke Subramanya, and South India.
            </p>
            <div className="bg-teal-950/70 border border-teal-800 rounded-xl p-4 mb-4">
              <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
                Enquiry Desk
              </p>
              <p className="text-sm text-slate-200 mb-3">
                Submit an enquiry online first to save your Enquiry ID, then chat on WhatsApp for
                availability and pricing.
              </p>
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors"
              >
                Submit Booking Enquiry
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-teal-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {year} {SITE_CONFIG.businessName}, {SITE_CONFIG.location}. All rights reserved.
          </p>
          <p>Quotations &amp; vehicle availability are confirmed directly upon enquiry.</p>
        </div>
      </div>
    </footer>
  );
}
