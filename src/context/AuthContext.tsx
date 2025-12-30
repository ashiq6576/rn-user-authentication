import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  loading: boolean;
  initializing: boolean;
}

const STORAGE_KEY = '@auth_user';
const REGISTERED_USERS_KEY = '@registered_users';

interface RegisteredUser {
  email: string;
  password: string; // In a real app, this would be a hash
  name: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading stored user:', error);
    } finally {
      setInitializing(false);
    }
  };

  const saveUser = async (userData: User) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const getRegisteredUsers = async (): Promise<RegisteredUser[]> => {
    try {
      const stored = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading registered users:', error);
      return [];
    }
  };

  const saveRegisteredUser = async (user: RegisteredUser) => {
    try {
      const registeredUsers = await getRegisteredUsers();
      // Check if user already exists
      const existingUserIndex = registeredUsers.findIndex(
        u => u.email.toLowerCase() === user.email.toLowerCase()
      );
      
      if (existingUserIndex >= 0) {
        // Update existing user
        registeredUsers[existingUserIndex] = user;
      } else {
        // Add new user
        registeredUsers.push(user);
      }
      
      await AsyncStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));
    } catch (error) {
      console.error('Error saving registered user:', error);
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      // Validate email format
      if (!email.trim()) {
        setLoading(false);
        return { success: false, error: 'Email is required' };
      }

      if (!validateEmail(email.trim())) {
        setLoading(false);
        return { success: false, error: 'Invalid email format' };
      }

      if (!password) {
        setLoading(false);
        return { success: false, error: 'Password is required' };
      }

      // Simulate API call
      await new Promise<void>(resolve => setTimeout(() => resolve(), 1000));
      
      // Check if user is registered
      const registeredUsers = await getRegisteredUsers();
      const normalizedEmail = email.trim().toLowerCase();
      const registeredUser = registeredUsers.find(
        u => u.email.toLowerCase() === normalizedEmail
      );

      if (!registeredUser) {
        setLoading(false);
        return { 
          success: false, 
          error: 'Account not created. Please sign up first.' 
        };
      }

      // Verify password (in a real app, this would compare hashes)
      if (registeredUser.password !== password) {
        setLoading(false);
        return { success: false, error: 'Invalid password' };
      }

      // Login successful
      const userData = { 
        email: registeredUser.email, 
        name: registeredUser.name 
      };
      await saveUser(userData);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const signup = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      // Validate all fields
      if (!name.trim()) {
        setLoading(false);
        return { success: false, error: 'Name is required' };
      }

      if (!email.trim()) {
        setLoading(false);
        return { success: false, error: 'Email is required' };
      }

      if (!validateEmail(email.trim())) {
        setLoading(false);
        return { success: false, error: 'Invalid email format' };
      }

      if (!password) {
        setLoading(false);
        return { success: false, error: 'Password is required' };
      }

      if (password.length < 6) {
        setLoading(false);
        return { success: false, error: 'Password must be at least 6 characters' };
      }

      // Check if user already exists
      const registeredUsers = await getRegisteredUsers();
      const normalizedEmail = email.trim().toLowerCase();
      const existingUser = registeredUsers.find(
        u => u.email.toLowerCase() === normalizedEmail
      );

      if (existingUser) {
        setLoading(false);
        return { success: false, error: 'Email already registered. Please sign in instead.' };
      }

      // Simulate API call
      await new Promise<void>(resolve => setTimeout(() => resolve(), 1000));
      
      // Save registered user
      const registeredUser: RegisteredUser = {
        email: email.trim(),
        password: password, // In a real app, this would be hashed
        name: name.trim(),
      };
      await saveRegisteredUser(registeredUser);

      // Also save as current user
      const userData = { email: email.trim(), name: name.trim() };
      await saveUser(userData);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: 'Signup failed. Please try again.' };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        loading,
        initializing,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

