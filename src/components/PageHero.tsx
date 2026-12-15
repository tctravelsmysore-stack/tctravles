import { photo } from '../utils/assets';
import { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
  /** Shown next to the text with no colour overlay, so the photo stays clear. */
  image?: { src: string; alt: string };
}

export function PageHero({ eyebrow, title, children, image }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-b from-[#EFE8F8] to-[#FAF8F5]">
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${
          image ? 'grid grid-cols-1 lg:grid-cols-2 gap-8 items-center' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#6D28D9] mb-2">{eyebrow}</p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-[#32135B] mb-4">{title}</h1>
          <div className="text-slate-700 text-base leading-relaxed">{children}</div>
        </div>
        {image && (
          <img
            {...photo(image.src, '(min-width: 1024px) 50vw, 100vw')}
            alt={image.alt}
            width={1200}
            height={750}
            className="w-full aspect-[16/10] object-cover rounded-2xl shadow-lg"
          />
        )}
      </div>
    </section>
  );
}
