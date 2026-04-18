/**
 * ProjectTable Component
 * 
 * Purpose: Display projects in a responsive table with sorting and actions
 * 
 * Features:
 * 1. Project listing with key information
 * 2. Status badges (On Track, Delayed, At Risk)
 * 3. Progress visualization with color coding
 * 4. Budget utilization display
 * 5. Quick actions: View, Edit, Delete
 * 6. Dynamic color coding based on progress relative to others
 * 
 * Props:
 * - projects: Array of Project objects to display
 * 
 * Dependencies:
 * - useProjects: For deleteProject function
 * - ProjectDeleteDialog: Confirmation dialog for deletion
 * - Status colors from project status (on-track, delayed, at-risk)
 * 
 * Columns displayed:
 * - Project Name (clickable link to detail page)
 * - Type (Indigenous, Outsourced, Joint, AIT)
 * - Director assigned
 * - Status with badge
 * - Progress bar with percentage
 * - Budget utilization %
 * - Action buttons (View, Edit, Delete)
 */

'use client';

import React, { useState } from 'react';
import { Project } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';
import { useProjects } from '@/hooks/useProjects';
import ProjectDeleteDialog from './ProjectDeleteDialog';

/**
 * Props for ProjectTable
 * @property {Project[]} projects - Array of projects to display in table
 */
interface ProjectTableProps {
  projects: Project[];
}

/**
 * ProjectTable Component Implementation
 * 
 * State:
 * - selectedProject: Project selected for deletion
 * - showDeleteDialog: Control delete confirmation dialog visibility
 */
export default function ProjectTable({ projects }: ProjectTableProps) {
  // Get deleteProject function from hook
  const { deleteProject } = useProjects();
  
  // Track selected project for deletion
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Control deletion confirmation dialog
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  /**
   * getStatusBadge - Returns colored badge based on project status
   * 
   * Status mapping:
   * - on-track: Green (chart-2)
   * - delayed: Red (destructive)
   * - at-risk: Amber (chart-4)
   * 
   * @param {string} status - Project status
   * @returns {JSX.Element} Styled Badge component
   */
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track':
        return <Badge className="bg-chart-2">On Track</Badge>;
      case 'delayed':
        return <Badge className="bg-destructive">Delayed</Badge>;
      case 'at-risk':
        return <Badge className="bg-chart-4">At Risk</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  /**
   * getProgressColor - Returns color for progress bar based on relative progress
   * 
   * Normalizes progress against all projects to show relative standing:
   * - Top 1/3: Green (chart-2)
   * - Middle 1/3: Yellow (chart-3)
   * - Bottom 1/3: Red (destructive)
   * 
   * @param {number} progress - Current project progress
   * @param {number[]} allProgresses - All project progress values for normalization
   * @returns {string} Tailwind class for color
   */
  const getProgressColor = (progress: number, allProgresses: number[]) => {
    if (allProgresses.length === 0) return 'bg-chart-1';
    const maxProgress = Math.max(...allProgresses);
    const minProgress = Math.min(...allProgresses);
    const range = maxProgress - minProgress || 1;
    const normalized = (progress - minProgress) / range; // 0 (red) to 1 (green)
    
    if (normalized > 0.66) return 'bg-chart-2'; // Green - top third
    if (normalized > 0.33) return 'bg-chart-3'; // Yellow - middle third
    return 'bg-destructive'; // Red - bottom third
  };

  const handleDelete = (project: Project) => {
    setSelectedProject(project);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (selectedProject) {
      deleteProject(selectedProject.id);
      setShowDeleteDialog(false);
      setSelectedProject(null);
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Project Name</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Type</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Director</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Progress</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Budget</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => {
              const budgetUtil = (project.expenditure / project.approvedBudget * 100).toFixed(0);
              return (
                <tr
                  key={project.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <Link
                      href={`/projects/${project.id}`}
                      className="font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      {project.name}
                    </Link>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="outline">{project.type || 'Indigenous'}</Badge>
                  </td>
                  <td className="py-3 px-4 text-foreground">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                        {project.director.name[0]}
                      </div>
                      {project.director.name}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    {getStatusBadge(project.status)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getProgressColor(project.progress, projects.map(p => p.progress))}`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-muted-foreground text-xs">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">
                    <div>
                      <p>{budgetUtil}% utilized</p>
                      <p className="text-muted-foreground/70">
                        ₹{(project.expenditure / 1000000).toFixed(1)}M / ₹{(project.approvedBudget / 1000000).toFixed(1)}M
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/projects/${project.id}`}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-primary hover:text-primary/80"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link href={`/projects/${project.id}#edit`}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive/80"
                        onClick={() => handleDelete(project)}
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
      <ProjectDeleteDialog
        project={selectedProject}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
      />
    </>
  );
}
