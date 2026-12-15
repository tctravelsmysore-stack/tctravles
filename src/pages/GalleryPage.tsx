import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { assetUrl, photo as photoProps } from '../utils/assets';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Vehicles' | 'Hills and Nature' | 'Temples and Cities';
  alt: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-swift',
    src: assetUrl('images/fleet-swift.webp'),
    title: 'Swift (4 Seater)',
    category: 'Vehicles',
    alt: 'White Swift car',
  },
  {
    id: 'gal-etios',
    src: assetUrl('images/fleet-etios.webp'),
    title: 'Etios (4 Seater)',
    category: 'Vehicles',
    alt: 'White Toyota Etios',
  },
  {
    id: 'gal-innova',
    src: assetUrl('images/fleet-innova.webp'),
    title: 'Innova (7 Seater)',
    category: 'Vehicles',
    alt: 'Silver Toyota Innova, 7 seater with driver',
  },
  {
    id: 'gal-innova-crysta',
    src: assetUrl('images/fleet-innova-crysta.webp'),
    title: 'Innova Crysta (7 Seater)',
    category: 'Vehicles',
    alt: 'White Toyota Innova Crysta, 7 seater with driver',
  },
  {
    id: 'gal-ertiga',
    src: assetUrl('images/fleet-ertiga.webp'),
    title: 'Ertiga (7 Seater)',
    category: 'Vehicles',
    alt: 'Silver Ertiga car',
  },
  {
    id: 'gal-tavera',
    src: assetUrl('images/fleet-tavera.webp'),
    title: 'Tavera (7 Seater)',
    category: 'Vehicles',
    alt: 'White Chevrolet Tavera, 7 seater with driver',
  },
  {
    id: 'gal-tempo',
    src: assetUrl('images/fleet-tempo.webp'),
    title: 'Tempo Traveller (13 Seater)',
    category: 'Vehicles',
    alt: 'White 13 seater Tempo Traveller with driver',
  },
  {
    id: 'gal-urbania',
    src: assetUrl('images/fleet-urbania.webp'),
    title: 'Force Urbania (10, 13 or 17 Seater)',
    category: 'Vehicles',
    alt: 'White Force Urbania van',
  },
  {
    id: 'gal-bus-20',
    src: assetUrl('images/fleet-bus-20.webp'),
    title: 'Bus (20 Seater)',
    category: 'Vehicles',
    alt: 'White 20 seater mini bus',
  },
  {
    id: 'gal-bus-24',
    src: assetUrl('images/fleet-bus-24.webp'),
    title: 'Bus (24 Seater)',
    category: 'Vehicles',
    alt: 'White 24 seater bus',
  },
  {
    id: 'gal-bus-50',
    src: assetUrl('images/fleet-bus-50.webp'),
    title: 'Bus (50 Seater)',
    category: 'Vehicles',
    alt: 'White 50 seater tourist coach',
  },
  {
    id: 'gal-palace',
    src: assetUrl('images/dest-temple.webp'),
    title: 'Mysore Palace',
    category: 'Temples and Cities',
    alt: 'Mysore Palace at sunset',
  },
  {
    id: 'gal-chamundi',
    src: assetUrl('images/place-chamundi.webp'),
    title: 'Mysore temples',
    category: 'Temples and Cities',
    alt: 'Temple tower and gardens in Mysore',
  },
  {
    id: 'gal-coorg',
    src: assetUrl('images/place-coorg.webp'),
    title: 'Abbey Falls, Coorg',
    category: 'Hills and Nature',
    alt: 'Abbey Falls near Madikeri in Coorg',
  },
  {
    id: 'gal-ooty',
    src: assetUrl('images/place-ooty.webp'),
    title: 'Tea gardens, Ooty',
    category: 'Hills and Nature',
    alt: 'Rows of tea bushes near Ooty in the Nilgiris',
  },
  {
    id: 'gal-wayanad',
    src: assetUrl('images/place-wayanad.webp'),
    title: 'Wayanad',
    category: 'Hills and Nature',
    alt: 'Tea plantation in the Wayanad hills',
  },
  {
    id: 'gal-munnar',
    src: assetUrl('images/place-munnar.webp'),
    title: 'Munnar',
    category: 'Hills and Nature',
    alt: 'Green tea gardens in Munnar',
  },
  {
    id: 'gal-chikmagalur',
    src: assetUrl('images/place-chikmagalur.webp'),
    title: 'Mullayanagiri, Chikmagalur',
    category: 'Hills and Nature',
    alt: 'Mullayanagiri hills in Chikmagalur',
  },
  {
    id: 'gal-kudremukh',
    src: assetUrl('images/place-kudremukh.webp'),
    title: 'Kudremukh',
    category: 'Hills and Nature',
    alt: 'Grassy Kudremukh hills in the Western Ghats',
  },
  {
    id: 'gal-tadiandamol',
    src: assetUrl('images/place-tadiandamol.webp'),
    title: 'Tadiandamol, Coorg',
    category: 'Hills and Nature',
    alt: 'View from the top of Tadiandamol in Coorg',
  },
  {
    id: 'gal-tirupati',
    src: assetUrl('images/place-tirupati.webp'),
    title: 'Tirumala, Tirupati',
    category: 'Temples and Cities',
    alt: 'Tirumala Venkateswara temple entrance',
  },
  {
    id: 'gal-belur',
    src: assetUrl('images/place-belur.webp'),
    title: 'Belur Temple',
    category: 'Temples and Cities',
    alt: 'Chennakeshava Temple at Belur',
  },
  {
    id: 'gal-bangalore',
    src: assetUrl('images/place-bangalore.webp'),
    title: 'Vidhana Soudha, Bangalore',
    category: 'Temples and Cities',
    alt: 'Vidhana Soudha in Bangalore',
  },
];

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Vehicles',
  'Hills and Nature',
  'Temples and Cities',
];

export function GalleryPage() {
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const items =
    filter === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <>
      <SeoHead path="/gallery" />

      <PageHero eyebrow="Vehicles and destinations" title="Travel Gallery">
        <p>The kinds of vehicles we arrange, and the places our customers visit most.</p>
      </PageHero>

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
                  {...photoProps(photo.src, '(min-width: 1024px) 25vw, 100vw')}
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
