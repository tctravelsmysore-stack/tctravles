import { MessageCircle } from 'lucide-react';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      travelType: 'Website Floating WhatsApp Enquiry',
      pickupLocation: 'Mysuru',
      driverRequired: 'Included (No Self-Drive)',
    }),
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { context: 'floating_button' })}
      aria-label="Chat with TC Travels Mysuru on WhatsApp"
      className="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-4 py-3 rounded-full shadow-lg transition-all hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="text-sm">WhatsApp Us</span>
    </a>
  );
}
