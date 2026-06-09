// CoreSync AI - Real-time Socket.IO Gateway
import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: '/realtime',
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  // Active rooms log
  private activeConnections = new Map<string, string>(); // socketId -> userId

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.activeConnections.set(client.id, userId);
      // Join general alerts room
      client.join('organization-alerts');
      console.log(`User ${userId} connected via WebSockets (socket: ${client.id})`);
    }
  }

  handleDisconnect(client: Socket) {
    const userId = this.activeConnections.get(client.id);
    if (userId) {
      this.activeConnections.delete(client.id);
      console.log(`User ${userId} disconnected from WebSockets.`);
    }
  }

  // Subscribe to Chat Messages
  @SubscribeMessage('sendMessage')
  handleMessage(
    @MessageBody() data: { roomId: string; senderId: string; senderName: string; content: string },
    @ConnectedSocket() client: Socket
  ) {
    console.log(`Message in room ${data.roomId} from ${data.senderName}: ${data.content}`);
    // Relay message to the specific room
    this.server.to(data.roomId).emit('messageReceived', {
      ...data,
      timestamp: new Date().toISOString(),
    });
  }

  // User enters a project/department room
  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() data: { roomId: string; userId: string },
    @ConnectedSocket() client: Socket
  ) {
    client.join(data.roomId);
    console.log(`User ${data.userId} joined room ${data.roomId}`);
    client.to(data.roomId).emit('userJoined', { userId: data.userId });
  }

  // Dispatch an alert across the company (e.g., HR announcement)
  sendAnnounce(title: string, message: string) {
    this.server.to('organization-alerts').emit('announcement', {
      title,
      message,
      timestamp: new Date().toISOString(),
    });
  }

  // Dispatch individual notification
  sendUserNotification(userId: string, type: string, text: string) {
    // Find socket connected to this userId
    for (const [socketId, activeId] of this.activeConnections.entries()) {
      if (activeId === userId) {
        this.server.to(socketId).emit('notification', {
          type,
          text,
          timestamp: new Date().toISOString(),
        });
      }
    }
  }

  // Trigger Cybercrime Alert to Security team
  broadcastSecurityIncident(reportId: string, title: string, severity: string) {
    this.server.to('organization-alerts').emit('securityIncident', {
      reportId,
      title,
      severity,
      timestamp: new Date().toISOString(),
    });
  }
}
