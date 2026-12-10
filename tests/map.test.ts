import { describe, expect, it } from 'vitest';

import { filterKeys } from '../src/utils/map.js';

describe('map utilities', () => {
    const map = new Map([
        ['a', 1],
        ['b', 2],
        ['c', 3],
    ]);

    it('filterKeys keeps only the requested keys and returns a new map', () => {
        const result = filterKeys(map, ['a', 'c', 'z']);
        expect([...result]).toEqual([
            ['a', 1],
            ['c', 3],
        ]);
        expect(result).not.toBe(map);
        expect(map.size).toBe(3);
    });

    it('filterKeys matches object keys through keyFn', () => {
        type Point = { x: number; y: number };
        const toKey = (point: Point): string => `${point.x},${point.y}`;
        const points = new Map<Point, string>([
            [{ x: 0, y: 0 }, 'origin'],
            [{ x: 1, y: 1 }, 'diagonal'],
        ]);
        const result = filterKeys(points, [{ x: 1, y: 1 }], { keyFn: toKey });
        expect([...result.values()]).toEqual(['diagonal']);
    });

    it('filterKeys uses the comparator when provided', () => {
        const result = filterKeys(map, ['A'], { comparator: (filterKey, mapKey) => filterKey.toLowerCase() === mapKey });
        expect([...result.keys()]).toEqual(['a']);
    });
});
