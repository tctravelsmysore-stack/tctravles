import { useId, useState } from 'react';
import { estimateFare, KM_PER_DAY, TRIP_DISTANCES } from '../data/tripDetails';
import { VEHICLE_CATEGORIES } from '../data/vehicles';

const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const CHARGES = [
  { name: 'More km than the minimum', text: 'You pay for the extra km at the same per km rate.' },
  { name: 'Driver allowance', text: 'A fixed amount for each day. It is already added in the estimates here.' },
  { name: 'Toll and parking', text: 'Extra. The amount depends on your route.' },
  { name: 'State permit', text: 'Extra, when the trip goes outside Karnataka, such as to Ooty, Wayanad or Tirupati.' },
];

interface KmGuideProps {
  /** Vehicle shown first; visitors can change it. */
  vehicleId?: string;
}

/** Shows what common trips cost and how the daily minimum km works. */
export function KmGuide({ vehicleId = 'innova-crysta' }: KmGuideProps) {
  const [selectedId, setSelectedId] = useState(vehicleId);
  const selectId = useId();
  const vehicle = VEHICLE_CATEGORIES.find((v) => v.id === selectedId) ?? VEHICLE_CATEGORIES[0];
  const example = TRIP_DISTANCES.find((t) => t.place === 'Coorg') ?? TRIP_DISTANCES[0];

  return (
    <div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#32135B]">What will my trip cost?</h2>
      <p className="text-slate-700 leading-relaxed mt-3 max-w-prose">
        Outstation trips are charged for at least {KM_PER_DAY} km a day, plus a daily driver allowance.
        Choose a vehicle to see the estimated fare.
      </p>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mt-6 items-start">
        <div>
          <label htmlFor={selectId} className="block font-bold text-[#1F2937] mb-1.5">
            Vehicle
          </label>
          <select
            id={selectId}
            value={vehicle.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-[#1F2937] font-semibold"
          >
            {VEHICLE_CATEGORIES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.categoryName}: {rupees(v.ratePerKm)} per km
              </option>
            ))}
          </select>

          <table className="w-full text-left text-sm sm:text-base mt-4">
            <thead>
              <tr className="border-b-2 border-[#32135B]/20 text-sm text-slate-600">
                <th scope="col" className="py-2 pr-2 font-semibold">Mysore to</th>
                <th scope="col" className="py-2 pr-2 font-semibold">Both ways</th>
                <th scope="col" className="py-2 pr-2 font-semibold">Days</th>
                <th scope="col" className="py-2 font-semibold text-right">Estimate</th>
              </tr>
            </thead>
            <tbody>
              {TRIP_DISTANCES.map((trip) => (
                <tr key={trip.place} className="border-b border-slate-200 text-[#1F2937]">
                  <th scope="row" className="py-2.5 pr-2 font-bold">{trip.place}</th>
                  <td className="py-2.5 pr-2">{trip.oneWayKm * 2} km</td>
                  <td className="py-2.5 pr-2">{trip.days}</td>
                  <td className="py-2.5 text-right font-bold text-[#32135B]">{rupees(estimateFare(vehicle, trip))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-slate-600 mt-3">
            Estimates only. Distances are approximate, and sightseeing adds more km. We confirm the final price
            before you book.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#1F2937] mb-2">How we count it</h3>
          <p className="text-slate-700 leading-relaxed">
            {example.place} in {example.days} day by {vehicle.categoryName}: {KM_PER_DAY} km ×{' '}
            {rupees(vehicle.ratePerKm)} = {rupees(KM_PER_DAY * vehicle.ratePerKm)}, plus driver allowance{' '}
            {rupees(vehicle.driverPerDay)}. Total{' '}
            <strong className="text-[#32135B]">{rupees(estimateFare(vehicle, example))}</strong>.
          </p>
          <dl className="space-y-3 mt-5">
            {CHARGES.map((charge) => (
              <div key={charge.name}>
                <dt className="font-bold text-[#1F2937]">{charge.name}</dt>
                <dd className="text-slate-700 leading-relaxed">{charge.text}</dd>
              </div>
            ))}
          </dl>
          <p className="text-slate-700 leading-relaxed mt-5">
            Only going around Mysore or to the airport? Tell us the places and timing, and we will quote for
            that trip.
          </p>
        </div>
      </div>
    </div>
  );
}
