import { Module } from '@nestjs/common';
import { FeedController } from './feed.controller';
import { FeedService } from './feed.service';
import { CacheModule } from 'src/cache/cache.module';
import { DatabaseModule } from 'src/database/database.module';

@Module({
    imports: [CacheModule, DatabaseModule],
    controllers: [FeedController],
    providers: [FeedService],
})
export class FeedModule { }
