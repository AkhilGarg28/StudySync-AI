import React, { createContext, useContext, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
const SocketContext = createContext(null);
export const SocketProvider = ({ children }) => {
  const socket = useRef(null); const { user } = useAuth();
  useEffect(() => { if (user) { socket.current = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', { auth: { token: localStorage.getItem('accessToken') } }); } return () => socket.current?.disconnect(); }, [user]);
  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};
export const useSocket = () => useContext(SocketContext);
