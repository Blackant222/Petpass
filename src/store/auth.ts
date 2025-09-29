import type { UserRole } from '@/lib/types';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type AuthState = {
  isLoggedIn: boolean;
  role: UserRole | null;
  tempRole: UserRole | null;
};

type AuthActions = {
  login: (role: UserRole) => void;
  logout: () => void;
  setTempRole: (role: UserRole) => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      role: null,
      tempRole: null,
      login: (role) => set({ isLoggedIn: true, role, tempRole: null }),
      logout: () => set({ isLoggedIn: false, role: null }),
      setTempRole: (role) => set({ tempRole: role }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
