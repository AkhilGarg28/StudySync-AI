import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';

export const useCredits = () => {
  const { user } = useAuth();
  return useMemo(() => ({ credits: user?.credits || 0, canSpend: (amount) => (user?.credits || 0) >= amount }), [user]);
};
