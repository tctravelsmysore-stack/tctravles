import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Fleet Classes & Chauffeurs' | 'Hills & Nature' | 'Heritage & Treks';
  alt: string;
  caption: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-mysore',
    src: assetUrl('images/fleet-innova.webp'),
    title: 'Innova & Innova Crysta Class',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Illustrative Innova Crysta touring MPV category near Mysore Palace',
    caption: 'Illustrative MPV class for chauffeur-driven family and outstation tours from Mysuru.',
  },
  {
    id: 'gal-sedan',
    src: assetUrl('images/fleet-sedan.webp'),
    title: 'Sedan Class (Airport & City)',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Illustrative touring sedan class for Mysuru and Bangalore airport transfers',
    caption: 'Illustrative sedan category for chauffeur-driven Kempegowda Airport & city rides.',
  },
  {
    id: 'gal-suv',
    src: assetUrl('images/fleet-suv.webp'),
    title: 'SUV & MUV Hill Touring Class',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Illustrative white SUV class for Coorg, Ooty, and Wayanad ghat drives',
    caption: 'Illustrative SUV category suited for family vacations and Western Ghats drives.',
  },
  {
    id: 'gal-tempo',
    src: assetUrl('images/fleet-tempo.webp'),
    title: '12, 17 & 20-Seater Tempo Travellers',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Illustrative Tempo Traveller class on Western Ghats mountain highway',
    caption: 'Illustrative group Tempo Traveller category arranged with experienced chauffeurs.',
  },
  {
    id: 'gal-bus',
    src: assetUrl('images/fleet-bus.webp'),
    title: 'Mini Bus & 30/40/50-Seater Coaches',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Illustrative tourist coach bus class on Western Ghats highway',
    caption: 'Illustrative tourist bus class for weddings, corporate events, and institutional tours.',
  },
  {
    id: 'gal-luxury',
    src: assetUrl('images/fleet-luxury.webp'),
    title: 'Executive & Luxury Fleet Class',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Illustrative luxury executive sedan category arranged on enquiry in Mysuru',
    caption: 'Illustrative executive sedan category arranged with uniformed chauffeurs on request.',
  },
  {
    id: 'gal-driver',
    src: assetUrl('images/driver-service.webp'),
    title: 'Professional Chauffeur Services',
    category: 'Fleet Classes & Chauffeurs',
    alt: 'Courteous uniformed driver opening passenger car door',
    caption: 'Dedicated drivers for TC Travels bookings and customer-owned cars in Mysuru.',
  },
  {
    id: 'gal-coorg',
    src: assetUrl('images/dest-coorg-hills.webp'),
    title: 'Coorg Coffee Estates & Mist',
    category: 'Hills & Nature',
    alt: 'Sunrise mist over Coorg coffee plantations in Karnataka',
    caption: 'Scenic Western Ghats hill drives to Madikeri, Abbey Falls, and Wayanad.',
  },
  {
    id: 'gal-ooty',
    src: assetUrl('images/dest-ooty-kerala.webp'),
    title: 'Ooty & Munnar Tea Valleys',
    category: 'Hills & Nature',
    alt: 'Emerald tea plantations in Ooty and Munnar Nilgiri hills',
    caption: 'Honeymoon and family mountain escapes across Nilgiris and Kerala.',
  },
  {
    id: 'gal-kudremukh',
    src: assetUrl('images/dest-trekking.webp'),
    title: 'Kudremukh & Tadiandamol Peaks',
    category: 'Heritage & Treks',
    alt: 'Golden hour mountain ridges and shola grasslands in Kudremukh Karnataka',
    caption: 'Weekend trekking trailhead transfers across Chikmagalur and Kodagu.',
  },
  {
    id: 'gal-heritage',
    src: assetUrl('images/dest-temple.webp'),
    title: 'Mysuru Royal & Spiritual Circuits',
    category: 'Heritage & Treks',
    alt: 'Illuminated Mysuru heritage skyline for spiritual and cultural tours',
    caption: 'Mysuru temple circuits, Srirangapatna, Tirupati, and Dharmasthala trips.',
  },
];

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Fleet Classes & Chauffeurs',
  'Hills & Nature',
  'Heritage & Treks',
];

export function GalleryPage() {
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const items =
    filter === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <>
      <SeoHead path="/gallery" />

      <section className="bg-[#32135B] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D6AF62] mb-2">
            Illustrative Vehicle Classes &amp; South India Destinations
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">Travel Gallery</h1>
          <p className="text-[#EFE8F8] max-w-2xl text-sm sm:text-base leading-relaxed">
            Preview our chauffeur-driven vehicle classes and popular destinations across Mysuru,
            Coorg, Ooty, Wayanad, Munnar, and Karnataka’s Western Ghats.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#32135B] text-white'
                  : 'bg-white border border-slate-200 text-[#1F2937] hover:bg-[#EFE8F8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                  {photo.category}
                </span>
                <h2 className="font-display text-lg font-bold text-[#1F2937] mt-0.5">
                  {photo.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[16/9] bg-slate-900">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-slate-950 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                  {activePhoto.category}
                </span>
                <h3 className="font-display text-xl font-bold text-[#1F2937]">{activePhoto.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{activePhoto.caption}</p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  buildWhatsAppMessage({
                    travelType: 'Gallery Trip Enquiry',
                    destination: activePhoto.title,
                    pickupLocation: 'Mysuru',
                    driverRequired: 'Included (No Self-Drive)',
                  }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'gallery_lightbox' })}
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-4 py-2.5 rounded-xl text-sm shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
