import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/siteConfig';

export function TermsPage() {
  return (
    <>
      <SeoHead path="/terms-and-conditions" />
      <article className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#32135B] mb-3">
          Terms and Conditions
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          {SITE_CONFIG.businessName} &bull; {SITE_CONFIG.location}
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              1. Strictly Chauffeur-Driven — No Self-Drive Rentals
            </h2>
            <p>
              TC Travels does <strong>not</strong> offer self-drive car or vehicle rentals. Every
              vehicle booked through TC Travels includes a professional driver. Separately,
              customers who already own a vehicle may book an acting driver through our Driver
              Services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              2. Enquiries vs. Confirmed Bookings
            </h2>
            <p>
              Submitting an enquiry form on this website or messaging on WhatsApp generates an
              Enquiry ID for availability and quotation checking. Bookings are confirmed only after
              TC Travels directly confirms vehicle/driver availability and quotation terms with you.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              3. Quotations, Fleet Arrangement &amp; Applicable Charges
            </h2>
            <p>
              Depending on schedule and group size, vehicles are arranged from TC Travels or
              partner fleet operators. Outstation trips are counted at 300 km per day. Any applicable per-kilometre rate, minimum
              kilometre rule, driver allowance, fuel, tolls, parking, interstate permit, taxes,
              night charges, or waiting charges are communicated clearly in your confirmed
              quotation before travel.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              4. Driver Services for Customer-Owned Vehicles
            </h2>
            <p>
              For driver-only engagements, the customer’s vehicle must carry valid registration,
              insurance, PUC certificate, and remain in safe roadworthy condition.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              5. Changes &amp; Cancellations
            </h2>
            <p>
              Please inform TC Travels as early as possible on {SITE_CONFIG.phoneDisplay} for date
              changes, route updates, or cancellations.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
