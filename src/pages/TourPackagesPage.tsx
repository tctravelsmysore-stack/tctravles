import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { assetUrl } from '../utils/assets';
import { PackageCard } from '../components/PackageCard';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import {
  PACKAGE_CATEGORIES,
  PackageCategory,
  TOUR_PACKAGES,
  TourPackageItem,
} from '../data/packages';

export function TourPackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PackageCategory>('All');
  const [selectedPackage, setSelectedPackage] = useState<TourPackageItem | null>(null);

  const visiblePackages =
    selectedCategory === 'All'
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((p) => p.category === selectedCategory);

  const handleSelectPackage = (pkg: TourPackageItem) => {
    setSelectedPackage(pkg);
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead path="/tour-packages" />

      <PageHero
        eyebrow="Private trips from Mysore with a driver"
        title="Tour Packages from Mysore"
        image={{ src: assetUrl('images/place-munnar.webp'), alt: 'Green tea gardens in Munnar' }}
      >
        <p>
          Temple tours, honeymoon trips, hill stations, treks and group outings. Pick one you like and
          we will shape it around your dates.
        </p>
        <Link
          to="/custom-trip-planner"
          className="inline-flex items-center gap-2 min-h-[48px] mt-5 rounded-xl bg-[#32135B] hover:bg-[#4C1D95] px-5 py-3 font-bold text-white transition-colors"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          Plan my own trip
        </Link>
      </PageHero>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Tour package categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#32135B] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-[#1F2937] hover:bg-[#EFE8F8]'
            }`}
          >
            All Categories ({TOUR_PACKAGES.length})
          </button>
          {PACKAGE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#32135B] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-[#1F2937] hover:bg-[#EFE8F8]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {visiblePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onSelectForEnquiry={handleSelectPackage} />
          ))}
        </div>

        {/* Integrated Package Enquiry Form */}
        <div className="max-w-4xl mx-auto">
          <BookingEnquiryForm
            defaultServiceMode="vehicle_with_driver"
            defaultTravelType="Vehicle with Driver — Tour Package"
            defaultDestination={selectedPackage?.destination || ''}
            defaultPackageName={selectedPackage?.title || ''}
            leadSource="Tour Packages Page"
            heading={
              selectedPackage
                ? `Get a Quote: ${selectedPackage.title}`
                : 'Get a Tour Package Quote'
            }
          />
        </div>
      </section>
    </>
  );
}
