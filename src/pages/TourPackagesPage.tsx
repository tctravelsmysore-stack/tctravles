import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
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

      <section className="bg-[#0F3D3E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
              Mysore &amp; South India Holiday Packages
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">Tour Packages</h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Explore Temple &amp; Spiritual Tours, Honeymoon Packages, Mountain &amp; Hill Station
              Trips, Trekking &amp; Adventure Trips, and Family Holidays starting from Mysore.
            </p>
          </div>
          <Link
            to="/custom-trip-planner"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-3 rounded-xl text-sm shrink-0 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Create Custom Travel Package
          </Link>
        </div>
      </section>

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
                ? 'bg-[#0F3D3E] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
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
                    ? 'bg-[#0F3D3E] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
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
            defaultTravelType="Tour Package"
            defaultDestination={selectedPackage?.destination || ''}
            defaultPackageName={selectedPackage?.title || ''}
            leadSource="Tour Packages Page"
            heading={
              selectedPackage
                ? `Enquire: ${selectedPackage.title}`
                : 'Request a Tour Package Quotation'
            }
            subheading="All durations, sightseeing stops, and vehicle options can be customized to your dates."
          />
        </div>
      </section>
    </>
  );
}

