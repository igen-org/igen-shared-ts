# @igen/shared API Reference

Use this reference when integrating `@igen/shared` without reading its source.

## Install and Import

```bash
pnpm add @igen/shared
```

```typescript
import { isDefined, compact, type Optional } from '@igen/shared';
```

The package exports from the root package. It publishes ESM, CommonJS, and TypeScript declarations.

Browser-only helpers live in a separate subpath so the root stays safe for Node:

```typescript
import { copyToClipboard } from '@igen/shared/browser';
```

## Reusable Types

```typescript
type primitive = string | number | boolean | bigint | symbol | null | undefined;
type missing = null | undefined;
type blank = missing | '';
type AnyObject<K extends PropertyKey = string, V = unknown> = Record<K, V>;
type AnyFunction<Args extends unknown[] = unknown[], Return = unknown> = (...args: Args) => Return;
type Optional<T> = T | null | undefined;
type Something<T> = Exclude<T, null | undefined>;
type Complete<T> = { [P in keyof T]: Something<T[P]> };
type Provider<T> = () => T;
type Consumer<T> = (value: T) => void;
type Transformer<T, U> = (value: T) => U;
type Predicate<T> = Transformer<T, boolean>;
type MaybePromise<T> = T | Promise<T>;
type MaybeArray<T> = T | T[];
type NonEmptyArray<T> = [T, ...T[]];
type DeepPartial<T> = { [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P] };
type DeepRequired<T> = { [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P] };
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
type ValueOf<T> = T[keyof T];
type Brand<T, Tag extends string> = T & { readonly __brand: Tag };
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };
type SetOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type SetRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;
type XOR<T, U> = mutually exclusive object union, or T | U for non-objects;
```

Use `Optional<T>` for values that may be nullish and `Result<T, E>` for explicit success/failure returns.

## Standard Helpers

```typescript
isDefined<T>(value: Optional<T>): value is T
assertDefined<T>(value: Optional<T>, message?: string): T
identity<T>(value: T): T
noop(): void
not<Args extends unknown[]>(fn: (...args: Args) => boolean): (...args: Args) => boolean
isString(value: unknown): value is string
isNumber(value: unknown): value is number
isBoolean(value: unknown): value is boolean
isSymbol(value: unknown): value is symbol
isFunction(value: unknown): value is AnyFunction
isDate(value: unknown): value is Date
isRegExp(value: unknown): value is RegExp
isPromise(value: unknown): value is Promise<unknown>
isObject(value: unknown): value is Record<string, unknown>
isArray(value: unknown): value is unknown[]
isSafeNumber(value: unknown): value is number
isEmptyObject(value: unknown): value is Record<string, never>
isPlainObject(value: unknown): value is Record<string, unknown>
ok<T>(value: T): Result<T, never>
err<E>(error: E): Result<never, E>
fromTry<T>(fn: () => T): Result<T, unknown>
```

Use `assertDefined` when absence is exceptional:

```typescript
const user = assertDefined(usersById[id], `Missing user ${id}`);
```

Use `fromTry` only for synchronous functions that may throw.

## Array Helpers

```typescript
unique<T>(array: T[]): T[]
isEmpty<T>(array: Optional<T[]>): boolean
without<T>(array: T[], value: T): T[]
withoutAll<T>(array: T[], values: T[]): T[]
compact<T>(array: Array<Optional<T>>): T[]
intersection<T>(a: T[], b: T[]): T[]
difference<T>(a: T[], b: T[]): T[]
chunk<T>(array: T[], size: number): T[][]
groupBy<T, K extends PropertyKey>(array: T[], keyFn: (value: T) => K): Record<K, T[]>
partition<T>(array: T[], predicate: (value: T) => boolean): [T[], T[]]
zip<A, B>(a: A[], b: B[]): Array<[A, B]>
range(start: number, end: number, step = 1): number[]
flatten<T>(array: T[][]): T[]
count<T>(array: T[], predicate: (value: T) => boolean): number
toArray<T>(value: T | T[]): T[]
createMatrix<T>(rows: number, cols: number, fill: (row: number, col: number) => T): T[][]
createMatrix<T = undefined>(rows: number, cols: number): Array<Array<T | undefined>>
uniqueBy<T, K>(array: readonly T[], key: keyof T | ((item: T) => K)): T[]
sortedBy<T, U>(array: readonly T[], selector: (item: T) => U, direction?: 'asc' | 'desc', compare?: (a, b) => number): T[]
insertBetweenAll<T>(array: readonly T[], separator: T): T[]
last<T>(array: readonly T[]): T | undefined
combine<A, B>(a: readonly A[], b: readonly B[]): Array<[A, B]>
```

Examples:

```typescript
const ids = compact(rawIds);
const [enabled, disabled] = partition(features, (feature) => feature.enabled);
const byType = groupBy(events, (event) => event.type);
const pages = range(1, pageCount + 1);
const pageRows = chunk(items, 42); // split an array into a matrix of rows
const bySerum = uniqueBy(sera, 'id');
const newestFirst = sortedBy(reports, (report) => report.createdAt, 'desc');
const withDividers = insertBetweenAll(tables, divider);
const grid = createMatrix(rows, cols, () => 0);
```

