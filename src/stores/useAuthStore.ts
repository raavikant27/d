import { create } from 'zustand';
import type { User } from '@/types/user';

interface SignupData {
  name: string;
  email: string;
  password: string;
}

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  checkAuth: () => void;
}

// Mock users storage (in real app, this would come from API)
const getStoredUsers = (): Array<{ id: string; email: string; password: string; name: string; avatar?: string }> => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('mock_users');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  // Default demo users
  const defaultUsers = [
    { id: '1', email: 'demo@creatorhub.com', password: 'demo123', name: 'Demo User', avatar: undefined },
    { id: '2', email: 'test@example.com', password: 'test123', name: 'Test User', avatar: undefined },
  ];
  localStorage.setItem('mock_users', JSON.stringify(defaultUsers));
  return defaultUsers;
};

// Get initial auth state from localStorage
const getInitialAuth = (): User | null => {
  if (typeof window === 'undefined') return null;
  const savedUser = localStorage.getItem('user');
  if (savedUser) {
    try {
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  }
  return null;
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: getInitialAuth(),
  isAuthenticated: !!getInitialAuth(),

  login: async (email: string, password: string) => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Find user (in real app, this would be an API call)
    const users = getStoredUsers();
    const mockUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (mockUser) {
      const user: User = {
        id: mockUser.id,
        email: mockUser.email,
        name: mockUser.name,
        avatar: mockUser.avatar,
      };

      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
      return true;
    }

    return false;
  },

  signup: async (data: SignupData) => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const users = getStoredUsers();

    // Check if user already exists
    if (users.find((u) => u.email === data.email)) {
      return { success: false, error: 'Email already registered' };
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email: data.email,
      password: data.password,
      name: data.name,
      avatar: undefined,
    };

    users.push(newUser);
    localStorage.setItem('mock_users', JSON.stringify(users));

    // Auto login after signup
    const user: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      avatar: newUser.avatar,
    };

    localStorage.setItem('user', JSON.stringify(user));
    set({ user, isAuthenticated: true });

    return { success: true };
  },

  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false });
  },

  checkAuth: () => {
    const user = getInitialAuth();
    set({ user, isAuthenticated: !!user });
  },
}));

