import type { Transformer } from '../types.js';
import { isDefined } from './std.js';

export type FilterKeysOptions<K> = {
    /**
     * Custom match between a requested key and a map key. Takes precedence over `keyFn`.
     */
    comparator?: (filterKey: K, mapKey: K) => boolean;
    /**
     * Derives a comparable key, e.g. to match object keys by value instead of by reference.
     */
    keyFn?: Transformer<K, PropertyKey>;
};

/**
 * Returns a new Map with only the entries whose key matches one of `keys`.
 * Keys are compared with `SameValueZero` (like `Map` itself), by `keyFn(key)`, or by `comparator`.
 */
export const filterKeys = <K, V>(map: ReadonlyMap<K, V>, keys: readonly K[], options: FilterKeysOptions<K> = {}): Map<K, V> => {
    const { comparator, keyFn } = options;

    let matches: (mapKey: K) => boolean;
    if (isDefined(comparator)) {
        matches = (mapKey) => keys.some((filterKey) => comparator(filterKey, mapKey));
    } else if (isDefined(keyFn)) {
        const derived = new Set(keys.map(keyFn));
        matches = (mapKey) => derived.has(keyFn(mapKey));
    } else {
        const keySet = new Set(keys);
        matches = (mapKey) => keySet.has(mapKey);
    }

    return new Map([...map].filter(([mapKey]) => matches(mapKey)));
};
