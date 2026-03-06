import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private redisClient: Redis;

    onModuleInit() {
        this.redisClient = new Redis({
            host: 'localhost',
            port: 6380,
        });
    }

    onModuleDestroy() {
        this.redisClient.quit();
    }

    async get(key: string): Promise<string | null> {
        // TODO: Implement redis GET logic
        const value = await this.redisClient.get(key);
        if (value) {
            console.log(`Cache hit for key: ${key}`);
        } else {
            console.log(`Cache miss for key: ${key}`);
        }
        return value;
    }

    async set(key: string, value: string, ttl?: number): Promise<void> {
        // TODO: Implement redis SET logic with optional TTL
        await this.redisClient.set(key, value, 'EX', ttl);
        console.log(`Setting value for key: ${key}`);
    }

    async del(key: string): Promise<void> {
        // TODO: Implement redis DEL logic for invalidation
        await this.redisClient.del(key);
        console.log(`Deleting value for key: ${key}`);
    }

    // TODO: Add logging for cache hits/misses
}
