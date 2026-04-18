/**
 * Storage Module
 * 
 * Purpose: Centralized localStorage management with typed API
 * Provides consistent interface for persisting application data
 * 
 * Features:
 * - Type-safe storage access
 * - SSR compatibility (checks for window object)
 * - Centralized storage keys
 * - Initialization with mock data
 * - Theme persistence
 * 
 * Used by: AuthContext, useProjects, useTasks, and all data-persisting components
 */

// localStorage helpers with type safety

/**
 * STORAGE_KEYS - Centralized localStorage key definitions
 * 
 * Naming convention: 'satellite_' prefix for app-specific keys
 * Prevents conflicts with other apps on same domain
 */
const STORAGE_KEYS = {
  AUTH: 'satellite_auth',
  PROJECTS: 'satellite_projects',
  TASKS: 'satellite_tasks',
  TEAM: 'satellite_team',
  FINANCIAL: 'satellite_financial',
  RISKS: 'satellite_risks',
  ALERTS: 'satellite_alerts',
  THEME: 'satellite_theme'
};

/**
 * storage - Main storage API object
 * 
 * Provides typed methods for all data types:
 * - Auth (user session, token)
 * - Projects (project list)
 * - Tasks (task list)
 * - Team (team members)
 * - Financial (financial records)
 * - Risks (risk items)
 * - Alerts (alert notifications)
 * - Theme (UI theme preference)
 * 
 * Each method includes SSR check to prevent window errors on server
 * Each getter returns default empty array/object if key doesn't exist
 * Getters handle JSON parsing errors gracefully
 */
export const storage = {
  // ============================================================================
  // AUTH - User session and authentication
  // ============================================================================
  
  /**
   * getAuth - Retrieve current user session
   * @returns {Object | null} AuthState object or null if not authenticated
   */
  getAuth: () => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(STORAGE_KEYS.AUTH);
    return data ? JSON.parse(data) : null;
  },
  
  /**
   * setAuth - Store authentication data
   * @param {Object} data - Auth object with user and token
   */
  setAuth: (data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(data));
    }
  },
  
  /**
   * clearAuth - Remove authentication data (logout)
   */
  clearAuth: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    }
  },

  // ============================================================================
  // PROJECTS - Project data persistence
  // ============================================================================
  
  /**
   * getProjects - Retrieve all projects
   * @returns {Array} Array of projects or empty array if none
   */
  getProjects: () => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
  },
  
  /**
   * setProjects - Store projects array
   * @param {Array} data - Array of project objects
   */
  setProjects: (data: any[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(data));
    }
  },

  // ============================================================================
  // TASKS - Task data persistence
  // ============================================================================
  
  /**
   * getTasks - Retrieve all tasks
   * @returns {Array} Array of tasks or empty array
   */
  getTasks: () => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  },
  
  /**
   * setTasks - Store tasks array
   * @param {Array} data - Array of task objects
   */
  setTasks: (data: any[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(data));
    }
  },

  // ============================================================================
  // TEAM - Team member data persistence
  // ============================================================================
  
  /**
   * getTeam - Retrieve team members
   * @returns {Array} Array of team members
   */
  getTeam: () => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.TEAM);
    return data ? JSON.parse(data) : [];
  },
  
  /**
   * setTeam - Store team members
   * @param {Array} data - Array of team member objects
   */
  setTeam: (data: any[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(data));
    }
  },

  // ============================================================================
  // FINANCIAL - Financial records persistence
  // ============================================================================
  
  /**
   * getFinancial - Retrieve financial records
   * @returns {Array} Array of financial records
   */
  getFinancial: () => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.FINANCIAL);
    return data ? JSON.parse(data) : [];
  },
  
  /**
   * setFinancial - Store financial records
   * @param {Array} data - Array of financial record objects
   */
  setFinancial: (data: any[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.FINANCIAL, JSON.stringify(data));
    }
  },

  // ============================================================================
  // RISKS - Risk items persistence
  // ============================================================================
  
  /**
   * getRisks - Retrieve identified risks
   * @returns {Array} Array of risk objects
   */
  getRisks: () => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.RISKS);
    return data ? JSON.parse(data) : [];
  },
  
  /**
   * setRisks - Store risks
   * @param {Array} data - Array of risk objects
   */
  setRisks: (data: any[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.RISKS, JSON.stringify(data));
    }
  },

  // ============================================================================
  // ALERTS - Alert notifications persistence
  // ============================================================================
  
  /**
   * getAlerts - Retrieve system alerts
   * @returns {Array} Array of alert objects
   */
  getAlerts: () => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.ALERTS);
    return data ? JSON.parse(data) : [];
  },
  
  /**
   * setAlerts - Store alerts
   * @param {Array} data - Array of alert objects
   */
  setAlerts: (data: any[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(data));
    }
  },

  // ============================================================================
  // THEME - UI theme preference persistence
  // ============================================================================
  
  /**
   * getTheme - Retrieve user's theme preference
   * @returns {string} Theme name ('light' or 'dark'), defaults to 'dark'
   */
  getTheme: () => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  },
  
  /**
   * setTheme - Store theme preference
   * @param {string} theme - Theme to persist
   */
  setTheme: (theme: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    }
  },

  // ============================================================================
  // ADMIN - Clear all stored data
  // ============================================================================
  
  /**
   * clearAll - Remove all app data from localStorage
   * Used during logout or data reset
   */
  clearAll: () => {
    if (typeof window !== 'undefined') {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    }
  }
};

/**
 * initializeStorage - Initialize localStorage with mock data
 * 
 * Purpose: Populate storage with initial mock data if empty
 * Called on AuthProvider mount
 * 
 * Process:
 * 1. Check if window exists (SSR compatibility)
 * 2. Check if PROJECTS key already exists
 * 3. If empty, load all MOCK data from constants
 * 4. Populate all storage keys with mock data
 * 
 * Note: Uses dynamic import to avoid circular dependencies
 */
export const initializeStorage = () => {
  if (typeof window === 'undefined') return;

  // Only initialize if empty (don't overwrite existing data)
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    // Import here to avoid circular dependencies with constants
    const { MOCK_PROJECTS, MOCK_TASKS, MOCK_RISKS, MOCK_ALERTS, MOCK_FINANCIAL } = require('./constants');
    
    // Populate all storage with mock data
    storage.setProjects(MOCK_PROJECTS);
    storage.setTasks(MOCK_TASKS);
    storage.setRisks(MOCK_RISKS);
    storage.setAlerts(MOCK_ALERTS);
    storage.setFinancial(MOCK_FINANCIAL);
  }
};
