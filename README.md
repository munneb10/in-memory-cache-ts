
# In-Memory Cache Layer (with TTL, LRU & Async Caching)

A few days ago, I caught myself hitting the same API again and again.
Same input. Same output. Same delay.
So I thought  why not teach my app a little memory?

That’s how this mini project was born  a simple **In-Memory Cache** written in **TypeScript** that remembers things for a while, forgets when it should, and keeps score of how smart it’s being.

---

### ⚡ What it does

* **Stores key-value pairs in memory**
* **Expires old data (TTL)** so it doesn’t live forever
* **Removes the least-used items (LRU)** when memory is full
* **Wraps async calls** so you can cache API/database results easily
* **Tracks hits & misses** to show how effective the cache is

---

### 🧩 Try it out

```bash
git clone https://github.com/<your-username>/in-memory-cache-ts.git
cd in-memory-cache-ts
npm install
npm start
```

You’ll see something like:

```
🔄 Fetching from API...
Result 1: { data: 'Hello world' }
Result 2 (from cache): { data: 'Hello world' }
Stats: { hits: 1, misses: 1, hitRate: 50 }
```

The first call fetches from the “real world.”
The second one?  straight from memory ⚡

---

### 💡 Play with it

Try changing the TTL, add more keys, or overflow the cache to watch LRU eviction in action.
You’ll start to *feel* how caching shapes performance.

---

This project is small, but it captures big software ideas:
**performance, data lifecycle, design patterns, and system thinking.**

It started as a curiosity.
Now it’s a reminder that sometimes, the smartest code… just remembers. 💭

---

## 🧑‍💻 Author

**Munneb Arif**  
Software Engineer based in Stockholm 🇸🇪  
Building small, concept-rich projects to explore how great software is engineered.  

🔗 [LinkedIn](https://www.linkedin.com/in/muneeb-arif-555981173/)  

---

## 🏁 Closing Note
  
> **Build it. Run it. Break it. Learn from it.  
That’s what great engineering is all about.**

 💡
