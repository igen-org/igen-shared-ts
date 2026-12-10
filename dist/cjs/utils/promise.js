"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapAsync = exports.forEachAsync = exports.sleep = void 0;
/**
 * Resolves after `ms` milliseconds.
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
exports.sleep = sleep;
/**
 * Runs `callback` for each item one after another, waiting for each call before starting the next.
 */
const forEachAsync = async (array, callback) => {
    for (const [index, value] of array.entries()) {
        await callback(value, index);
    }
};
exports.forEachAsync = forEachAsync;
/**
 * Maps each item one after another, waiting for each call before starting the next.
 * Use `Promise.all(array.map(...))` instead when the calls may run concurrently.
 */
const mapAsync = async (array, callback) => {
    const results = [];
    for (const [index, value] of array.entries()) {
        results.push(await callback(value, index));
    }
    return results;
};
exports.mapAsync = mapAsync;
//# sourceMappingURL=promise.js.map