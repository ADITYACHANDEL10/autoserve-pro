import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

const socket = io(SOCKET_URL, {
  autoConnect: false,
});

export const connectSocket = () => {
  socket.connect();
  socket.emit('join-dashboard');
};

export const disconnectSocket = () => {
  socket.disconnect();
};

export default socket;
