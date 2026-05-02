import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';

export const useStreak = () => {
  const { user } = useAuth();
  return useMemo(() => ({ streak: user?.streak || 0, maxStreak: user?.maxStreak || 0 }), [user]);
};