Notes:

- `unique` uses `Set`, so object uniqueness is by reference.
- `intersection`, `difference`, and `withoutAll` use `Array.includes`.
- `chunk` throws when `size <= 0`.
- `range` is end-exclusive, supports descending ranges, normalizes step sign, and throws when `step === 0`.
- `isEmpty(undefined)` and `isEmpty(null)` return `false`.
- There is no `arrayToMatrix`: use `chunk(array, size)`.
- `uniqueBy` keeps the **first** item for each key, compared with `Set` semantics.
- `sortedBy` never mutates its input. The default comparison handles numbers, bigints, booleans and dates natively, and everything else with `String(a).localeCompare(String(b))`. Nullish selected values always sort last, in both directions. A custom `compare` only receives non-nullish values.
- `createMatrix` without `fill` gives `undefined` cells; `fill` runs once per cell, so objects are never shared. It throws for negative or non-integer sizes.
- `insertBetweenAll([], sep)` returns `[]`.
- `last([])` returns `undefined`, not `null`.
- `combine` is a cartesian product in input order. Pairs repeated because of duplicate inputs (`===`) appear once.

## String Helpers

```typescript
capitalize(str: string, options?: { lowerRest?: boolean }): string
snakeCase(str: string): string
kebabCase(str: string): string
camelCase(str: string): string
truncate(str: string, maxLength: number, suffix = '...'): string
stripPrefix(str: string, prefix: string): string
stripSuffix(str: string, suffix: string): string
countOccurrences(str: string, search: string): number
base64Encode(str: string): string
base64Decode(value: string): string
trim(str: Optional<string>): string
isBlank(str: Optional<string>): boolean
isNotBlank(str: Optional<string>): boolean
tabularString(rows: ReadonlyArray<readonly string[]>): string
keepOnly(str: string, charClass: string | RegExp): string
```

Examples:

```typescript
const title = capitalize('status');
const envKey = snakeCase('API Token').toUpperCase();
const route = kebabCase('Patient Search');
const field = camelCase('patient id');
const safeLabel = truncate(label, 40);
const name = capitalize('mARIA', { lowerRest: true }); // 'Maria'
const tsv = tabularString([
    ['A', 'B'],
    ['1', '2'],
]); // 'A\tB\n1\t2'
const digits = keepOnly('0038MR-310124', '0-9'); // '0038310124'
```

Notes:

- Case conversion splits words around uppercase boundaries and digits.
- `truncate` throws when `maxLength < 0`.
- `countOccurrences` throws when `search` is empty. It advances by `search.length`, so matches are non-overlapping.
- `trim(null)` and `trim(undefined)` return `''`.
- `base64Encode` and `base64Decode` operate on UTF-8 strings.
- `capitalize` keeps the rest of the string as-is unless `lowerRest: true`.
- `tabularString` does not escape cells; tabs or newlines inside a cell break the layout.
- `keepOnly` takes the _content_ of a character class (no brackets): `'0-9'`, `'A-Z0-9'`, `/a-z/i`. A RegExp keeps its `i`, `u` and `v` flags.

## Number Helpers

```typescript
clamp(value: number, min: number, max: number): number
roundTo(value: number, precision = 0): number
sum(values: number[]): number
mean(values: number[]): number
toPercentage(value: number, digits = 2): string
formatNumber(value: number, locales?: Intl.LocalesArgument, options?: Intl.NumberFormatOptions): string
```

Examples:

```typescript
const progress = clamp(rawProgress, 0, 1);
const display = toPercentage(progress, 1);
const average = mean(scores);
```

Notes:

- `mean([])` throws.
- `toPercentage(0.1234, 2)` returns `'12.34%'`.
- `formatNumber` delegates to `Intl.NumberFormat`.

## Object Helpers

```typescript
clone<T, P>(object: T, props: Partial<P>): T & P
isShallowEqual<T extends Record<PropertyKey, unknown>>(a: T, b: T): boolean
pick<T extends Record<PropertyKey, unknown>, K extends keyof T>(object: T, keys: readonly K[]): Pick<T, K>
omit<T extends Record<PropertyKey, unknown>, K extends keyof T>(object: T, keys: readonly K[]): Omit<T, K>
entriesToObject<T>(entries: Array<[PropertyKey, T]>): Record<PropertyKey, T>
```

Examples:

```typescript
const publicUser = omit(user, ['passwordHash'] as const);
const payload = pick(form, ['name', 'email'] as const);
const updated = clone(existing, { status: 'active' });
```

Notes:

- `clone` is a shallow object spread with overrides.
- `isShallowEqual` compares own enumerable string keys with strict equality.
- `pick` ignores requested keys that are not own properties.

## Date Helpers

