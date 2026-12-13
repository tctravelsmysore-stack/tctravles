import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead path="/privacy-policy" />
      <article className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D3E] mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          {SITE_CONFIG.businessName} &bull; {SITE_CONFIG.location}
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a travel, vehicle rental, driver hire, or tour package enquiry on the
              TC Travels website, we collect the contact and itinerary details you voluntarily
              provide: your name, mobile number, WhatsApp number, optional email address, pickup
              location, destination, travel dates, passenger count, vehicle preference, and trip
              notes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              Your enquiry details are stored securely in our customer lead register to assign a
              unique Enquiry ID, check vehicle or driver availability, prepare an accurate travel
              quotation, and follow up with you via phone or WhatsApp (+91 9741422544). We do not
              sell, rent, or trade your personal information to third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              3. WhatsApp Communication
            </h2>
            <p>
              After your enquiry is recorded, our website provides a convenient button to open
              WhatsApp with your trip details pre-filled so you can review and send your message
              directly to TC Travels. WhatsApp conversations are subject to WhatsApp’s own privacy
              terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              4. Data Security &amp; Contact
            </h2>
            <p>
              If you wish to update or remove an enquiry you previously submitted, please call or
              message us on {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

