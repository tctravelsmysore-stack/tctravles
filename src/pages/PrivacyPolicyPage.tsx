import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead path="/privacy-policy" />
      <article className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#32135B] mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          {SITE_CONFIG.businessName} &bull; {SITE_CONFIG.location}
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a vehicle rental, driver hire, or tour package enquiry on the TC
              Travels website, we collect the details you provide: your name, mobile number,
              WhatsApp number, optional email address, pickup location, destination, travel dates,
              passenger count, service/vehicle selection, and trip notes. We also record basic
              non-personal referral attribution (landing page URL, UTM parameters, and device
              category) to understand which pages help travellers find us.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              Your enquiry details are stored securely in our customer lead register to assign a
              unique Enquiry ID, check vehicle or driver availability, prepare your quotation, and
              respond via phone or WhatsApp (+91 9741422544). We never sell, rent, or share your
              personal contact information with unrelated third-party marketers, and we never send
              personal details (names, phone numbers, or emails) to Google Analytics.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              3. WhatsApp Communication
            </h2>
            <p>
              After your enquiry is saved, the website provides a button to open WhatsApp with your
              enquiry details pre-filled so you can review and send your message directly to TC
              Travels. Messages sent in WhatsApp are subject to WhatsApp’s privacy policy.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1F2937] mb-2">
              4. Contact for Updates or Deletion
            </h2>
            <p>
              To update or request deletion of an enquiry you previously submitted, please call or
              message {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
