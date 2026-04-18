/**
 * useTasks Custom Hook
 * 
 * Purpose: Centralized task state management and CRUD operations
 * Provides methods to load, create, update, and delete tasks
 * Data persists to localStorage via the storage module
 * 
 * This hook is used by:
 * - TaskTable component
 * - TaskFormModal component
 * - Dashboard components
 * - Project detail pages
 * - Any component needing task data
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { Task, TaskFormData } from '@/lib/types';
import { storage } from '@/lib/storage';
import { MOCK_TASKS } from '@/lib/constants';

/**
 * useTasks Hook
 * 
 * State managed:
 * - tasks: Array of all tasks
 * - loading: Boolean flag during data loading
 * - error: Error message if loading fails
 * 
 * @returns {Object} Object containing:
 *   - tasks: Task[] - Array of all tasks
 *   - loading: boolean - Loading state
 *   - error: string | null - Error message
 *   - getTaskById: (id: string) => Task | undefined
 *   - getTasksByProject: (projectId: string) => Task[]
 *   - createTask: (data: TaskFormData) => Task
 *   - updateTask: (id: string, updates: Partial<Task>) => void
 *   - deleteTask: (id: string) => void
 */
export function useTasks() {
  // All tasks in the system
  const [tasks, setTasks] = useState<Task[]>([]);
  
  // Loading state while fetching tasks from storage
  const [loading, setLoading] = useState(true);
  
  // Error message if task loading fails
  const [error, setError] = useState<string | null>(null);

  /**
   * Initialize tasks on component mount
   * Loads from localStorage, defaults to MOCK_TASKS if empty
   * Simulates API call with 300ms delay
   */
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true);
        // Simulate API call delay for more realistic UX
        await new Promise(resolve => setTimeout(resolve, 300));
        const stored = storage.getTasks();
        // Use mock data if no stored tasks
        setTasks(stored.length > 0 ? stored : MOCK_TASKS);
      } catch (err) {
        setError('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  /**
   * getTaskById - Retrieves a specific task by ID
   * 
   * Purpose: Find a single task for display or editing
   * 
   * @param {string} id - Task ID to search for
   * @returns {Task | undefined} Task object or undefined if not found
   */
  const getTaskById = useCallback((id: string) => {
    return tasks.find(t => t.id === id);
  }, [tasks]);

  /**
   * getTasksByProject - Retrieves all tasks for a specific project
   * 
   * Purpose: Filter and display project-specific tasks
   * Used in project detail pages to show related tasks
   * 
   * @param {string} projectId - Project ID to filter by
   * @returns {Task[]} Array of tasks belonging to the project
   */
  const getTasksByProject = useCallback((projectId: string) => {
    return tasks.filter(t => t.projectId === projectId);
  }, [tasks]);

  /**
   * createTask - Creates a new task
   * 
   * Purpose: Add a new task/action item to the system
   * 
   * Implementation:
   * 1. Creates new Task object from TaskFormData
   * 2. Generates unique ID using timestamp: 'task-{timestamp}'
   * 3. Sets created and updated timestamps to current time
   * 4. Defaults status to 'todo' if not specified
   * 5. Adds to tasks array and persists to storage
   * 
   * @param {TaskFormData} data - Task form submission data
   * @returns {Task} Created task object
   */
  const createTask = useCallback((data: TaskFormData) => {
    // Create new task object
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: data.title,
      description: data.description,
      // Assignee object (minimal, full data would come from API)
      assignedTo: { id: data.assignedToId, email: '', name: '', role: 'team_member' },
      assignedToId: data.assignedToId,
      projectId: data.projectId, // Optional: task may not be linked to a project
      status: data.status || 'todo', // Default to 'todo' if not specified
      priority: data.priority,
      dueDate: data.dueDate,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Add to array and persist
    const updated = [...tasks, newTask];
    setTasks(updated);
    storage.setTasks(updated);
    return newTask;
  }, [tasks]);

  /**
   * updateTask - Updates an existing task
   * 
   * Purpose: Modify task details (status, progress, assignee, due date, etc.)
   * Automatically updates the 'updatedAt' timestamp
   * 
   * @param {string} id - Task ID to update
   * @param {Partial<Task>} updates - Partial task object with fields to update
   */
  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    // Find and update the specific task, setting updatedAt to now
    const updated = tasks.map(t =>
      t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
    );
    setTasks(updated);
    storage.setTasks(updated);
  }, [tasks]);

  /**
   * deleteTask - Removes a task from the system
   * 
   * Purpose: Delete a task and its associated data
   * 
   * @param {string} id - Task ID to delete
   */
  const deleteTask = useCallback((id: string) => {
    // Filter out the task with matching ID
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    storage.setTasks(updated);
  }, [tasks]);

  /**
   * Return hook interface: All state and methods for external use
   * Components access this via: const { tasks, createTask, ... } = useTasks();
   */
  return {
    tasks,
    loading,
    error,
    getTaskById,
    getTasksByProject,
    createTask,
    updateTask,
    deleteTask
  };
}