```typescript
type DateUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year';
type DateHelperOptions = { utc?: boolean; weekStartsOn?: number };

type DateFormat = 'dd/MM/yyyy' | 'dd.MM.yyyy' | 'ddMMyy';
type DateFormatOptions = { utc?: boolean };

formatDate(date: Date | number, format: DateFormat, options?: DateFormatOptions): string
formatDate(date: Date | number, locales?: Intl.LocalesArgument, options?: Intl.DateTimeFormatOptions): string
now(): Date
parseDate(value: Optional<string>, format: DateFormat, options?: DateFormatOptions): Date | null
parseDate(value: string | number | Date, options?: DateHelperOptions): Date
modifyDate(value: number, unit: DateUnit, date?: Date): Date
dateDiff(start: Date, end: Date, unit: DateUnit): number
startOf(date: Date, unit: DateUnit, options?: DateHelperOptions): Date
endOf(date: Date, unit: DateUnit, options?: DateHelperOptions): Date
isSame(a: Date, b: Date, unit: DateUnit, options?: DateHelperOptions): boolean
```

Examples:

```typescript
const parsed = parseDate('2026-05-12T12:30:00', { utc: true });
const start = startOf(parsed, 'week', { utc: true, weekStartsOn: 1 });
const end = endOf(parsed, 'day', { utc: true });
const days = dateDiff(start, end, 'day');

const transplantDate = parseDate(row.dataTransplante, 'dd.MM.yyyy') ?? now();
const label = formatDate(sampleDate, 'dd/MM/yyyy'); // '05/01/2024'
const referralDate = parseDate('0038MR-310124'.slice(-6), 'ddMMyy'); // 31 Jan 2024
```

Notes:

- Helpers return new `Date` instances and do not mutate the input date.
- `modifyDate(value, unit, date = now())` currently does not accept `DateHelperOptions`.
- `dateDiff` returns fractional values when the dates do not align exactly.
- `dateDiff` for `month` and `year` accounts for calendar month lengths.
- `startOf`/`endOf` week calculations default to Sunday (`weekStartsOn: 0`).
- With `parseDate(value, { utc: true })`, timezone-less ISO date-time strings are parsed as UTC. Date-only strings still follow JavaScript `Date` parsing behavior.
- `parseDate(value, format)` returns midnight of that day (local, or UTC with `{ utc: true }`). It returns `null` when the value is nullish, does not match the whole pattern (surrounding whitespace is trimmed, a trailing time is not accepted), or is an impossible date such as `31/02/2024`.
- `ddMMyy` years are placed in the current century.
- `formatDate(date, format)` uses local getters unless `{ utc: true }`. Without a known `DateFormat` the second argument is treated as an Intl locale.

## Map Helpers

```typescript
type FilterKeysOptions<K> = {
    comparator?: (filterKey: K, mapKey: K) => boolean;
    keyFn?: (key: K) => PropertyKey;
};

filterKeys<K, V>(map: ReadonlyMap<K, V>, keys: readonly K[], options?: FilterKeysOptions<K>): Map<K, V>
```

Notes:

- Returns a new `Map`; the input is not changed.
- Matching is `SameValueZero` by default, `keyFn(key)` equality with `keyFn` (useful for object keys), or `comparator` when given (it takes precedence).

## Promise Helpers

```typescript
sleep(ms: number): Promise<void>
forEachAsync<T>(array: readonly T[], callback: (value: T, index: number) => MaybePromise<void>): Promise<void>
mapAsync<T, U>(array: readonly T[], callback: (value: T, index: number) => MaybePromise<U>): Promise<U[]>
```

Notes:

- `forEachAsync` and `mapAsync` are **sequential**: each callback is awaited before the next starts, and the first rejection stops the loop. Use `Promise.all(array.map(...))` for concurrency.

## Browser Helpers (`@igen/shared/browser`)

```typescript
copyToClipboard(text: string): Promise<void>
```

Notes:

- Uses `navigator.clipboard.writeText` in secure contexts (https, localhost). Elsewhere it falls back to a hidden textarea and `document.execCommand('copy')`.
- Rejects when there is no DOM or the browser refuses the copy. Catch the rejection to show feedback.
- Not exported from the root entrypoint.

## Migration Guidance

Prefer replacing local utilities with these exports when the behavior matches. Keep project-local helpers only when the consuming app needs different semantics, such as deep equality, deep clone, locale-specific parsing, async `Result` capture, or overlapping substring counts.

Common local names and their shared equivalents:

| Local helper                                           | Shared                                     |
| ------------------------------------------------------ | ------------------------------------------ |
| `intersect(a, b)`                                      | `intersection(a, b)`                       |
| `arrayToMatrix(array, size)`                           | `chunk(array, size)`                       |
| `sorted(arr, compare)`                                 | `[...arr].sort(compare)` or `sortedBy`     |
| `capitalize(str)` that lowercases the rest             | `capitalize(str, { lowerRest: true })`     |
| `last(arr)` returning `null`                           | `last(arr)` returns `undefined`            |
| `uniqueBy(arr, prop)` built on `Map` (keeps last item) | `uniqueBy(arr, prop)` keeps the first item |
