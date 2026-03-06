import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { FeedModule } from './feed/feed.module';
import { CacheModule } from './cache/cache.module';
import { DatabaseModule } from './database/database.module';

@Module({
    imports: [
        CacheModule,
        DatabaseModule,
        UsersModule,
        PostsModule,
        FeedModule,
    ],
})
export class AppModule { }
