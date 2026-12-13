import { useState } from 'react';
import { SeoHead } from '../components/SeoHead';
import { VehicleCard } from '../components/VehicleCard';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { VEHICLE_CATEGORIES, VehicleCategoryItem } from '../data/vehicles';

const FILTER_GROUPS: Array<'All' | VehicleCategoryItem['groupTag']> = [
  'All',
  'Cars & SUVs',
  'Tempo & Vans',
  'Buses & Coaches',
  'Luxury Fleet',
];

export function VehiclesPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | VehicleCategoryItem['groupTag']>('All');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('Innova and Innova Crysta');

  const filtered =
    activeFilter === 'All'
      ? VEHICLE_CATEGORIES
      : VEHICLE_CATEGORIES.filter((v) => v.groupTag === activeFilter);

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

      <section className="bg-[#0F3D3E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
            Car, Tempo Traveller &amp; Bus Rental in Mysore
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Vehicle Rental Services
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Choose from 14 vehicle categories for Mysore local sightseeing, airport transfers,
            family outstation tours, weddings, and group pilgrimages. Availability and tariffs are
            confirmed directly upon enquiry.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter vehicle types">
          {FILTER_GROUPS.map((group) => {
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
                    ? 'bg-[#0F3D3E] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* 14 Vehicle Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filtered.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelectForEnquiry={handleSelectVehicle}
            />
          ))}
        </div>

        {/* Integrated Vehicle Booking Enquiry Form */}
        <div className="max-w-4xl mx-auto">
          <BookingEnquiryForm
            defaultTravelType="Outstation Trip"
            defaultVehicleType={selectedVehicle}
            leadSource="Vehicle Rentals Page"
            heading="Enquire About Vehicle Availability & Tariff"
            subheading="Select your preferred vehicle category and travel dates to receive a confirmed quotation."
          />
        </div>
      </section>
    </>
  );
}

