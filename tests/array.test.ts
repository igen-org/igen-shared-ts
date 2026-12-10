import { describe, expect, it } from 'vitest';

import {
    chunk,
    combine,
    compact,
    count,
    createMatrix,
    difference,
    flatten,
    groupBy,
    insertBetweenAll,
    intersection,
    isEmpty,
    last,
    partition,
    range,
    sortedBy,
    toArray,
    unique,
    uniqueBy,
    without,
    withoutAll,
    zip,
} from '../src/utils/array.js';

describe('array utilities', () => {
    it('unique keeps only first occurrence of each element', () => {
        expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    });

    it('isEmpty only returns true for defined empty arrays', () => {
        expect(isEmpty([])).toBe(true);
        expect(isEmpty([1])).toBe(false);
        expect(isEmpty(undefined)).toBe(false);
    });

    it('without removes all occurrences of a single value', () => {
        expect(without([1, 2, 1, 3], 1)).toEqual([2, 3]);
    });

    it('withoutAll removes every element contained in the provided list', () => {
        expect(withoutAll([1, 2, 3, 4], [1, 4])).toEqual([2, 3]);
    });

    it('intersection returns only the elements present in both arrays', () => {
        expect(intersection(['a', 'b', 'c'], ['b', 'c', 'd'])).toEqual(['b', 'c']);
    });

    it('difference returns only elements exclusive to the first array', () => {
        expect(difference(['a', 'b', 'c'], ['b'])).toEqual(['a', 'c']);
    });

    it('compact removes nullish values', () => {
        expect(compact([1, null, 2, undefined, 3])).toEqual([1, 2, 3]);
    });

    it('chunk splits arrays into equally sized groups', () => {
        expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });

    it('chunk throws when size is not greater than zero', () => {
        expect(() => chunk([1, 2], 0)).toThrow(/chunk size/);
    });

    it('groupBy aggregates items under derived keys', () => {
        const grouped = groupBy(['ant', 'bear', 'bee'], (value) => value[0]!);
        expect(grouped).toEqual({
            a: ['ant'],
            b: ['bear', 'bee'],
        });
    });

    it('partition splits arrays into truthy and falsy buckets', () => {
        const [even, odd] = partition([1, 2, 3, 4], (value) => value % 2 === 0);
        expect(even).toEqual([2, 4]);
        expect(odd).toEqual([1, 3]);
    });

    it('count returns how many items satisfy the predicate', () => {
        expect(count([1, 2, 3, 4, 5], (value) => value > 3)).toBe(2);
        expect(count(['a', 'b', 'c'], (value) => value === 'z')).toBe(0);
    });

    it('range builds sequences respecting direction and step', () => {
        expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
        expect(range(5, 0, 2)).toEqual([5, 3, 1]);
        expect(() => range(0, 3, 0)).toThrow(/step/);
    });

    it('flatten collapses a single nested level', () => {
        expect(flatten([[1, 2], [], [3]])).toEqual([1, 2, 3]);
    });

    it('zip pairs elements using the shortest array length', () => {
        expect(zip([1, 2, 3], ['a', 'b'])).toEqual([
            [1, 'a'],
            [2, 'b'],
        ]);
    });
});

describe('array utilities (collection helpers)', () => {
    it('toArray wraps single values and returns arrays as-is', () => {
        const arr = [1, 2];
        expect(toArray(arr)).toBe(arr);
        expect(toArray(3)).toEqual([3]);
    });

    it('createMatrix builds rows x cols filled with undefined by default', () => {
        expect(createMatrix(2, 3)).toEqual([
            [undefined, undefined, undefined],
            [undefined, undefined, undefined],
        ]);
        expect(createMatrix(0, 3)).toEqual([]);
    });

    it('createMatrix calls fill once per cell so objects are not shared', () => {
        const matrix = createMatrix(2, 2, (row, col) => ({ row, col }));
        expect(matrix[1]![0]).toEqual({ row: 1, col: 0 });
        expect(matrix[0]![0]).not.toBe(matrix[0]![1]);
    });

    it('createMatrix rejects negative or fractional sizes', () => {
        expect(() => createMatrix(-1, 2)).toThrow(/rows/);
        expect(() => createMatrix(2, 1.5)).toThrow(/cols/);
    });

    it('uniqueBy keeps the first item per key, by property or function', () => {
        const items = [
            { id: 1, name: 'a' },
            { id: 2, name: 'b' },
            { id: 1, name: 'c' },
        ];
        expect(uniqueBy(items, 'id').map((item) => item.name)).toEqual(['a', 'b']);
        expect(uniqueBy(['apple', 'avocado', 'banana'], (value) => value[0])).toEqual(['apple', 'banana']);
    });

    it('sortedBy returns a sorted copy without mutating the input', () => {
        const input = [{ n: 3 }, { n: 1 }, { n: 2 }];
        const result = sortedBy(input, (item) => item.n);
        expect(result.map((item) => item.n)).toEqual([1, 2, 3]);
        expect(input.map((item) => item.n)).toEqual([3, 1, 2]);
        expect(sortedBy(input, (item) => item.n, 'desc').map((item) => item.n)).toEqual([3, 2, 1]);
    });

    it('sortedBy handles strings, dates and custom comparators', () => {
        expect(sortedBy(['b', 'a', 'c'], (value) => value)).toEqual(['a', 'b', 'c']);
        const dates = [new Date(2024, 1, 1), new Date(2023, 1, 1)];
        expect(sortedBy(dates, (value) => value)[0]).toBe(dates[1]);
        expect(
            sortedBy(
                ['aa', 'b', 'ccc'],
                (value) => value,
                'asc',
                (a, b) => b.length - a.length,
            ),
        ).toEqual(['ccc', 'aa', 'b']);
    });

    it('sortedBy keeps nullish values last in both directions', () => {
        const values = [2, null, 1, undefined, 3];
        expect(sortedBy(values, (value) => value)).toEqual([1, 2, 3, null, undefined]);
        expect(sortedBy(values, (value) => value, 'desc')).toEqual([3, 2, 1, null, undefined]);
    });

    it('insertBetweenAll places the separator between items only', () => {
        expect(insertBetweenAll([1, 2, 3], 0)).toEqual([1, 0, 2, 0, 3]);
        expect(insertBetweenAll([1], 0)).toEqual([1]);
        expect(insertBetweenAll([], 0)).toEqual([]);
    });

    it('last returns the final item or undefined', () => {
        expect(last([1, 2, 3])).toBe(3);
        expect(last([])).toBeUndefined();
    });

    it('combine builds the cartesian product without repeated pairs', () => {
        expect(combine([1, 2], ['a', 'b'])).toEqual([
            [1, 'a'],
            [1, 'b'],
            [2, 'a'],
            [2, 'b'],
        ]);
        expect(combine([1, 1], ['a'])).toEqual([[1, 'a']]);
        expect(combine([], ['a'])).toEqual([]);
    });
});
