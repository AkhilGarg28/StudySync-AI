import React, { createContext, useContext, useMemo, useState } from 'react';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const push = (notification) => {
    const item = { id: crypto.randomUUID?.() || String(Date.now()), ...notification };
    setItems((prev) => [item, ...prev].slice(0, 50));
    return item;
  };

  const markRead = (id) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  const clearAll = () => setItems([]);

  const value = useMemo(() => ({ items, push, markRead, clearAll }), [items]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
};
