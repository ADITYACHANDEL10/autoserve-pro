import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import socket, { connectSocket, disconnectSocket } from '../utils/socket';
import { socketRequestNew, socketRequestUpdated, socketRequestDeleted } from '../store/slices/requestSlice';
import { socketMechanicStatus } from '../store/slices/mechanicSlice';
import { socketNotifNew } from '../store/slices/notificationSlice';

const useSocket = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    connectSocket();

    socket.on('request:new', (data) => {
      dispatch(socketRequestNew(data));
    });

    socket.on('request:updated', (data) => {
      dispatch(socketRequestUpdated(data));
    });

    socket.on('request:deleted', (data) => {
      dispatch(socketRequestDeleted(data));
    });

    socket.on('mechanic:status', (data) => {
      dispatch(socketMechanicStatus(data));
    });

    socket.on('notification:new', (data) => {
      dispatch(socketNotifNew(data));
    });

    return () => {
      socket.off('request:new');
      socket.off('request:updated');
      socket.off('request:deleted');
      socket.off('mechanic:status');
      socket.off('notification:new');
      disconnectSocket();
    };
  }, [dispatch]);
};

export default useSocket;
