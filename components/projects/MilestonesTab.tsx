/**
 * MilestonesTab Component
 * 
 * Purpose:
 * Displays all project milestones with timeline tracking, completion status, and performance metrics
 * Provides functionality to create, edit, and delete milestones
 * 
 * Features:
 * - List all project milestones with completion percentage
 * - Track planned vs actual dates
 * - Monitor schedule lag (positive = behind, negative = ahead)
 * - Track remaining days to completion
 * - Add new milestones via modal form
 * - Edit existing milestone details and tracking
 * - Delete milestones with confirmation
 * - Color-coded progress bars (green for complete, blue for in-progress)
 * 
 * @param {Project} project - Project object containing milestones array
 * 
 * Props Drilled: project from parent component
 * 
 * State Management:
 * - showAddForm: Controls visibility of milestone form modal
 * - showDeleteDialog: Controls visibility of delete confirmation
 * - selectedMilestone: Currently selected milestone for edit/delete
 * - editingMilestone: Milestone data being edited (for edit mode)
 */

'use client';

import React, { useState } from 'react';
import { Project } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Plus } from 'lucide-react';
import MilestoneFormModal from './MilestoneFormModal';
import DeleteConfirmationDialog from './DeleteConfirmationDialog';

interface MilestonesTabProps {
  project: Project;
}

export default function MilestonesTab({ project }: MilestonesTabProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<any>(null);
  const [editingMilestone, setEditingMilestone] = useState<any>(null);

  /**
   * handleAddMilestone - Processes new milestone creation
   * In a real app, would make API call to add to database
   */
  const handleAddMilestone = (milestoneData: any) => {
    console.log('Adding milestone:', milestoneData);
    setShowAddForm(false);
    // TODO: Integrate with useProjects hook to update project
  };

  /**
   * handleEditMilestone - Opens form modal for editing
   * Pre-populates form with selected milestone's current data
   */
  const handleEditMilestone = (milestone: any) => {
    setEditingMilestone(milestone);
    setShowAddForm(true);
  };

  /**
   * handleEditSubmit - Processes milestone update
   * Updates milestone details after form submission
   */
  const handleEditSubmit = (milestoneData: any) => {
    console.log('Updating milestone:', milestoneData);
    setEditingMilestone(null);
    setShowAddForm(false);
    // TODO: Integrate with useProjects hook to update project
  };

  /**
   * handleDeleteMilestone - Opens delete confirmation dialog
   * Sets milestone for deletion before showing confirmation
   */
  const handleDeleteMilestone = (milestone: any) => {
    setSelectedMilestone(milestone);
    setShowDeleteDialog(true);
  };

  /**
   * handleConfirmDelete - Executes milestone deletion
   * Called after user confirms in delete dialog
   */
  const handleConfirmDelete = () => {
    console.log('Deleting milestone:', selectedMilestone);
    setShowDeleteDialog(false);
    setSelectedMilestone(null);
    // TODO: Integrate with useProjects hook to update project
  };

  if (!project.milestones || project.milestones.length === 0) {
    return (
      <div className="space-y-4">
        <Button onClick={() => {
          setEditingMilestone(null);
          setShowAddForm(true);
        }}>
          <Plus className="w-4 h-4 mr-2" />
          Create Milestone
        </Button>
        <div className="text-center py-8 text-muted-foreground">
          <p>No milestones defined for this project yet.</p>
        </div>

        {/* Modals */}
        <MilestoneFormModal
          open={showAddForm}
          onOpenChange={setShowAddForm}
          onSubmit={editingMilestone ? handleEditSubmit : handleAddMilestone}
          initialData={editingMilestone}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button onClick={() => {
        setEditingMilestone(null);
        setShowAddForm(true);
      }}>
        <Plus className="w-4 h-4 mr-2" />
        Create Milestone
      </Button>

      {project.milestones.map((milestone) => (
        <Card key={milestone.id}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-foreground">{milestone.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  ID: {milestone.id}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={milestone.completion === 100 ? 'bg-chart-2' : 'bg-chart-1'}>
                  {milestone.completion}% Complete
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                  title="Edit"
                  onClick={() => handleEditMilestone(milestone)}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive hover:text-destructive/80"
                  title="Delete"
                  onClick={() => handleDeleteMilestone(milestone)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-1">Planned Start</p>
                <p className="text-sm font-semibold text-foreground">
                  {new Date(milestone.plannedStart).toLocaleDateString()}
                </p>
              </div>

              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-1">Planned End</p>
                <p className="text-sm font-semibold text-foreground">
                  {new Date(milestone.plannedEnd).toLocaleDateString()}
                </p>
              </div>

              {milestone.actualStart && (
                <div className="bg-muted/50 rounded p-3">
                  <p className="text-xs text-muted-foreground mb-1">Actual Start</p>
                  <p className="text-sm font-semibold text-foreground">
                    {new Date(milestone.actualStart).toLocaleDateString()}
                  </p>
                </div>
              )}

              {milestone.actualEnd && (
                <div className="bg-muted/50 rounded p-3">
                  <p className="text-xs text-muted-foreground mb-1">Actual End</p>
                  <p className="text-sm font-semibold text-foreground">
                    {new Date(milestone.actualEnd).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>

            {milestone.lag !== undefined && (
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-muted/50 rounded p-3">
                  <p className="text-xs text-muted-foreground mb-1">Lag</p>
                  <p className={`text-sm font-semibold ${milestone.lag > 0 ? 'text-destructive' : 'text-chart-2'}`}>
                    {milestone.lag > 0 ? '+' : ''}{milestone.lag} days
                  </p>
                </div>

                {milestone.remaining !== undefined && (
                  <div className="bg-muted/50 rounded p-3">
                    <p className="text-xs text-muted-foreground mb-1">Remaining</p>
                    <p className="text-sm font-semibold text-foreground">
                      {milestone.remaining} days
                    </p>
                  </div>
                )}

                {milestone.estimatedCompletion && (
                  <div className="bg-muted/50 rounded p-3">
                    <p className="text-xs text-muted-foreground mb-1">Est. Completion</p>
                    <p className="text-sm font-semibold text-foreground">
                      {new Date(milestone.estimatedCompletion).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full ${milestone.completion === 100 ? 'bg-chart-2' : 'bg-chart-1'}`}
                style={{ width: `${milestone.completion}%` }}
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Modals */}
      <MilestoneFormModal
        open={showAddForm}
        onOpenChange={setShowAddForm}
        onSubmit={editingMilestone ? handleEditSubmit : handleAddMilestone}
        initialData={editingMilestone}
      />
      <DeleteConfirmationDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Delete Milestone"
        description={`Are you sure you want to delete the milestone "${selectedMilestone?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}
