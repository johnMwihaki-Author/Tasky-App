import { create } from "zustand";

interface User {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  avatarUrl?: string;
}

interface AuthStore {
  user: User | null;
  token: string | null; 
  isLogin: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isLogin: false,
  login: (user, token) => set({ user, token, isLogin: true }),
  logout: () => set({ user: null, token: null, isLogin: false }),
}));
