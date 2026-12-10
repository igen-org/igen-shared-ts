/**
 * Resolves after `ms` milliseconds.
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/**
 * Runs `callback` for each item one after another, waiting for each call before starting the next.
 */
export const forEachAsync = async (array, callback) => {
    for (const [index, value] of array.entries()) {
        await callback(value, index);
    }
};
/**
 * Maps each item one after another, waiting for each call before starting the next.
 * Use `Promise.all(array.map(...))` instead when the calls may run concurrently.
 */
export const mapAsync = async (array, callback) => {
    const results = [];
    for (const [index, value] of array.entries()) {
        results.push(await callback(value, index));
    }
    return results;
};
//# sourceMappingURL=promise.js.map