import { Injectable } from '@nestjs/common';
import { RedisService } from '../cache/redis.service';
import { DbService } from '../database/database.service';

@Injectable()
export class PostsService {
    constructor(
        private readonly cache: RedisService,
        private readonly db: DbService,
    ) { }

    async create(userId: string, content: string) {
        // 1. Save to Database
        const newPost = await this.db.createPost(userId, content);

        // TODO: Implement Cache Invalidation
        // We just added a new post, so the cached list of posts for this user is now STALE.
        // TODO: 1. Delete user posts cache: `user:${userId}:posts`
        // TODO: 2. Delete user feed cache: `feed:${userId}`

        return newPost;
    }
}
