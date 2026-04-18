/**
 * AuthContext Component
 * 
 * Purpose: Provides global authentication state management for the entire application
 * This context manages user login, registration, logout, and profile updates
 * Uses browser localStorage for persistent authentication via the storage module
 * 
 * Key Features:
 * - User session persistence across page reloads
 * - Mock authentication using MOCK_USERS
 * - Password validation (hardcoded 'password123' for demo)
 * - User registration with new user creation
 * - Error handling for auth failures
 * - Loading states during auth operations
 */

'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '@/lib/types';
import { storage, initializeStorage } from '@/lib/storage';
import { MOCK_USERS } from '@/lib/constants';

/**
 * AuthContextType Interface
 * Extends AuthState with auth methods
 * 
 * @property {Function} login - Authenticates user with email and password
 * @property {Function} register - Creates new user account
 * @property {Function} logout - Clears authentication and removes session
 * @property {Function} updateProfile - Updates current user's profile information
 */
interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider Component
 * 
 * Purpose: Wraps the application with authentication context
 * Manages all auth state and provides auth methods to child components
 * Initializes with stored session on mount
 * 
 * State managed:
 * - user: Current logged-in user or null
 * - isAuthenticated: Boolean flag for auth status
 * - loading: Boolean flag for pending auth operations
 * - error: Error message from last auth failure
 * 
 * Props:
 * - children: React components to wrap with auth context
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  // Current user object, null if not authenticated
  const [user, setUser] = useState<User | null>(null);
  
  // Authentication flag - true if user is logged in
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Loading flag during async auth operations (login, register)
  const [loading, setLoading] = useState(true);
  
  // Error message from last failed auth operation
  const [error, setError] = useState<string | null>(null);

  /**
   * Initialize authentication on component mount
   * Checks localStorage for saved user session
   * If found, restores user and sets authenticated state
   * Called once when AuthProvider mounts
   */
  useEffect(() => {
    initializeStorage();
    const savedAuth = storage.getAuth();
    if (savedAuth && savedAuth.user) {
      setUser(savedAuth.user);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  /**
   * login - Authenticates user with email and password
   * 
   * Purpose: 
   * 1. Validates email exists in MOCK_USERS
   * 2. Validates password (hardcoded 'password123' for demo)
   * 3. Sets user and authenticated state on success
   * 4. Stores auth token and user in localStorage via storage module
   * 5. Clears error on success or sets error message on failure
   * 
   * Implementation notes:
   * - Uses 500ms timeout to simulate API latency
   * - Throws error if user not found or password invalid
   * - Mock token format: 'mock-token-{userId}'
   * 
   * @param {string} email - User's email address to authenticate
   * @param {string} password - User's password (must be 'password123' for demo)
   * @throws {Error} If user not found or password is invalid
   */
  const login = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);

      // Simulate API call delay for realism
      await new Promise(resolve => setTimeout(resolve, 500));

      // Find user by email (mock authentication)
      const mockUser = MOCK_USERS.find(u => u.email === email);

      if (!mockUser) {
        throw new Error('User not found');
      }

      // Mock password validation (hardcoded for demo)
      if (password !== 'password123') {
        throw new Error('Invalid password');
      }

      // Update state on successful login
      setUser(mockUser);
      setIsAuthenticated(true);
      
      // Persist to localStorage via storage module
      storage.setAuth({ user: mockUser, token: `mock-token-${mockUser.id}` });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * register - Creates a new user account
   * 
   * Purpose: 
   * 1. Validates email is not already registered in MOCK_USERS
   * 2. Creates new User object with unique ID based on timestamp
   * 3. Sets role to 'team_member' for new registrations
   * 4. Sets user and authenticated state on success
   * 5. Stores auth token and user in localStorage
   * 
   * Implementation notes:
   * - Uses 500ms timeout to simulate API latency
   * - User ID generated as: 'user-{timestamp}'
   * - New users default to 'team_member' role
   * - Phone and location fields initialized as empty strings
   * 
   * @param {string} name - New user's full name
   * @param {string} email - New user's email address
   * @param {string} password - New user's password (not validated during registration in demo)
   * @throws {Error} If email already registered
   */
  const register = async (name: string, email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);

      // Simulate API call delay for realism
      await new Promise(resolve => setTimeout(resolve, 500));

      // Check if user already exists
      if (MOCK_USERS.some(u => u.email === email)) {
        throw new Error('User already exists');
      }

      // Create new user with unique ID based on timestamp
      const newUser: User = {
        id: `user-${Date.now()}`,
        email,
        name,
        role: 'team_member', // Default role for new registrations
        phone: '',
        location: ''
      };

      // Update state on successful registration
      setUser(newUser);
      setIsAuthenticated(true);
      
      // Persist to localStorage via storage module
      storage.setAuth({ user: newUser, token: `mock-token-${newUser.id}` });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * logout - Clears authentication and removes user session
   * 
   * Purpose:
   * 1. Sets user to null
   * 2. Sets isAuthenticated to false
   * 3. Clears localStorage via storage.clearAuth()
   * 
   * Implementation notes:
   * - Synchronous operation (no API call needed)
   * - Removes all auth data from storage
   * - User should be redirected to login page by router guard
   */
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    storage.clearAuth();
  };

  /**
   * updateProfile - Updates authenticated user's profile
   * 
   * Purpose:
   * 1. Updates the current user object in state
   * 2. Persists changes to localStorage via storage module
   * 
   * Usage: Called when user updates their profile information
   * like name, phone, location, etc.
   * 
   * @param {User} updatedUser - User object with updated fields
   */
  const updateProfile = (updatedUser: User) => {
    setUser(updatedUser);
    storage.setAuth({ user: updatedUser });
  };

  /**
   * Build context value object with state and methods
   * This is passed to all child components via AuthContext.Provider
   */
  const value: AuthContextType = {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuth Custom Hook
 * 
 * Purpose: Provides access to authentication context in any component
 * Must be used within AuthProvider or will throw an error
 * 
 * Usage in components:
 * const { user, isAuthenticated, login, logout } = useAuth();
 * 
 * Returns: AuthContextType containing auth state and methods
 * 
 * @throws {Error} If called outside of AuthProvider component
 * 
 * @returns {AuthContextType} Auth state and methods:
 *   - user: Current User or null
 *   - isAuthenticated: Boolean auth status
 *   - loading: Boolean loading state
 *   - error: Error message or null
 *   - login, register, logout, updateProfile: Auth methods
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
