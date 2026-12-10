"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterKeys = void 0;
const std_js_1 = require("./std.js");
/**
 * Returns a new Map with only the entries whose key matches one of `keys`.
 * Keys are compared with `SameValueZero` (like `Map` itself), by `keyFn(key)`, or by `comparator`.
 */
const filterKeys = (map, keys, options = {}) => {
    const { comparator, keyFn } = options;
    let matches;
    if ((0, std_js_1.isDefined)(comparator)) {
        matches = (mapKey) => keys.some((filterKey) => comparator(filterKey, mapKey));
    }
    else if ((0, std_js_1.isDefined)(keyFn)) {
        const derived = new Set(keys.map(keyFn));
        matches = (mapKey) => derived.has(keyFn(mapKey));
    }
    else {
        const keySet = new Set(keys);
        matches = (mapKey) => keySet.has(mapKey);
    }
    return new Map([...map].filter(([mapKey]) => matches(mapKey)));
};
exports.filterKeys = filterKeys;
//# sourceMappingURL=map.js.map