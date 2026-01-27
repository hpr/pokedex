export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache<T> {
  #cache = new Map<string, CacheEntry<T>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;
  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }
  add(key: string, val: T) {
    this.#cache.set(key, { createdAt: Date.now(), val });
  }
  get(key: string): T | undefined {
    return this.#cache.get(key)?.val;
  }
  #reap() {
    for (const [k, v] of this.#cache)
      if (v.createdAt < Date.now() - this.#interval) this.#cache.delete(k);
  }
  #startReapLoop() {
    this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
  }
  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}
