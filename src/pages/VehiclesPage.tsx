import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { VehicleCard } from '../components/VehicleCard';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import {
  VEHICLE_CATEGORIES,
  VEHICLE_SECTION_GROUPS,
  VehicleSectionGroup,
} from '../data/vehicles';

export function VehiclesPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | VehicleSectionGroup>('All');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('Innova Crysta');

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

      <section className="bg-[#32135B] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#D6AF62] text-[#1F2937] px-3 py-1 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Every Vehicle Includes a Professional Driver &bull; No Self-Drive Rentals
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Chauffeur-Driven Vehicle Rentals
          </h1>
          <p className="text-[#EFE8F8] max-w-2xl text-sm sm:text-base leading-relaxed">
            Browse cars, SUVs, Innova Crystas, Tempo Travellers, and buses for Mysuru local travel
            and outstation trips. Availability and quotations are confirmed directly upon enquiry.
          </p>
        </div>
      </section>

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
            All Categories ({VEHICLE_CATEGORIES.length})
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

        {/* Fleet & Pricing Transparency Note */}
        <div className="max-w-4xl mx-auto mb-10 rounded-2xl bg-[#EFE8F8]/70 border border-[#6D28D9]/20 p-5 text-sm text-[#1F2937]">
          <strong>Important Fleet &amp; Quotation Policy:</strong> TC Travels does not offer
          self-drive cars—all vehicles are dispatched with an experienced driver. Depending on dates
          and seating needs, vehicles are arranged from our own fleet or verified partner operators.
          Images shown represent vehicle classes; exact quotations and fare breakdowns are confirmed
          on WhatsApp after enquiry.
        </div>

        <div className="max-w-4xl mx-auto">
          <BookingEnquiryForm
            defaultServiceMode="vehicle_with_driver"
            defaultTravelType="Vehicle with Driver — Outstation Trip"
            defaultVehicleType={selectedVehicle}
            leadSource="Vehicle Rentals Page"
            heading="Request a Vehicle Quote"
            subheading="Choose your vehicle category and trip dates to check availability (chauffeur included)."
          />
        </div>
      </section>
    </>
  );
}
