import { Injectable } from '@nestjs/common';

@Injectable()
export class DbService {
    // Simulate a slow database delay
    private async delay() {
        return new Promise((resolve) => setTimeout(resolve, 1000));
    }

    async findUserById(id: string) {
        await this.delay();
        // TODO: Simulate postgres query: SELECT * FROM users WHERE id = $1
        return { id, name: `User ${id}`, bio: 'This is a simulated user from DB' };
    }

    async findPostsByUserId(userId: string) {
        await this.delay();
        // TODO: Simulate postgres query: SELECT * FROM posts WHERE user_id = $1
        return [
            { id: '1', userId, content: 'Learning Redis is fun!' },
            { id: '2', userId, content: 'Cache-Aside pattern is powerful.' },
        ];
    }

    async createPost(userId: string, content: string) {
        await this.delay();
        // TODO: Simulate postgres INSERT: INSERT INTO posts ...
        return { id: Math.random().toString(), userId, content };
    }
}
