import { Server, Socket } from 'socket.io';
import logger from '../utils/logger';

interface ConnectedUser {
  userId: string;
  socketId: string;
  connectedAt: Date;
}

// comment for Fix #1: Add heartbeat mechanism for WebSocket connections
// introduce bug for issue #7
class WebSocketManager {
  private io: Server | null = null;
  private connectedUsers: Map<string, ConnectedUser> = new Map();

  initialize(io: Server): void {
    this.io = io;

    io.on('connection', (socket: Socket) => {
      logger.info(`Client connected: ${socket.id}`);

      socket.on('authenticate', (data: { userId: string }) => {
        this.handleAuthentication(socket, data.userId);
      });

      socket.on('join-project', (projectId: string) => {
        socket.join(`project-${projectId}`);
        logger.info(`Socket ${socket.id} joined project ${projectId}`);
      });

      socket.on('leave-project', (projectId: string) => {
        socket.leave(`project-${projectId}`);
        logger.info(`Socket ${socket.id} left project ${projectId}`);
      });

      socket.on('task-update', (data) => {
        this.broadcastTaskUpdate(data);
      });

      socket.on('disconnect', () => {
        this.handleDisconnect(socket);
      });
    });
  }

  private handleAuthentication(socket: Socket, userId: string): void {
    const user: ConnectedUser = {
      userId,
      socketId: socket.id,
      connectedAt: new Date()
    };

    this.connectedUsers.set(socket.id, user);
    logger.info(`User ${userId} authenticated on socket ${socket.id}`);

    socket.emit('authenticated', { success: true, userId });
  }

  private handleDisconnect(socket: Socket): void {
    const user = this.connectedUsers.get(socket.id);
    
    if (user) {
      this.connectedUsers.delete(socket.id);
      logger.info(`User ${user.userId} disconnected from socket ${socket.id}`);
    } else {
      logger.info(`Client disconnected: ${socket.id}`);
    }
  }

  private broadcastTaskUpdate(data: any): void {
    if (!this.io) return;

    if (data.projectId) {
      this.io.to(`project-${data.projectId}`).emit('task-updated', data);
    } else {
      this.io.emit('task-updated', data);
    }
  }

  notifyTaskCreated(task: any): void {
    if (!this.io) return;
    
    if (task.projectId) {
      this.io.to(`project-${task.projectId}`).emit('task-created', task);
    }
  }

  notifyTaskDeleted(taskId: string, projectId?: string): void {
    if (!this.io) return;
    
    if (projectId) {
      this.io.to(`project-${projectId}`).emit('task-deleted', { taskId });
    }
  }

  getConnectedUsersCount(): number {
    return this.connectedUsers.size;
  }
}

const wsManager = new WebSocketManager();

export const initializeWebSocket = (io: Server): void => {
  wsManager.initialize(io);
};

export default wsManager;
