import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Compass } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/vehicles', label: 'Vehicles' },
  { to: '/driver-services', label: 'Driver Services' },
  { to: '/tour-packages', label: 'Tour Packages' },
  { to: '/custom-trip-planner', label: 'Trip Planner' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickWaUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Quick Travel Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#EFE8F8]'
            : 'bg-white/95 backdrop-blur-sm border-b border-[#EFE8F8]'
        }`}
      >
        {/* Top Utility Bar */}
        <div className="hidden sm:block bg-[#32135B] text-[#FAF8F5] text-xs py-1.5 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <p className="font-medium tracking-wide">
              Mysuru, Karnataka &bull; Chauffeur-Driven Vehicles, Acting Drivers &amp; Tours (No
              Self-Drive)
            </p>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={SITE_CONFIG.telHref}
                onClick={() => trackEvent('phone_call_click', { location: 'navbar_top' })}
                className="inline-flex items-center gap-1.5 hover:text-[#D6AF62] transition-colors font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6AF62]" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <span className="text-[#6D28D9]" aria-hidden="true">
                |
              </span>
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'navbar_top' })}
                className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3"
        >
          <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="TC Travels Home">
            <img
              src={assetUrl('images/tc-travels-icon.webp')}
              alt="TC Travels Mysuru Logo"
              width={44}
              height={44}
              className="h-11 w-auto rounded-lg object-contain bg-white border border-[#EFE8F8] p-0.5"
            />
            <div>
              <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-[#32135B] leading-none">
                TC travels..
              </span>
              <span className="block text-[10px] font-bold tracking-wider uppercase text-[#6D28D9] mt-1">
                Mysuru &bull; Karnataka
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#32135B] text-white'
                      : 'text-[#1F2937] hover:text-[#32135B] hover:bg-[#EFE8F8]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTAs & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { context: 'navbar_button' })}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-3.5 py-2 rounded-xl shadow-sm transition-all min-h-[40px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#EFE8F8] bg-white text-[#32135B] hover:bg-[#EFE8F8] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden bg-white border-t border-[#EFE8F8] shadow-xl px-4 py-4 space-y-1.5 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#32135B] text-white'
                      : 'text-[#1F2937] hover:bg-[#EFE8F8] hover:text-[#32135B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.telHref}
                onClick={() => trackEvent('phone_call_click', { location: 'mobile_drawer' })}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl border border-[#32135B] text-[#32135B] font-semibold text-sm min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'mobile_drawer' })}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#16A34A] text-white font-semibold text-sm min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile & iPhone Bottom Action Bar (Safe-area aware) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EFE8F8] shadow-[0_-4px_20px_rgba(50,19,91,0.08)] pb-safe">
        <div className="grid grid-cols-3 divide-x divide-[#EFE8F8]">
          <a
            href={SITE_CONFIG.telHref}
            onClick={() => trackEvent('phone_call_click', { location: 'mobile_bottom_bar' })}
            className="flex flex-col items-center justify-center py-2.5 text-xs font-semibold text-[#1F2937] active:bg-[#EFE8F8]"
          >
            <Phone className="w-4 h-4 text-[#32135B] mb-0.5" aria-hidden="true" />
            Call
          </a>
          <Link
            to="/contact#enquiry-form"
            className="flex flex-col items-center justify-center py-2.5 text-xs font-semibold text-[#32135B] active:bg-[#EFE8F8]"
          >
            <Compass className="w-4 h-4 text-[#6D28D9] mb-0.5" aria-hidden="true" />
            Enquire
          </Link>
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { context: 'mobile_bottom_bar' })}
            className="flex flex-col items-center justify-center py-2.5 text-xs font-bold text-white bg-[#16A34A] active:bg-[#15803D]"
          >
            <MessageCircle className="w-4 h-4 mb-0.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
