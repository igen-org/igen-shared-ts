import type { MaybePromise } from '../types.js';

// Every JS runtime has setTimeout, but the package compiles without DOM or Node typings.
declare const setTimeout: (callback: () => void, ms: number) => unknown;

/**
 * Resolves after `ms` milliseconds.
 */
export const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Runs `callback` for each item one after another, waiting for each call before starting the next.
 */
export const forEachAsync = async <T>(array: readonly T[], callback: (value: T, index: number) => MaybePromise<void>): Promise<void> => {
    for (const [index, value] of array.entries()) {
        await callback(value, index);
    }
};

/**
 * Maps each item one after another, waiting for each call before starting the next.
 * Use `Promise.all(array.map(...))` instead when the calls may run concurrently.
 */
export const mapAsync = async <T, U>(array: readonly T[], callback: (value: T, index: number) => MaybePromise<U>): Promise<U[]> => {
    const results: U[] = [];
    for (const [index, value] of array.entries()) {
        results.push(await callback(value, index));
    }
    return results;
};
