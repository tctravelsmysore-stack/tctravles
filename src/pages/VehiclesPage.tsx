import { useState } from 'react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { assetUrl } from '../utils/assets';
import { VehicleCard } from '../components/VehicleCard';
import { KmGuide } from '../components/KmGuide';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import {
  VEHICLE_CATEGORIES,
  VEHICLE_SECTION_GROUPS,
  VehicleSectionGroup,
} from '../data/vehicles';

export function VehiclesPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | VehicleSectionGroup>('All');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');

  const visibleGroups =
    activeFilter === 'All'
      ? VEHICLE_SECTION_GROUPS
      : VEHICLE_SECTION_GROUPS.filter((g) => g === activeFilter);

  const handleSelectVehicle = (vehicleName: string) => {
    setSelectedVehicle(vehicleName);
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead path="/vehicles" />

      <PageHero
        eyebrow="Every vehicle comes with a driver"
        title="Cars, Vans and Buses for Rent in Mysore"
        image={{ src: assetUrl('images/fleet-innova-crysta.webp'), alt: 'White Innova Crysta for hire with driver in Mysore' }}
      >
        <p>Pick a vehicle, send your number, and we will call you with availability and the price.</p>
      </PageHero>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter vehicle groups">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'All'}
            onClick={() => setActiveFilter('All')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeFilter === 'All'
                ? 'bg-[#32135B] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-[#1F2937] hover:bg-[#EFE8F8]'
            }`}
          >
            All vehicles
          </button>
          {VEHICLE_SECTION_GROUPS.map((group) => {
            const active = activeFilter === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(group)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#32135B] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-[#1F2937] hover:bg-[#EFE8F8]'
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Organized Sections */}
        <div className="space-y-12 mb-16">
          {visibleGroups.map((group) => {
            const items = VEHICLE_CATEGORIES.filter((v) => v.sectionGroup === group);
            return (
              <div key={group}>
                <h2 className="font-display text-2xl font-bold text-[#32135B] mb-5 pb-2 border-b border-[#EFE8F8]">
                  {group}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      onSelectForEnquiry={handleSelectVehicle}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-14">
          <KmGuide />
        </div>

        {/* Fleet & Pricing Transparency Note */}
        <div className="max-w-4xl mx-auto mb-10 rounded-2xl bg-[#EFE8F8]/70 border border-[#6D28D9]/20 p-5 text-sm text-[#1F2937]">
          Every vehicle comes with a driver; we do not rent self-drive cars. Pictures are for
          illustration; the actual vehicle and colour may differ. Luggage space is a rough guide. We confirm availability and the full price before you book.
        </div>

        <div className="max-w-4xl mx-auto">
          <BookingEnquiryForm
            defaultServiceMode="vehicle_with_driver"
            defaultTravelType="Vehicle with Driver — Outstation Trip"
            defaultVehicleType={selectedVehicle}
            leadSource="Vehicle Rentals Page"
            heading={selectedVehicle ? `Get a Quote: ${selectedVehicle}` : 'Get a Vehicle Quote'}
          />
        </div>
      </section>
    </>
  );
}
