import type { Optional } from '../types.js';
/**
 * Units supported by the date helpers for shifting, diffing and rounding.
 */
export type DateUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year';
export type DateHelperOptions = {
    /**
     * When true the operations use UTC setters/getters rather than local time.
     */
    utc?: boolean;
    /**
     * Sets which weekday is considered the start of the week (0 = Sunday, 1 = Monday, ... 6 = Saturday).
     * Applies to week-based calculations in startOf/endOf/isSame.
     */
    weekStartsOn?: number;
};
/**
 * Fixed day-first patterns accepted by `parseDate` and `formatDate`.
 * `ddMMyy` is the compact form used inside IDs such as `0038MR-310124`.
 */
export type DateFormat = 'dd/MM/yyyy' | 'dd.MM.yyyy' | 'ddMMyy';
export type DateFormatOptions = Pick<DateHelperOptions, 'utc'>;
/**
 * Formats a date with one of the fixed `DateFormat` patterns, in local time unless `utc` is set.
 */
export declare function formatDate(date: Date | number, format: DateFormat, options?: DateFormatOptions): string;
/**
 * Formats a date using the Intl.DateTimeFormat API helpers.
 */
export declare function formatDate(date: Date | number, locales?: Intl.LocalesArgument, options?: Intl.DateTimeFormatOptions): string;
/**
 * Returns a new Date representing the current instant.
 */
export declare const now: () => Date;
/**
 * Parses a string in one of the fixed `DateFormat` patterns to midnight of that day (local time unless `utc` is set).
 * `ddMMyy` years land in the current century.
 * @returns null when the value is nullish, does not match the pattern exactly, or names an impossible date such as 31/02.
 */
export declare function parseDate(value: Optional<string>, format: DateFormat, options?: DateFormatOptions): Date | null;
/**
 * Parses a date value, treating timezone-less ISO strings as UTC when requested.
 */
export declare function parseDate(value: string | number | Date, options?: DateHelperOptions): Date;
/**
 * Creates a new date shifted by the provided value and unit.
 * @param date Base date, defaults to `now()`.
 */
export declare const modifyDate: (value: number, unit: DateUnit, date?: Date) => Date;
/**
 * Calculates the difference between two dates in the desired unit.
 */
export declare const dateDiff: (start: Date, end: Date, unit: DateUnit) => number;
/**
 * Returns a new date pinned to the beginning of the specified unit.
 * @param options When `utc` is true calculations ignore the local timezone offset.
 */
export declare const startOf: (date: Date, unit: DateUnit, options?: DateHelperOptions) => Date;
/**
 * Returns a new date representing the end instant of a given unit.
 * @param options When `utc` is true calculations ignore the local timezone offset.
 */
export declare const endOf: (date: Date, unit: DateUnit, options?: DateHelperOptions) => Date;
/**
 * Compares two dates at the provided unit precision.
 * @param options When `utc` is true calculations ignore the local timezone offset.
 */
export declare const isSame: (a: Date, b: Date, unit: DateUnit, options?: DateHelperOptions) => boolean;
//# sourceMappingURL=date.d.ts.map