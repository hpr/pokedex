import { Cache } from "./pokecache.js";
import { test, expect, vi, beforeEach, afterEach } from "vitest";
beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
});
afterEach(() => {
    vi.useRealTimers();
});
test.each([
    {
        key: "https://example.com",
        val: "testdata",
        interval: 500, // 1/2 second
    },
    {
        key: "https://example.com/path",
        val: "moretestdata",
        interval: 1000, // 1 second
    },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
    const cache = new Cache(interval);
    cache.add(key, val);
    const cached = cache.get(key);
    expect(cached).toBe(val);
    vi.advanceTimersByTime(interval + 1);
    vi.setSystemTime(interval + 1);
    vi.runOnlyPendingTimers();
    const reaped = cache.get(key);
    expect(reaped).toBe(undefined);
    cache.stopReapLoop();
});
