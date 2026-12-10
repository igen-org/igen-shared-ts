import type { Transformer } from '../types.js';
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
export declare const filterKeys: <K, V>(map: ReadonlyMap<K, V>, keys: readonly K[], options?: FilterKeysOptions<K>) => Map<K, V>;
//# sourceMappingURL=map.d.ts.map