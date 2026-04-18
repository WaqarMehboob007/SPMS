/**
 * useProjects Custom Hook
 * 
 * Purpose: Centralized project state management and CRUD operations
 * Provides methods to load, create, update, and delete projects
 * Data persists to localStorage via the storage module
 * 
 * This hook is used by:
 * - ProjectTable component
 * - ProjectDetailHeader component
 * - Dashboard components
 * - Any page/component needing project data
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { Project, ProjectFormData } from '@/lib/types';
import { storage } from '@/lib/storage';
import { MOCK_PROJECTS } from '@/lib/constants';

/**
 * useProjects Hook
 * 
 * State managed:
 * - projects: Array of all projects
 * - loading: Boolean flag during data loading
 * - error: Error message if loading fails
 * 
 * @returns {Object} Object containing:
 *   - projects: Project[] - Array of all projects
 *   - loading: boolean - Loading state
 *   - error: string | null - Error message
 *   - getProjectById: (id: string) => Project | undefined
 *   - createProject: (data: ProjectFormData) => Project
 *   - updateProject: (id: string, updates: Partial<Project>) => void
 *   - deleteProject: (id: string) => void
 */
export function useProjects() {
  // All projects in the system
  const [projects, setProjects] = useState<Project[]>([]);
  
  // Loading state while fetching projects from storage
  const [loading, setLoading] = useState(true);
  
  // Error message if project loading fails
  const [error, setError] = useState<string | null>(null);

  /**
   * Initialize projects on component mount
   * Loads from localStorage, defaults to MOCK_PROJECTS if empty
   * Simulates API call with 300ms delay
   */
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        // Simulate API call delay for more realistic UX
        await new Promise(resolve => setTimeout(resolve, 300));
        const stored = storage.getProjects();
        // Use mock data if no stored projects
        setProjects(stored.length > 0 ? stored : MOCK_PROJECTS);
      } catch (err) {
        setError('Failed to load projects');
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  /**
   * getProjectById - Retrieves a specific project by ID
   * 
   * Purpose: Find a single project for display or detail pages
   * 
   * @param {string} id - Project ID to search for
   * @returns {Project | undefined} Project object or undefined if not found
   */
  const getProjectById = useCallback((id: string) => {
    return projects.find(p => p.id === id);
  }, [projects]);

  /**
   * createProject - Creates a new project
   * 
   * Purpose: Add a new project to the system
   * 
   * Implementation:
   * 1. Creates new Project object from ProjectFormData
   * 2. Generates unique ID using timestamp: 'proj-{timestamp}'
   * 3. Sets initial status to 'on-track', progress to 0%
   * 4. Initializes empty milestones and team members arrays
   * 5. Adds to projects array and persists to storage
   * 
   * @param {ProjectFormData} data - Project form submission data
   * @returns {Project} Created project object
   */
  const createProject = useCallback((data: ProjectFormData) => {
    // Create new project object with all necessary fields
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: data.name,
      status: 'on-track', // Initial status
      progress: 0, // Starting at 0% completion
      // Director object (minimal, full data would come from API)
      director: { id: data.directorId, email: '', name: '', role: 'project_manager' },
      // Coordinator object
      coordinator: { id: data.coordinatorId, email: '', name: '', role: 'team_member' },
      type: data.type,
      approvedBudget: data.approvedBudget,
      expenditure: 0, // No expenditure yet
      startDate: data.startDate,
      endDate: data.endDate,
      description: data.description,
      milestones: [], // Empty initially
      teamMembers: [] // Will be populated later
    };

    // Add to array and persist
    const updated = [...projects, newProject];
    setProjects(updated);
    storage.setProjects(updated);
    return newProject;
  }, [projects]);

  /**
   * updateProject - Updates an existing project
   * 
   * Purpose: Modify project details (status, progress, budget, etc.)
   * 
   * @param {string} id - Project ID to update
   * @param {Partial<Project>} updates - Partial project object with fields to update
   */
  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    // Find and update the specific project
    const updated = projects.map(p =>
      p.id === id ? { ...p, ...updates } : p
    );
    setProjects(updated);
    storage.setProjects(updated);
  }, [projects]);

  /**
   * deleteProject - Removes a project from the system
   * 
   * Purpose: Delete a project and all associated data
   * 
   * @param {string} id - Project ID to delete
   */
  const deleteProject = useCallback((id: string) => {
    // Filter out the project with matching ID
    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    storage.setProjects(updated);
  }, [projects]);

  /**
   * Return hook interface: All state and methods for external use
   * Components access this via: const { projects, createProject, ... } = useProjects();
   */
  return {
    projects,
    loading,
    error,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
  };
}
