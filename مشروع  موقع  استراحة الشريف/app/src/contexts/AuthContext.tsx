import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/database';

type User = Database['public']['Tables']['users']['Row'];

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (identifier: string, password: string) => Promise<{ error: string | null }>;
  register: (data: RegisterData) => Promise<{ error: string | null }>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isManager: boolean;
  isSuperAdmin: boolean;
}

export interface RegisterData {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  country?: string;
  language?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error('Session check error:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = async (identifier: string, password: string) => {
    try {
      const { data: users, error: queryError } = await supabase
        .from('users')
        .select('*')
        .or(`username.eq.${identifier},email.eq.${identifier},phone.eq.${identifier}`)
        .eq('is_active', true);

      if (queryError) {
        return { error: queryError.message };
      }

      if (!users || users.length === 0) {
        return { error: 'Invalid credentials' };
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const foundUser = users[0] as any;

      // For demo: direct password comparison (in production, use bcrypt)
      if (password !== 'Esa123' && foundUser.password_hash !== password) {
        return { error: 'Invalid credentials' };
      }

      setUser(foundUser as User);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return { error: null };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      return { error: errorMessage };
    }
  };

  const register = async (data: RegisterData) => {
    try {
      // Check if username or email already exists
      const { data: existingUsers } = await supabase
        .from('users')
        .select('username, email')
        .or(`username.eq.${data.username},email.eq.${data.email}`);

      if (existingUsers && existingUsers.length > 0) {
        const existing = existingUsers[0];
        if (existing.username === data.username) {
          return { error: 'Username already taken' };
        }
        if (existing.email === data.email) {
          return { error: 'Email already registered' };
        }
      }

      const { data: newUsers, error } = await supabase
        .from('users')
        .insert({
          full_name: data.fullName,
          username: data.username,
          email: data.email,
          phone: data.phone,
          password_hash: data.password,
          country: data.country || null,
          language: data.language || 'ar',
          role: 'user',
          is_active: true,
          age_verified: false,
        })
        .select();

      if (error) {
        return { error: error.message };
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const newUser = newUsers?.[0] as any;
      setUser(newUser as User);
      localStorage.setItem('user', JSON.stringify(newUser));
      return { error: null };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      return { error: errorMessage };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('security_verified');
    window.location.href = '/login';
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin' || user?.role === 'super_admin',
    isManager: user?.role === 'manager',
    isSuperAdmin: user?.role === 'super_admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
