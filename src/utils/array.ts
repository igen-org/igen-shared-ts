import type { MaybeArray, Optional, Predicate, Something, Transformer } from '../types.js';
import { isDefined } from './std.js';

/**
 * Returns a new array containing only the first occurrence of each item in insertion order.
 */
export const unique = <T>(array: T[]): T[] => Array.from(new Set(array));

/**
 * Checks if an array exists and has no elements.
 */
export const isEmpty = <T>(array: Optional<T[]>): boolean => isDefined(array) && array.length === 0;

/**
 * Creates a new array without every occurrence of the provided value.
 */
export const without = <T>(array: T[], value: T): T[] => array.filter((item) => item !== value);

/**
 * Creates a new array filtering out every value present in the provided list.
 */
export const withoutAll = <T>(array: T[], values: T[]): T[] => array.filter((item) => !values.includes(item));

/**
 * Returns a new array excluding null and undefined values.
 */
export const compact = <T>(array: Array<Optional<T>>): T[] => array.filter(isDefined);

/**
 * Returns the elements shared between both arrays.
 */
export const intersection = <T>(a: T[], b: T[]): T[] => a.filter((item) => b.includes(item));

/**
 * Returns the elements that are present in the first array but not the second.
 */
export const difference = <T>(a: T[], b: T[]): T[] => a.filter((item) => !b.includes(item));

/**
 * Splits an array into equally sized chunks.
 * @throws Error when size is not greater than zero.
 */
export const chunk = <T>(array: T[], size: number): T[][] => {
    if (size <= 0) {
        throw new Error('chunk size must be greater than 0');
    }

    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }

    return result;
};

/**
 * Groups items by a derived key produced by `keyFn`.
 */
export const groupBy = <T, K extends PropertyKey>(array: T[], keyFn: Transformer<T, K>): Record<K, T[]> => {
    return array.reduce<Record<K, T[]>>(
        (acc, item) => {
            const key = keyFn(item);
            if (!isDefined(acc[key])) {
                acc[key] = [];
            }
            acc[key].push(item);
            return acc;
        },
        {} as Record<K, T[]>,
    );
};

/**
 * Splits an array in two lists according to predicate truthiness.
 * @returns A tuple with items passing the predicate and the remaining items.
 */
export const partition = <T>(array: T[], predicate: Predicate<T>): [T[], T[]] => {
    const truthy: T[] = [];
    const falsy: T[] = [];

    for (const item of array) {
        if (predicate(item)) {
            truthy.push(item);
        } else {
            falsy.push(item);
        }
    }
    return [truthy, falsy];
};

/**
 * Combines two arrays into a list of tuples with matching indexes.
 */
export const zip = <A, B>(a: A[], b: B[]): Array<[A, B]> => {
    const length = Math.min(a.length, b.length);
    const result: Array<[A, B]> = [];

    for (let i = 0; i < length; i += 1) {
        result.push([a[i]!, b[i]!]);
    }
    return result;
};

/**
 * Builds an array of numbers from start (inclusive) to end (exclusive).
 * @throws Error when step is zero.
 */
export const range = (start: number, end: number, step = 1): number[] => {
    if (step === 0) {
        throw new Error('range step must not be zero');
    }

    const result: number[] = [];
    const ascending = end >= start;
    const normalizedStep = ascending ? Math.abs(step) : -Math.abs(step);

    for (let value = start; ascending ? value < end : value > end; value += normalizedStep) {
        result.push(value);
    }

    return result;
};

/**
 * Flattens a single level of nesting.
 */
export const flatten = <T>(array: T[][]): T[] => array.reduce<T[]>((acc, current) => acc.concat(current), []);

/**
 * Counts the number of items matching the predicate.
 */
export const count = <T>(array: T[], predicate: Predicate<T>): number => array.filter(predicate).length;

/**
 * Wraps a single value in an array, returning arrays untouched.
 */
export const toArray = <T>(value: MaybeArray<T>): T[] => (Array.isArray(value) ? value : [value]);

const assertDimension = (value: number, name: string): void => {
    if (!Number.isInteger(value) || value < 0) {
        throw new Error(`${name} must be a non-negative integer`);
    }
};

/**
 * Creates a `rows x cols` matrix. Without `fill` every cell is `undefined`.
 * `fill` is called once per cell, so object values are never shared between cells.
 * @throws Error when rows or cols is not a non-negative integer.
 */
export function createMatrix<T>(rows: number, cols: number, fill: (row: number, col: number) => T): T[][];
export function createMatrix<T = undefined>(rows: number, cols: number): Array<Array<T | undefined>>;
export function createMatrix<T>(rows: number, cols: number, fill?: (row: number, col: number) => T): Array<Array<T | undefined>> {
    assertDimension(rows, 'rows');
    assertDimension(cols, 'cols');
    return Array.from({ length: rows }, (_, row) => Array.from({ length: cols }, (_, col) => fill?.(row, col)));
}

/**
 * Returns the first item for each distinct key, preserving order.
 * The key is either a property name or a function deriving it from the item.
 */
export const uniqueBy = <T, K>(array: readonly T[], key: keyof T | Transformer<T, K>): T[] => {
    const keyOf = typeof key === 'function' ? key : (item: T): unknown => item[key];
    const seen = new Set<unknown>();
    const result: T[] = [];

    for (const item of array) {
        const derived = keyOf(item);
        if (!seen.has(derived)) {
            seen.add(derived);
            result.push(item);
        }
    }

    return result;
};

export type SortDirection = 'asc' | 'desc';

const defaultCompare = (a: unknown, b: unknown): number => {
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    if (typeof a === 'bigint' && typeof b === 'bigint') return a < b ? -1 : a > b ? 1 : 0;
    if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b);
    if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
    return String(a).localeCompare(String(b));
};

/**
 * Returns a sorted copy of the array ordered by the selected value, without mutating the input.
 * The default comparison handles numbers, bigints, booleans and dates natively and compares anything
 * else with `localeCompare`. Nullish selected values always go last, in either direction.
 */
export const sortedBy = <T, U>(
    array: readonly T[],
    selector: Transformer<T, U>,
    direction: SortDirection = 'asc',
    compare: (a: Something<U>, b: Something<U>) => number = defaultCompare,
): T[] => {
    const sign = direction === 'asc' ? 1 : -1;

    return array
        .map((item) => ({ item, value: selector(item) }))
        .sort((a, b) => {
            const aMissing = !isDefined(a.value);
            const bMissing = !isDefined(b.value);
            if (aMissing || bMissing) {
                return Number(aMissing) - Number(bMissing);
            }
            return sign * compare(a.value as Something<U>, b.value as Something<U>);
        })
        .map(({ item }) => item);
};

/**
 * Returns a new array with `separator` inserted between every pair of items.
 */
export const insertBetweenAll = <T>(array: readonly T[], separator: T): T[] => {
    return array.flatMap((item, index) => (index === 0 ? [item] : [separator, item]));
};

/**
 * Returns the last item, or `undefined` for an empty array.
 */
export const last = <T>(array: readonly T[]): T | undefined => array[array.length - 1];

/**
 * Cartesian product of two arrays as `[a, b]` tuples, in input order.
 * Pairs repeated because of duplicate inputs (compared with `===`) appear only once.
 */
export const combine = <A, B>(a: readonly A[], b: readonly B[]): Array<[A, B]> => {
    const uniqueB = unique([...b]);
    return unique([...a]).flatMap((itemA) => uniqueB.map((itemB): [A, B] => [itemA, itemB]));
};
