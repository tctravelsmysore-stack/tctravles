import { describe, expect, it } from 'vitest';
import { estimateFare } from './tripDetails';

describe('estimateFare', () => {
  const crysta = { ratePerKm: 19, driverPerDay: 450 };

  it('charges the daily minimum on short trips', () => {
    expect(estimateFare(crysta, { place: 'Coorg', oneWayKm: 120, days: 1 })).toBe(300 * 19 + 450);
  });

  it('charges the real km when they are more than the minimum', () => {
    expect(estimateFare(crysta, { place: 'Far', oneWayKm: 400, days: 2 })).toBe(800 * 19 + 900);
  });
});
