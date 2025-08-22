import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, auth, initializeDemoData } from '../lib/localStorage';

interface AuthContextType {
  currentUser: User | null;
  userProfile: User | null;
  loading: boolean;
  signup: (email: string, password: string, profileData: Omit<User, 'id' | 'email' | 'password' | 'createdAt' | 'updatedAt' | 'roles'>) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize demo data
    initializeDemoData();
    
    // Check for existing user session
    const user = auth.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setUserProfile(user);
    }
    setLoading(false);
  }, []);

  const signup = async (email: string, password: string, profileData: Omit<User, 'id' | 'email' | 'password' | 'createdAt' | 'updatedAt' | 'roles'>) => {
    const user = await auth.signup(email, password, profileData);
    setCurrentUser(user);
    setUserProfile(user);
  };

  const login = async (email: string, password: string) => {
    const user = await auth.login(email, password);
    setCurrentUser(user);
    setUserProfile(user);
  };

  const loginWithGoogle = async () => {
    const user = await auth.loginWithGoogle();
    setCurrentUser(user);
    setUserProfile(user);
  };

  const logout = async () => {
    await auth.logout();
    setCurrentUser(null);
    setUserProfile(null);
  };

  const resetPassword = async (email: string) => {
    await auth.resetPassword(email);
  };

  const updateProfile = async (data: Partial<User>) => {
    const updatedUser = await auth.updateProfile(data);
    setCurrentUser(updatedUser);
    setUserProfile(updatedUser);
  };

  const value = {
    currentUser,
    userProfile,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};