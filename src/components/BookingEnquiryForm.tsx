import { ServiceMode } from '../types/booking';
import { LeadForm } from './LeadForm';

export interface BookingEnquiryFormProps {
  defaultServiceMode?: ServiceMode;
  defaultTravelType?: string;
  defaultVehicleType?: string;
  defaultDestination?: string;
  defaultPackageName?: string;
  defaultAdditionalRequirements?: string;
  leadSource?: string;
  heading?: string;
  subheading?: string;
  onSuccessSubmit?: () => void;
}

/** The page's main enquiry card. Name and number are enough; trip details are optional. */
export function BookingEnquiryForm({
  defaultServiceMode,
  defaultTravelType,
  defaultVehicleType,
  defaultDestination,
  defaultPackageName,
  defaultAdditionalRequirements,
  leadSource = 'Website Enquiry Form',
  heading = 'Get a Free Travel Quote',
  subheading = 'Just your name and number. We will contact you with vehicle options and a price.',
  onSuccessSubmit,
}: BookingEnquiryFormProps) {
  return (
    <div
      id="enquiry-form"
      className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-7"
    >
      <h2 className="font-display text-2xl font-bold text-[#32135B]">{heading}</h2>
      <p className="text-slate-600 text-sm mt-1 mb-4">{subheading}</p>
      <LeadForm
        serviceMode={defaultServiceMode}
        travelType={defaultTravelType}
        vehicleType={defaultVehicleType}
        destination={defaultDestination}
        packageName={defaultPackageName}
        additionalRequirements={defaultAdditionalRequirements}
        leadSource={leadSource}
        onSaved={onSuccessSubmit}
        withTripDetails
      />
    </div>
  );
}
