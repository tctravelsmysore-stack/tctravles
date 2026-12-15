import { Bus, Car } from 'lucide-react';
import { VehicleCategoryItem } from '../data/vehicles';
import { photo } from '../utils/assets';

/** The vehicle's photo, or a plain panel when we have no photo of that exact model. */
export function VehicleImage({ vehicle }: { vehicle: VehicleCategoryItem }) {
  if (!vehicle.image) {
    const Icon = vehicle.sectionGroup === 'Cars' ? Car : Bus;
    return (
      <div className="w-full aspect-[16/10] bg-[#EFE8F8] flex items-center justify-center" aria-hidden="true">
        <Icon className="w-16 h-16 text-[#6D28D9]/60" strokeWidth={1.25} />
      </div>
    );
  }
  return (
    <img
      {...photo(vehicle.image, '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw')}
      alt={vehicle.imageAlt}
      width={1200}
      height={750}
      loading="lazy"
      decoding="async"
      className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500"
    />
  );
}
