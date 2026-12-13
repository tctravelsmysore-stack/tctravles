import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, MessageCircle, ShieldCheck, ChevronRight, Car } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { LandingPageConfig } from '../data/landingPages';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface ServiceLandingPageProps {
  config: LandingPageConfig;
}

export function ServiceLandingPage({ config }: ServiceLandingPageProps) {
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

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_CONFIG.siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: config.breadcrumbLabel,
        item: `${SITE_CONFIG.siteUrl}${config.path}`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        path={config.path}
        customTitle={config.metaTitle}
        customDescription={config.metaDescription}
        schema={[breadcrumbSchema, faqSchema]}
      />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="bg-[#EFE8F8]/60 border-b border-[#EFE8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-1.5 text-xs text-slate-600">
          <Link to="/" className="hover:text-[#32135B] font-medium">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-semibold text-[#32135B]">{config.breadcrumbLabel}</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#32135B] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#D6AF62] text-[#1F2937] px-3 py-1 rounded-full mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              {config.eyebrow}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4 leading-tight">
              {config.h1}
            </h1>
            <p className="text-[#EFE8F8] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              {config.intro}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                className="inline-flex items-center gap-2 bg-[#D6AF62] hover:bg-[#c99e4c] text-[#1F2937] font-bold px-6 py-3 rounded-xl transition-colors text-sm sm:text-base"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: `landing_${config.slug}` })}
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[16/10]">
              <img
                src={config.image}
                alt={config.imageAlt}
                width={1200}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Prefilled Form */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-[#32135B] mb-4">
              Key Service Highlights
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {config.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-[#32135B] mb-3 flex items-center gap-2">
              <Car className="w-5 h-5 text-[#6D28D9]" />
              Available Vehicle Options
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {config.vehicleOptions.map((opt) => (
                <span
                  key={opt}
                  className="text-xs font-semibold bg-[#EFE8F8] text-[#32135B] px-3 py-1.5 rounded-lg"
                >
                  {opt}
                </span>
              ))}
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              {config.routeOrServiceNotes.map((note) => (
                <li key={note}>&bull; {note}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-[#32135B] mb-3">
              Common Questions
            </h2>
            <div className="space-y-4">
              {config.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-sm text-[#1F2937]">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#EFE8F8]/70 rounded-2xl border border-[#6D28D9]/20 p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#32135B] mb-3">
              Related Services &amp; Routes
            </h2>
            <div className="flex flex-wrap gap-2">
              {config.relatedLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs font-semibold bg-white border border-[#EFE8F8] text-[#32135B] hover:bg-[#32135B] hover:text-white px-3 py-1.5 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <BookingEnquiryForm
            defaultServiceMode={config.serviceMode}
            defaultTravelType={config.defaultTravelType}
            defaultVehicleType={config.defaultVehicleType}
            defaultDestination={config.defaultDestination}
            defaultPackageName={config.defaultPackageName}
            leadSource={`Landing Page: ${config.path}`}
            heading={`Enquire: ${config.breadcrumbLabel}`}
            subheading="Save your enquiry in 2 quick steps to receive confirmed availability and quotation."
          />
        </div>
      </section>
    </>
  );
}
