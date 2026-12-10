"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.combine = exports.last = exports.insertBetweenAll = exports.sortedBy = exports.uniqueBy = exports.toArray = exports.count = exports.flatten = exports.range = exports.zip = exports.partition = exports.groupBy = exports.chunk = exports.difference = exports.intersection = exports.compact = exports.withoutAll = exports.without = exports.isEmpty = exports.unique = void 0;
exports.createMatrix = createMatrix;
const std_js_1 = require("./std.js");
/**
 * Returns a new array containing only the first occurrence of each item in insertion order.
 */
const unique = (array) => Array.from(new Set(array));
exports.unique = unique;
/**
 * Checks if an array exists and has no elements.
 */
const isEmpty = (array) => (0, std_js_1.isDefined)(array) && array.length === 0;
exports.isEmpty = isEmpty;
/**
 * Creates a new array without every occurrence of the provided value.
 */
const without = (array, value) => array.filter((item) => item !== value);
exports.without = without;
/**
 * Creates a new array filtering out every value present in the provided list.
 */
const withoutAll = (array, values) => array.filter((item) => !values.includes(item));
exports.withoutAll = withoutAll;
/**
 * Returns a new array excluding null and undefined values.
 */
const compact = (array) => array.filter(std_js_1.isDefined);
exports.compact = compact;
/**
 * Returns the elements shared between both arrays.
 */
const intersection = (a, b) => a.filter((item) => b.includes(item));
exports.intersection = intersection;
/**
 * Returns the elements that are present in the first array but not the second.
 */
const difference = (a, b) => a.filter((item) => !b.includes(item));
exports.difference = difference;
/**
 * Splits an array into equally sized chunks.
 * @throws Error when size is not greater than zero.
 */
const chunk = (array, size) => {
    if (size <= 0) {
        throw new Error('chunk size must be greater than 0');
    }
    const result = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
};
exports.chunk = chunk;
/**
 * Groups items by a derived key produced by `keyFn`.
 */
const groupBy = (array, keyFn) => {
    return array.reduce((acc, item) => {
        const key = keyFn(item);
        if (!(0, std_js_1.isDefined)(acc[key])) {
            acc[key] = [];
        }
        acc[key].push(item);
        return acc;
    }, {});
};
exports.groupBy = groupBy;
/**
 * Splits an array in two lists according to predicate truthiness.
 * @returns A tuple with items passing the predicate and the remaining items.
 */
const partition = (array, predicate) => {
    const truthy = [];
    const falsy = [];
    for (const item of array) {
        if (predicate(item)) {
            truthy.push(item);
        }
        else {
            falsy.push(item);
        }
    }
    return [truthy, falsy];
};
exports.partition = partition;
/**
 * Combines two arrays into a list of tuples with matching indexes.
 */
const zip = (a, b) => {
    const length = Math.min(a.length, b.length);
    const result = [];
    for (let i = 0; i < length; i += 1) {
        result.push([a[i], b[i]]);
    }
    return result;
};
exports.zip = zip;
/**
 * Builds an array of numbers from start (inclusive) to end (exclusive).
 * @throws Error when step is zero.
 */
const range = (start, end, step = 1) => {
    if (step === 0) {
        throw new Error('range step must not be zero');
    }
    const result = [];
    const ascending = end >= start;
    const normalizedStep = ascending ? Math.abs(step) : -Math.abs(step);
    for (let value = start; ascending ? value < end : value > end; value += normalizedStep) {
        result.push(value);
    }
    return result;
};
exports.range = range;
/**
 * Flattens a single level of nesting.
 */
const flatten = (array) => array.reduce((acc, current) => acc.concat(current), []);
exports.flatten = flatten;
/**
 * Counts the number of items matching the predicate.
 */
const count = (array, predicate) => array.filter(predicate).length;
exports.count = count;
/**
 * Wraps a single value in an array, returning arrays untouched.
 */
const toArray = (value) => (Array.isArray(value) ? value : [value]);
exports.toArray = toArray;
const assertDimension = (value, name) => {
    if (!Number.isInteger(value) || value < 0) {
        throw new Error(`${name} must be a non-negative integer`);
    }
};
function createMatrix(rows, cols, fill) {
    assertDimension(rows, 'rows');
    assertDimension(cols, 'cols');
    return Array.from({ length: rows }, (_, row) => Array.from({ length: cols }, (_, col) => fill?.(row, col)));
}
/**
 * Returns the first item for each distinct key, preserving order.
 * The key is either a property name or a function deriving it from the item.
 */
const uniqueBy = (array, key) => {
    const keyOf = typeof key === 'function' ? key : (item) => item[key];
    const seen = new Set();
    const result = [];
    for (const item of array) {
        const derived = keyOf(item);
        if (!seen.has(derived)) {
            seen.add(derived);
            result.push(item);
        }
    }
    return result;
};
exports.uniqueBy = uniqueBy;
const defaultCompare = (a, b) => {
    if (typeof a === 'number' && typeof b === 'number')
        return a - b;
    if (typeof a === 'bigint' && typeof b === 'bigint')
        return a < b ? -1 : a > b ? 1 : 0;
    if (typeof a === 'boolean' && typeof b === 'boolean')
        return Number(a) - Number(b);
    if (a instanceof Date && b instanceof Date)
        return a.getTime() - b.getTime();
    return String(a).localeCompare(String(b));
};
/**
 * Returns a sorted copy of the array ordered by the selected value, without mutating the input.
 * The default comparison handles numbers, bigints, booleans and dates natively and compares anything
 * else with `localeCompare`. Nullish selected values always go last, in either direction.
 */
const sortedBy = (array, selector, direction = 'asc', compare = defaultCompare) => {
    const sign = direction === 'asc' ? 1 : -1;
    return array
        .map((item) => ({ item, value: selector(item) }))
        .sort((a, b) => {
        const aMissing = !(0, std_js_1.isDefined)(a.value);
        const bMissing = !(0, std_js_1.isDefined)(b.value);
        if (aMissing || bMissing) {
            return Number(aMissing) - Number(bMissing);
        }
        return sign * compare(a.value, b.value);
    })
        .map(({ item }) => item);
};
exports.sortedBy = sortedBy;
/**
 * Returns a new array with `separator` inserted between every pair of items.
 */
const insertBetweenAll = (array, separator) => {
    return array.flatMap((item, index) => (index === 0 ? [item] : [separator, item]));
};
exports.insertBetweenAll = insertBetweenAll;
/**
 * Returns the last item, or `undefined` for an empty array.
 */
const last = (array) => array[array.length - 1];
exports.last = last;
/**
 * Cartesian product of two arrays as `[a, b]` tuples, in input order.
 * Pairs repeated because of duplicate inputs (compared with `===`) appear only once.
 */
const combine = (a, b) => {
    const uniqueB = (0, exports.unique)([...b]);
    return (0, exports.unique)([...a]).flatMap((itemA) => uniqueB.map((itemB) => [itemA, itemB]));
};
exports.combine = combine;
//# sourceMappingURL=array.js.map