import {
    WebSocketGateway,
    SubscribeMessage,
    WebSocketServer,
    OnGatewayInit,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class ChatGateway
    implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server;
    private logger: Logger = new Logger('ChatGateway');

    @SubscribeMessage('message')
    handleMessage(client: Socket, payload: string): void {
        this.logger.log(`Message received: ${payload}`);
        // Broadcast to all clients
        this.server.emit('message', `this is for entire server: ${payload}`);
    }

    @SubscribeMessage("typing")
    handleTyping(client: Socket): void {
        client.broadcast.emit("typing", `User ${client.id} is typing...`);
    }

    afterInit(server: Server) {
        this.logger.log('Gateway Initialized');
    }

    handleDisconnect(client: Socket) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }

    handleConnection(client: Socket) {
        this.logger.log(`Client connected: ${client.id}`);

        client.broadcast.emit('user_joined', `User ${client.id} joined`);
    }
}
