// src/services/socket.js
import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect(token) {
    if (this.socket && this.socket.connected) {
      return this.socket;
    }

    this.socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      const userId = localStorage.getItem('userId');
      if (userId) {
        this.socket.emit('join_user', userId);
      }
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinTeam(teamId) {
    if (this.socket) {
      this.socket.emit('join_team', teamId);
    }
  }

  leaveTeam(teamId) {
    if (this.socket) {
      this.socket.emit('leave_team', teamId);
    }
  }

  sendMessage(teamId, message) {
    if (this.socket) {
      this.socket.emit('send_message', {
        teamId,
        senderId: message.senderId || localStorage.getItem('userId'),
        content: message.content,
        type: message.type || 'text'
      });
    }
  }

  onNewMessage(callback) {
    if (this.socket) {
      this.socket.on('new_message', callback);
    }
  }

  offNewMessage(callback) {
    if (this.socket) {
      if (callback) {
        this.socket.off('new_message', callback);
      } else {
        this.socket.off('new_message');
      }
    }
  }

  onUserJoined(callback) {
    if (this.socket) {
      this.socket.on('user_joined', callback);
    }
  }

  onUserLeft(callback) {
    if (this.socket) {
      this.socket.on('user_left', callback);
    }
  }

  onTeamUpdate(callback) {
    if (this.socket) {
      this.socket.on('team_update', callback);
    }
  }

  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }
}

const socketInstance = new SocketService();
export default socketInstance;
