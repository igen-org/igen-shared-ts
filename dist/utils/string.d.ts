import type { Optional } from '../types.js';
export type CapitalizeOptions = {
    /**
     * Lowercases the rest of the string, so `'hELLO'` becomes `'Hello'`. Defaults to false.
     */
    lowerRest?: boolean;
};
/**
 * Uppercases the first letter of the provided string; the rest is kept unless `lowerRest` is set.
 */
export declare const capitalize: (str: string, options?: CapitalizeOptions) => string;
/**
 * Converts a phrase into snake_case.
 */
export declare const snakeCase: (str: string) => string;
/**
 * Converts a phrase into kebab-case.
 */
export declare const kebabCase: (str: string) => string;
/**
 * Converts a phrase into camelCase.
 */
export declare const camelCase: (str: string) => string;
/**
 * Truncates text and appends a suffix when over length.
 */
export declare const truncate: (str: string, maxLength: number, suffix?: string) => string;
/**
 * Removes the prefix when present.
 */
export declare const stripPrefix: (str: string, prefix: string) => string;
/**
 * Removes the suffix when present.
 */
export declare const stripSuffix: (str: string, suffix: string) => string;
/**
 * Counts overlapping occurrences of `search` within `str`.
 * @throws Error when `search` is empty to avoid infinite matches.
 */
export declare const countOccurrences: (str: string, search: string) => number;
/**
 * Encodes a string to base64 using UTF-8 bytes.
 */
export declare const base64Encode: (str: string) => string;
/**
 * Decodes a base64 string back to a UTF-8 string.
 */
export declare const base64Decode: (value: string) => string;
/**
 * Safely trims a string, defaulting to an empty value.
 */
export declare const trim: (str: Optional<string>) => string;
/**
 * Checks whether a string is nullish or contains only whitespace.
 */
export declare const isBlank: (str: Optional<string>) => boolean;
/**
 * Checks whether a string exists and has at least one non-whitespace character.
 */
export declare const isNotBlank: (str: Optional<string>) => boolean;
/**
 * Joins rows of cells into tab-separated text (one row per line), the format spreadsheets paste.
 * Cells are not escaped: tabs or line breaks inside a cell break the layout.
 */
export declare const tabularString: (rows: ReadonlyArray<readonly string[]>) => string;
/**
 * Removes every character that does not belong to the given character class.
 * `charClass` is the content of a regex character class without the brackets, e.g. `'0-9'` or `/A-Z0-9/i`.
 * A RegExp keeps its `i`, `u` and `v` flags.
 */
export declare const keepOnly: (str: string, charClass: string | RegExp) => string;
//# sourceMappingURL=string.d.ts.map