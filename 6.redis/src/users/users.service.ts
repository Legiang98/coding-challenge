import { Injectable } from '@nestjs/common';
import { RedisService } from '../cache/redis.service';
import { DbService } from '../database/database.service';

@Injectable()
export class UsersService {
    constructor(
        private readonly cache: RedisService,
        private readonly db: DbService,
    ) { }

    async findOne(id: string) {
        const cacheKey = `user:${id}`;

        // TODO: 1. Try to get user from cache
        const cachedUser = await this.cache.get(cacheKey);

        // TODO: 2. If found, return cached data
        if (cachedUser) {
            return JSON.parse(cachedUser);
        }

        // TODO: 3. If not found, fetch from database (this.db.findUserById)
        const user = await this.db.findUserById(id);

        // TODO: 4. Save result to cache with TTL
        await this.cache.set(cacheKey, JSON.stringify(user), 60 * 60 * 24);

        // TODO: 5. Return data
        return user;
    }

    async findPosts(userId: string) {
        const cacheKey = `user:${userId}:posts`;

        // TODO: 1. Try to get posts from cache
        const cachedPosts = await this.cache.get(cacheKey);

        // TODO: 2. If hit, return
        if (cachedPosts) {
            return JSON.parse(cachedPosts);
        }

        // TODO: 3. If miss, query database
        const posts = await this.db.findPostsByUserId(userId);

        // TODO: 4. Cache the results
        await this.cache.set(cacheKey, JSON.stringify(posts), 60 * 60 * 24);

        return posts;
    }
}
