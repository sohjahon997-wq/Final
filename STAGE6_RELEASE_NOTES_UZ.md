# Stage 6 — Final Data Optimization & Performance

- Service Worker release: `126.0.0-stage6-quota-aware-cache-performance`.
- CacheStorage uses per-cache byte budgets, a 14% origin quota reserve, serialized writes and priority-aware oldest-first eviction.
- Cache priority: audio (10), demand modules (20), vocabulary (30), weekly curriculum data (40), app shell (100). Higher-priority content may evict lower-priority reproducible CacheStorage copies; IndexedDB learner progress is never evicted.
- Bulk offline-audio caching requires a successful Storage Estimate preflight and sufficient headroom; otherwise tracks remain available on demand and are not bulk downloaded. Original 84 MP3 files are unchanged.
- Vocabulary search shard arrays and fully hydrated weekly temporary maps are released to reduce peak memory.
- The release adds deterministic Service Worker, PWA quota, data integrity, storage separation and performance-budget tests.
- App/API compatibility version remains unchanged; Stage 6 infrastructure release is separate.
