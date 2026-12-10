import type { MaybePromise } from '../types.js';
/**
 * Resolves after `ms` milliseconds.
 */
export declare const sleep: (ms: number) => Promise<void>;
/**
 * Runs `callback` for each item one after another, waiting for each call before starting the next.
 */
export declare const forEachAsync: <T>(array: readonly T[], callback: (value: T, index: number) => MaybePromise<void>) => Promise<void>;
/**
 * Maps each item one after another, waiting for each call before starting the next.
 * Use `Promise.all(array.map(...))` instead when the calls may run concurrently.
 */
export declare const mapAsync: <T, U>(array: readonly T[], callback: (value: T, index: number) => MaybePromise<U>) => Promise<U[]>;
//# sourceMappingURL=promise.d.ts.map