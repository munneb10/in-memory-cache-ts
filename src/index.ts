import { InMemoryCache } from "./cache";

const cache = new InMemoryCache<string, any>(3, 5000); // capacity 3, default TTL 5s

async function fakeApiCall() {
  console.log("🔄 Fetching from API...");
  return { data: "Hello world", time: new Date().toISOString() };
}

// Wrap the async call
async function test() {
  const result1 = await cache.wrap("api:data", fakeApiCall);
  console.log("Result 1:", result1);

  const result2 = await cache.wrap("api:data", fakeApiCall);
  console.log("Result 2:", result2); // Cached (no API log)

  console.log("Stats:", cache.getStats());

  // Trigger LRU
  cache.set("a", 1);
  cache.set("b", 2);
  cache.set("c", 3);
  cache.set("d", 4); // will evict least recently used key

  console.log("Keys after LRU eviction:", cache.getStats());
}

test();
