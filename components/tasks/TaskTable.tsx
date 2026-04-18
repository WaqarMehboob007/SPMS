/**
 * TaskTable Component
 * 
 * Purpose: Display tasks in a responsive table with status management
 * 
 * Features:
 * 1. Task listing with assignment and priority
 * 2. Status badges (Todo, In Progress, Done)
 * 3. Priority color coding (High, Medium, Low)
 * 4. Overdue detection for incomplete tasks
 * 5. Click-to-advance status workflow
 * 6. Quick delete action (with confirmation)
 * 
 * Props:
 * - tasks: Array of Task objects to display
 * 
 * Dependencies:
 * - useTasks: For updateTask and deleteTask functions
 * - TaskDeleteDialog: Confirmation dialog for deletion
 * 
 * Columns:
 * - Task Title
 * - Assigned To (with user initial avatar)
 * - Status (clickable to change)
 * - Priority badge
 * - Due Date (with overdue styling)
 * - Actions (Delete)
 */

'use client';

import React, { useState } from 'react';
import { Task, TaskFormData } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Check } from 'lucide-react';
import TaskDeleteDialog from './TaskDeleteDialog';
import TaskFormModal from './TaskFormModal';

/**
 * Props for TaskTable
 * @property {Task[]} tasks - Array of tasks to display
 * @property {Function} onUpdateTask - Function to update a task
 * @property {Function} onDeleteTask - Function to delete a task
 */
interface TaskTableProps {
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

/**
 * TaskTable Component Implementation
 * 
 * State:
 * - selectedTask: Task selected for deletion
 * - showDeleteDialog: Control delete confirmation dialog
 */
export default function TaskTable({ tasks, onUpdateTask, onDeleteTask }: TaskTableProps) {
  
  // Track selected task for deletion
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  
  // Control deletion confirmation dialog
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  // Track task being edited
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  // Control edit modal
  const [showEditModal, setShowEditModal] = useState(false);

  /**
   * getPriorityColor - Returns color class for priority badge
   * 
   * Priority mapping:
   * - high: Red (destructive) - urgent
   * - medium: Amber (chart-4) - standard
   * - low: Blue (chart-1) - can wait
   * 
   * @param {string} priority - Task priority level
   * @returns {string} Tailwind class for color
   */
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive bg-destructive-foreground';
      case 'medium':
        return 'bg-chart-4';
      case 'low':
        return 'bg-chart-1';
      default:
        return 'bg-muted';
    }
  };

  /**
   * getStatusColor - Returns color class for status badge
   * 
   * Status workflow:
   * - todo: Muted (not started)
   * - in-progress: Blue (chart-1) (actively being worked)
   * - done: Green (chart-2) (completed)
   * 
   * @param {string} status - Task status
   * @returns {string} Tailwind class for color
   */
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'bg-chart-3';
      case 'in-progress':
        return 'bg-chart-1';
      case 'done':
        return 'bg-chart-2';
      default:
        return 'bg-muted';
    }
  };

  /**
   * handleMarkDone - Sets task status to 'done'
   * 
   * Purpose: Quickly mark a task as completed
   * 
   * @param {Task} task - Task to mark as done
   */
  const handleMarkDone = (task: Task) => {
    onUpdateTask(task.id, { status: 'done' as any });
  };

  /**
   * handleEdit - Opens edit modal with task data populated
   * 
   * @param {Task} task - Task to edit
   */
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  /**
   * handleEditSubmit - Processes edit form submission
   * 
   * @param {TaskFormData} data - Updated task data
   */
  const handleEditSubmit = (data: TaskFormData) => {
    if (editingTask) {
      onUpdateTask(editingTask.id, {
        title: data.title,
        description: data.description,
        assignedToId: data.assignedToId,
        projectId: data.projectId,
        status: data.status,
        priority: data.priority,
        dueDate: data.dueDate,
      });
      setShowEditModal(false);
      setEditingTask(null);
    }
  };

  /**
   * handleDelete - Initiates task deletion with confirmation
   * 
   * @param {Task} task - Task to delete
   */
  const handleDelete = (task: Task) => {
    setSelectedTask(task);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (selectedTask) {
      onDeleteTask(selectedTask.id);
      setShowDeleteDialog(false);
      setSelectedTask(null);
    }
  };

  return (
    <>
      <div className="overflow-y-auto max-h-[calc(100vh-300px)]">
        <table className="w-full text-sm table-fixed  ">
          <thead className="  ">
            <tr className="border-b border-border ">
              {/* <th className="text-left py-3 x-4p font-semibold text-foreground">Task Title</th> */}
              {/* <th className="text-left py-3 px-4 font-semibold text-foreground">Assigned To</th> */}
              {/* <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th> */}
              {/* <th className="text-left py-3 px-4 font-semibold text-foreground">Priority</th> */}
              {/* <th className="text-left py-3 px-4 font-semibold text-foreground">Due Date</th> */}
              {/* <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th> */}
              <th className="  w-[35%] text-left py-3 px-3">Task Title</th>
              <th className="  w-[20%] text-left py-3 px-3">Assigned To</th>
              <th className="  w-[15%] text-left py-3 px-3">Status</th>
              <th className="  w-[10%] text-left py-3 px-3">Priority</th>
              <th className="  w-[15%] text-left py-3 px-3">Due Date</th>
              <th className="  w-[12%] text-left py-3 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'done';
              return (
                <tr
                  key={task.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  
                  <td className="py-3 px-4 max-w-50 truncate" title={task.title}>{task.title}</td>
                  {/* <td className="py-3 px-4 font-medium text-foreground">{task.title}</td> */}
                  <td className="py-3 px-4 text-foreground">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                        {task.assignedTo.name[0]}
                      </div>
                      {task.assignedTo.name}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge className={getStatusColor(task.status)}>
                      {task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge className={getPriorityColor(task.priority)}>
                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </Badge>
                  </td>
                  <td className={`py-3 px-4 text-sm ${isOverdue ? 'text-destructive font-semibold' : 'text-muted-foreground'}`}>
                    {new Date(task.dueDate).toLocaleDateString()}
                    {isOverdue && <span className="ml-2 text-xs bg-destructive/20 px-2 py-1 rounded">Overdue</span>}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-chart-2 hover:text-chart-2/80"
                        onClick={() => handleMarkDone(task)}
                        title="Mark done"
                        disabled={task.status === 'done'}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-muted-foreground hover:text-foreground"
                        title="Edit"
                        onClick={() => handleEdit(task)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive/80"
                        onClick={() => handleDelete(task)}
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Delete Dialog */}
      <TaskDeleteDialog
        task={selectedTask}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
      />

      {/* Edit Modal */}
      <TaskFormModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        onSubmit={handleEditSubmit}
        editingTask={editingTask}
      />
    </>
  );
}
