import { afterEach, describe, expect, it, vi } from 'vitest';

import { forEachAsync, mapAsync, sleep } from '../src/utils/promise.js';

describe('promise utilities', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it('sleep resolves after the given delay', async () => {
        vi.useFakeTimers();
        let done = false;
        const promise = sleep(100).then(() => {
            done = true;
        });

        await vi.advanceTimersByTimeAsync(99);
        expect(done).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await promise;
        expect(done).toBe(true);
    });

    it('forEachAsync runs callbacks sequentially with indexes', async () => {
        const events: string[] = [];
        await forEachAsync(['a', 'b'], async (value, index) => {
            events.push(`start ${value}${index}`);
            await Promise.resolve();
            events.push(`end ${value}${index}`);
        });
        expect(events).toEqual(['start a0', 'end a0', 'start b1', 'end b1']);
    });

    it('mapAsync keeps order and never runs two callbacks at once', async () => {
        let running = 0;
        let maxRunning = 0;
        const result = await mapAsync([3, 1, 2], async (value, index) => {
            running += 1;
            maxRunning = Math.max(maxRunning, running);
            await Promise.resolve();
            running -= 1;
            return value * 10 + index;
        });
        expect(result).toEqual([30, 11, 22]);
        expect(maxRunning).toBe(1);
    });

    it('mapAsync accepts synchronous callbacks and stops on the first rejection', async () => {
        expect(await mapAsync([1, 2], (value) => value + 1)).toEqual([2, 3]);

        const seen: number[] = [];
        await expect(
            mapAsync([1, 2, 3], (value) => {
                seen.push(value);
                if (value === 2) throw new Error('boom');
                return value;
            }),
        ).rejects.toThrow('boom');
        expect(seen).toEqual([1, 2]);
    });
});
