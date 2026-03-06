import { Controller, Post, Body } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) { }

    @Post()
    async create(@Body() data: { userId: string; content: string }) {
        return this.postsService.create(data.userId, data.content);
    }
}
