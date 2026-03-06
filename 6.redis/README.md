# Redis Learning Lab: Backend Performance with Cache-Aside

Welcome to the Redis Learning Lab! This project is a hands-on sandbox designed to help you master **Redis caching strategies** in a NestJS applications.

## 🎯 Project Goal
Build a mini social platform backend that demonstrates:
1. **Cache-Aside Pattern**: Reading from cache, falling back to DB, and updating cache.
2. **Cache Invalidation**: Keeping the cache consistent when data changes.
3. **Key Design**: Organizing Redis data efficiently.
4. **Performance Optimization**: Reducing database load and latency.

---

## 🏗️ Architecture

```text
       [ Client ]
           │
           ▼
    [ Controller ]
           │
           ▼
     [ Service ] ────────┐
           │             │
           ▼             ▼
    [ Cache Layer ] <──> [ Database ]
      (Redis)           (PostgreSQL)
```

1. **Cache Layer**: Fast, in-memory storage (RAM).
2. **Database**: Persistent, slower storage (Disk).
3. **Cache-Aside Flow**: 
   - `Service` asks `Cache` for data.
   - If **Hit**: Return immediately.
   - If **Miss**: Ask `Database`, then save the result to `Cache` for next time.

---

## 🔑 Redis Key Design

In this lab, we use a structured naming convention for keys:

| Key Pattern | Description | TTL Strategy |
|-------------|-------------|--------------|
| `user:{id}` | Basic user profile data | Long (e.g., 1 hour) |
| `user:{id}:posts` | List of posts by a specific user | Medium (e.g., 10 mins) |
| `feed:{userId}` | Aggregated home feed for a user | Short (e.g., 1 min) |

---

## 🚀 Learning Roadmap

### Step 1 — Infrastructure Setup
**Target**: Run Redis and PostgreSQL.
- **Files**: `docker-compose.yml`
- **Action**: Run `docker-compose up -d`.
- **Verify**: Check if containers are running using `docker ps`.

### Step 2 — Connect Redis in CacheModule
**Target**: Initialize the Redis client.
- **Files**: `src/cache/redis.service.ts`
- **Goal**: Implement the `onModuleInit` and the basic `get`, `set`, and `del` methods using the `ioredis` client.

### Step 3 — Implement Cache-Aside for User Profile
**Target**: Faster `GET /users/:id`.
- **Files**: `src/users/users.service.ts` (`findOne` method)
- **Logic**:
  1. Check `user:{id}` in Redis.
  2. If missing, call `this.db.findUserById(id)`.
  3. Store result in Redis with a 3600s TTL.

### Step 4 — Implement Caching for Posts List
**Target**: Cache `GET /users/:id/posts`.
- **Files**: `src/users/users.service.ts` (`findPosts` method)
- **Goal**: Notice how we cache an **Array** of objects. You'll need to use `JSON.stringify` and `JSON.parse`.

### Step 5 — Implement Feed Aggregation
**Target**: Handle "expensive" queries.
- **Files**: `src/feed/feed.service.ts`
- **Goal**: Simulate intensive logic (sorting/joining). Use a **short TTL** (60s) for the feed to balance freshness vs performance.

### Step 6 — Implement Cache Invalidation
**Target**: Ensure the cache isn't stale.
- **Files**: `src/posts/posts.service.ts` (`create` method)
- **Logic**: When a new post is created, the cached list of posts for that user is now wrong.
- **Action**: Call `this.cache.del()` for `user:{userId}:posts`.

### Step 7 — Observability & Logging
**Target**: See the cache in action.
- **Files**: `src/cache/redis.service.ts`
- **Action**: Add `console.log('CACHE HIT: ' + key)` and `console.log('CACHE MISS: ' + key)`.

---

## 🧪 Experiments

1. **Observe Latency**: Notice the difference in response time between the first request (Miss - ~1s) and subsequent requests (Hit - ~5ms).
2. **TTL Expiry**: Set a TTL of 10 seconds. Observe the Cache Miss after waiting for the key to expire.
3. **Manual Deletion**: Use `docker exec -it redis-lab-cache redis-cli` to delete a key manually and watch the service recover.
4. **Stale Data**: Disable invalidation in `PostsService` and see how long it takes for a new post to show up in the feed.

---

## 🛡️ Advanced Challenges

- **Cache Serialization**: Use a custom decorator or interceptor to handle caching automatically.
- **Redis Hashes**: Instead of stringifying the JSON, store user data as a `HSET`.
- **Race conditions (Cache Stampede)**: What happens if 1000 users request the same expired key at the exact same millisecond? How can you prevent 1000 DB queries?
- **Distributed Locks**: Use Redis `SET NX` to prevent multiple services from doing the same expensive job at once.

---

*Happy Coding! This lab is your playground. Break it, fix it, and master the cache.*
