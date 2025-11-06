type CacheValue<V> = {
  value: V;
  expiresAt: number | null;
};

export class InMemoryCache<K, V> {
  private cache = new Map<K, CacheValue<V>>();
  private usageOrder: K[] = []; // for LRU
  private hits = 0;
  private misses = 0;

  constructor(
    private capacity: number = 100,  // Max items before LRU eviction
    private defaultTTL: number = 0   // Default TTL in ms (0 = no expiry)
  ) {}

  private now() {
    return Date.now();
  }

  private isExpired(item: CacheValue<V>): boolean {
    return item.expiresAt !== null && item.expiresAt < this.now();
  }

  private markUsed(key: K) {
    const index = this.usageOrder.indexOf(key);
    if (index !== -1) this.usageOrder.splice(index, 1);
    this.usageOrder.push(key);
  }

  private evictIfNeeded() {
    while (this.cache.size > this.capacity) {
      const oldestKey = this.usageOrder.shift();
      if (oldestKey !== undefined) {
        this.cache.delete(oldestKey);
      }
    }
  }

  /** Set value with optional TTL */
  set(key: K, value: V, ttl?: number): void {
    const expiresAt = ttl
      ? this.now() + ttl
      : this.defaultTTL
      ? this.now() + this.defaultTTL
      : null;

    this.cache.set(key, { value, expiresAt });
    this.markUsed(key);
    this.evictIfNeeded();
  }

  /** Get value (if not expired) */
  get(key: K): V | null {
    const item = this.cache.get(key);
    if (!item) {
      this.misses++;
      return null;
    }
    if (this.isExpired(item)) {
      this.cache.delete(key);
      const index = this.usageOrder.indexOf(key);
      if (index !== -1) this.usageOrder.splice(index, 1);
      this.misses++;
      return null;
    }
    this.hits++;
    this.markUsed(key);
    return item.value;
  }

  /** Delete a specific key */
  delete(key: K): void {
    this.cache.delete(key);
    const index = this.usageOrder.indexOf(key);
    if (index !== -1) this.usageOrder.splice(index, 1);
  }

  /** Clear all data */
  clear(): void {
    this.cache.clear();
    this.usageOrder = [];
    this.hits = 0;
    this.misses = 0;
  }

  /** Manual cleanup of expired keys */
  cleanup(): void {
    const now = this.now();
    for (const [key, item] of this.cache.entries()) {
      if (item.expiresAt && item.expiresAt < now) {
        this.delete(key);
      }
    }
  }

  /** Statistics */
  getStats() {
    return {
      hits: this.hits,
      misses: this.misses,
      size: this.cache.size,
      capacity: this.capacity,
      hitRate:
        this.hits + this.misses > 0
          ? (this.hits / (this.hits + this.misses)) * 100
          : 0,
    };
  }

  /**
   * Wrap an async function with caching.
   * Example:
   * const cachedFetch = cache.wrap('user:1', () => fetchUser(1), 5000);
   */
  async wrap(key: K, asyncFn: () => Promise<V>, ttl?: number): Promise<V> {
    const cached = this.get(key);
    if (cached !== null) return cached;

    const result = await asyncFn();
    this.set(key, result, ttl);
    return result;
  }
}
