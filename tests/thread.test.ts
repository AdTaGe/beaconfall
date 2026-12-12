import { describe, it, expect } from 'vitest';
import { polyline } from '../src/lib/thread';

describe('polyline', () => {
  const p = polyline([{ x: 30, y: 0 }, { x: 0, y: 40 }, { x: 0, y: 140 }]);
  it('builds path data', () => expect(p.d).toBe('M30,0L0,40L0,140'));
  it('measures cumulative length', () => expect(p.at).toEqual([0, 50, 150]));
  it('total is the last length', () => expect(p.total).toBe(150));
  it('single point has zero length', () => expect(polyline([{ x: 1, y: 2 }]).total).toBe(0));
});
