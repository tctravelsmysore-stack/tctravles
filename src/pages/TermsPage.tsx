import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/siteConfig';

export function TermsPage() {
  return (
    <>
      <SeoHead path="/terms-and-conditions" />
      <article className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D3E] mb-3">
          Terms and Conditions
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          {SITE_CONFIG.businessName} &bull; {SITE_CONFIG.location}
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              1. Enquiries vs. Confirmed Bookings
            </h2>
            <p>
              Submitting an enquiry form on this website or initiating a WhatsApp message generates
              an Enquiry ID for quotation and availability verification. It does not constitute an
              automatically confirmed vehicle or driver reservation until TC Travels confirms
              availability, tariff terms, and booking confirmation directly with you.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              2. Quotations, Tolls, Parking &amp; State Permits
            </h2>
            <p>
              Exact rental tariffs depend on vehicle category, season, distance, duration, AC/Non-AC
              selection, toll gates, parking fees, interstate border taxes, and driver allowance, all
              of which are clearly communicated in your quotation before trip commencement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              3. Driver Services for Customer-Owned Vehicles
            </h2>
            <p>
              For driver-only engagements, the customer’s vehicle must hold valid registration,
              comprehensive insurance, PUC certificate, and be in roadworthy condition. Any traffic
              rules or route feasibility conditions apply.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              4. Changes &amp; Cancellations
            </h2>
            <p>
              Please notify TC Travels as early as possible on {SITE_CONFIG.phoneDisplay} for any
              date changes, itinerary updates, or cancellations so arrangements can be adjusted
              smoothly.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

