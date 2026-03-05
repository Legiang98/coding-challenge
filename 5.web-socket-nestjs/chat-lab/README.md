# 🧪 Lab 1: Chat Pulse — WebSockets in NestJS

Welcome to the first lab of your WebSocket journey. This project implements a foundational **Real-Time Broadway Chat** system using NestJS and Socket.io.

## 1. Project Overview
This project establishes a bi-directional, persistent connection between a server and multiple clients. Unlike traditional HTTP (Request-Response), WebSockets allow the server to **push** data to the client at any time.

**Conceptually:**
- The server acts as a "Broadcaster".
- Clients "Subscribe" to messages.
- When one client speaks, the server relays that message to every other connected client instantly.

---

## 2. Architecture
The system follows a classic **Event-Driven Architecture**.

### The Communication Flow:
1. **Handshake**: A client opens a browser tab (using `test-client.html`) and requests a WebSocket connection to `http://localhost:3000`.
2. **Persistent Link**: Once accepted, the connection stays open.
3. **Event: `message` (Upstream)**: When a user types and clicks "Send", the client emits a `message` event with a text payload.
4. **Gateway Processing**: The NestJS `ChatGateway` intercepts this event.
5. **Broadcasting (Downstream)**: The server uses `@WebSocketServer()` to emit the same `message` event to **all** connected sockets.
6. **UI Update**: Every client listening for the `message` event receives the payload and updates their chat window.

---

## 3. Folder Structure
```text
chat-lab/
├── src/
│   ├── chat/
│   │   ├── chat.gateway.ts    # The heart of the WebSocket logic (Event handling)
│   │   └── chat.module.ts     # Groups the Chat features together
│   ├── app.module.ts          # Root module that imports ChatModule
│   └── main.ts                # Entry point (Starts the NestJS server)
├── test-client.html           # Frontend UI for testing multiple users
├── package.json               # Dependencies (@nestjs/websockets, socket.io)
└── tsconfig.json              # TypeScript configuration
```

---

## 4. Key Components

### 🛰️ `ChatGateway` (`src/chat/chat.gateway.ts`)
This is where the magic happens. It uses decorators to map WebSocket events to class methods.
- **`@WebSocketGateway()`**: Marks the class as a socket handler. Enables CORS so the browser can connect.
- **`@WebSocketServer()`**: Injects the raw Socket.io server instance, allowing us to talk to *all* clients at once.
- **`@SubscribeMessage('message')`**: Tells Nest to run the associated method whenever a client sends an event named `'message'`.

### 📦 `ChatModule` & `AppModule`
- `ChatModule` acts as a container for the gateway.
- `AppModule` is the "Master" that loads `ChatModule` into the application.

---

## 5. Message Journey (Step-by-Step)
1. **Client**: `socket.emit('message', 'Hello!')`
2. **Network**: Traverses the WebSocket tunnel.
3. **Server (Gateway)**: `handleMessage()` is triggered.
4. **Server (Logic)**: `this.server.emit('message', payload)` is called.
5. **Network**: The server sends the packet to every connected IP address.
6. **Clients**: `socket.on('message', ...)` UI callback executes.

---

## 6. Important Concepts

### WebSocket Connection Lifecycle
WebSockets aren't just one-off calls. They have a lifecycle that NestJS helps us manage via **Lifecycle Hooks**:
- **Init**: Server is ready.
- **Connection**: A user just joined. Perfect for tracking "Online Users".
- **Disconnect**: A user left. Perfect for cleanup.

### Broadcasting vs. Emitting
- `this.server.emit()`: Traditional broadcast. Ships to everyone.
- `client.emit()`: Sends a reply **only** to the specific user who sent the message.

---

## 7. Code Walkthrough (`chat.gateway.ts`)

```typescript
@SubscribeMessage('message')
handleMessage(client: Socket, payload: string): void {
  // 1. 'client' is the specific user who sent the message.
  // 2. 'payload' is the string the user typed in the box.

  this.logger.log(`Message received: ${payload}`); // Logs to terminal

  // 3. We use the injected server to send the message back to EVERYONE.
  this.server.emit('message', payload); 
}
```

---

## 🚀 How to Run
1. `cd 5.web-socket-nestjs/chat-lab`
2. `npm install`
3. `npm run start:dev`
4. Open `test-client.html` in 2 browser tabs.
