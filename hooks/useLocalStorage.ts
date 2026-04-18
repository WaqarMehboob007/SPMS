/**
 * useLocalStorage Custom Hook
 * 
 * Purpose: Synchronize React state with browser's localStorage
 * Provides a useState-like interface that persists data across browser sessions
 * 
 * Typical usage: useLocalStorage('theme', 'light')
 * Returns: [value, setValue] similar to useState but with persistence
 */

'use client';

import { useState, useEffect } from 'react';

/**
 * useLocalStorage - Hook for managing state in localStorage
 * 
 * Purpose:
 * 1. Reads initial value from localStorage on mount
 * 2. Keeps React state synchronized with storage
 * 3. Provides setState-like interface for updating and persisting data
 * 
 * Key features:
 * - Handles SSR compatibility (checks for window object)
 * - Automatically JSON serializes/deserializes values
 * - Handles mount state to prevent hydration mismatches
 * - Error handling for corrupted localStorage data
 * 
 * Generic type: <T> allows type-safe storage of any JSON-serializable data
 * 
 * @template T - The type of value to store
 * @param {string} key - localStorage key name
 * @param {T} initialValue - Default value if key not in storage
 * @returns {[T, (value: T | ((val: T) => T)) => void]} Tuple with value and setter
 *   - value: Current value (from storage or initial)
 *   - setValue: Function to update value and persist to storage
 * 
 * @example
 * const [theme, setTheme] = useLocalStorage('theme', 'light');
 * // Later: setTheme('dark') - updates state and localStorage
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  // Store the value in state
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  
  // Track if component is mounted (for SSR compatibility)
  const [mounted, setMounted] = useState(false);

  /**
   * Initialize from localStorage on component mount
   * 
   * Process:
   * 1. Check if window exists (SSR compatibility)
   * 2. Try to read value from localStorage by key
   * 3. Parse JSON or use initial value if parse fails
   * 4. Set mounted flag to prevent hydration mismatches
   * 5. Catches errors gracefully (corrupted localStorage data)
   */
  useEffect(() => {
    try {
      // SSR check: window is undefined on server
      if (typeof window === 'undefined') {
        return;
      }
      // Try to get item from localStorage
      const item = window.localStorage.getItem(key);
      if (item) {
        // Parse JSON value from storage
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      // Log error but don't crash (corrupted data scenario)
      console.log(error);
    }
    // Mark as mounted to indicate hydration is complete
    setMounted(true);
  }, [key]);

  /**
   * setValue - Updates state and persists to localStorage
   * 
   * Supports both direct values and updater functions (like useState)
   * 
   * @param {T | ((val: T) => T)} value - New value or updater function
   * 
   * @example
   * setTheme('dark'); // Direct value
   * setTheme(prev => prev === 'light' ? 'dark' : 'light'); // Updater function
   */
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Handle updater function like setState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Update React state
      setStoredValue(valueToStore);
      // Persist to localStorage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      // Log error but don't crash (quota exceeded, etc.)
      console.log(error);
    }
  };

  // Return state tuple like useState
  return [storedValue, setValue];
}

/**
 * useSessionStorage - Hook for managing state in sessionStorage
 * 
 * Purpose:
 * Similar to useLocalStorage but uses sessionStorage
 * Data persists only for the current browser session/tab
 * Automatically cleared when tab is closed
 * 
 * Useful for: temporary UI state, page-specific settings
 * 
 * @template T - The type of value to store
 * @param {string} key - sessionStorage key name
 * @param {T} initialValue - Default value if key not in storage
 * @returns {[T, (value: T) => void]} Tuple with value and setter
 *   - Note: setter takes direct value, not updater function
 */
export function useSessionStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Store the value in state
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  /**
   * Initialize from sessionStorage on component mount
   * 
   * Process: Similar to useLocalStorage
   */
  useEffect(() => {
    try {
      // SSR check
      if (typeof window === 'undefined') {
        return;
      }
      // Get from sessionStorage (not localStorage)
      const item = window.sessionStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.log(error);
    }
  }, [key]);

  /**
   * setValue - Updates state and persists to sessionStorage
   * 
   * Note: Takes direct value only (no updater function support)
   * 
   * @param {T} value - New value to store
   */
  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      // Persist to sessionStorage
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}
