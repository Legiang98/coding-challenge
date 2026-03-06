import { Injectable } from '@nestjs/common';
import { RedisService } from '../cache/redis.service';
import { DbService } from '../database/database.service';

@Injectable()
export class FeedService {
    constructor(
        private readonly cache: RedisService,
        private readonly db: DbService,
    ) { }

    async getFeed(userId: string) {
        const cacheKey = `feed:${userId}`;

        // TODO: Implement Cache-Aside for an "expensive" feed aggregation
        // 1. Check Cache
        const cachedFeed = await this.cache.get(cacheKey);
        // 2. If Miss: 
        if (!cachedFeed) {
            //    - Gather posts from multiple sources (simulated)
            //    - Perform sorting/filtering logic
            //    - Store result in cache (usually with short TTL like 60s)
            const feed = await this.db.findPostsByUserId(userId);
            await this.cache.set(cacheKey, JSON.stringify(feed), 60 * 60 * 24);
            return feed;
        }
        // 3. Return Feed

        return [
            { id: '1', content: 'Aggregated post A' },
            { id: '2', content: 'Aggregated post B' },
        ];
    }
}
