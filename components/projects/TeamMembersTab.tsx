/**
 * TeamMembersTab Component
 * 
 * Purpose:
 * Displays all team members assigned to a project with their roles and details
 * Provides functionality to add, edit, and remove team members
 * 
 * Features:
 * - List all project team members with avatars and details
 * - Add new team members via modal form
 * - Edit existing team member assignments and details
 * - Delete team members from project with confirmation
 * - Display member role, experience, incentives, and foreign visit information
 * - Show SPS scale badge for each member
 * 
 * @param {Project} project - Project object containing team members array
 * 
 * Props Drilled: project from parent component
 * 
 * State Management:
 * - showAddForm: Controls visibility of add/edit form modal
 * - showDeleteDialog: Controls visibility of delete confirmation
 * - selectedMember: Currently selected member for edit/delete operations
 * - editingMember: Member data being edited (for edit mode)
 * 
 * Callbacks:
 * - handleAddMember(memberData): Adds new member to project
 * - handleEditMember(memberId, memberData): Updates member details
 * - handleDeleteMember(memberId): Removes member from project
 */

'use client';

import React, { useState } from 'react';
import { Project } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Plus } from 'lucide-react';
import TeamMemberFormModal from './TeamMemberFormModal';
import DeleteConfirmationDialog from './DeleteConfirmationDialog';

interface TeamMembersTabProps {
  project: Project;
}

export default function TeamMembersTab({ project }: TeamMembersTabProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [editingMember, setEditingMember] = useState<any>(null);

  /**
   * handleAddMember - Processes new team member addition
   * In a real app, would make API call to add to database
   * Currently just logs and closes modal
   */
  const handleAddMember = (memberData: any) => {
    console.log('Adding team member:', memberData);
    setShowAddForm(false);
    // TODO: Integrate with useProjects hook to update project
  };

  /**
   * handleEditMember - Opens form modal for editing
   * Pre-populates form with selected member's current data
   */
  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setShowAddForm(true);
  };

  /**
   * handleEditSubmit - Processes team member update
   * Updates member details after form submission
   */
  const handleEditSubmit = (memberData: any) => {
    console.log('Updating team member:', memberData);
    setEditingMember(null);
    setShowAddForm(false);
    // TODO: Integrate with useProjects hook to update project
  };

  /**
   * handleDeleteMember - Opens delete confirmation dialog
   * Sets member for deletion before showing confirmation
   */
  const handleDeleteMember = (member: any) => {
    setSelectedMember(member);
    setShowDeleteDialog(true);
  };

  /**
   * handleConfirmDelete - Executes member deletion
   * Called after user confirms in delete dialog
   */
  const handleConfirmDelete = () => {
    console.log('Deleting team member:', selectedMember);
    setShowDeleteDialog(false);
    setSelectedMember(null);
    // TODO: Integrate with useProjects hook to update project
  };

  if (!project.teamMembers || project.teamMembers.length === 0) {
    return (
      <div className="space-y-4">
        <Button onClick={() => {
          setEditingMember(null);
          setShowAddForm(true);
        }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Team Member
        </Button>
        <div className="text-center py-8 text-muted-foreground">
          <p>No team members assigned to this project yet.</p>
        </div>

        {/* Modals */}
        <TeamMemberFormModal
          open={showAddForm}
          onOpenChange={setShowAddForm}
          onSubmit={editingMember ? handleEditSubmit : handleAddMember}
          initialData={editingMember}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button onClick={() => {
        setEditingMember(null);
        setShowAddForm(true);
      }}>
        <Plus className="w-4 h-4 mr-2" />
        Add Team Member
      </Button>

      {project.teamMembers.map((member) => (
        <Card key={member.id}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {member.user.name[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{member.user.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                  <p className="text-xs text-muted-foreground">{member.user.email}</p>
                </div>
              </div>
              <Badge className="bg-chart-1">{member.spsScale}</Badge>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                  title="Edit"
                  onClick={() => handleEditMember(member)}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive hover:text-destructive/80"
                  title="Remove"
                  onClick={() => handleDeleteMember(member)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-1">Experience</p>
                <p className="text-sm font-semibold text-foreground">{member.yearsExperience} years</p>
              </div>

              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-1">Incentives</p>
                <p className="text-sm font-semibold text-foreground">{member.incentives.count}</p>
                <p className="text-xs text-muted-foreground">₹{(member.incentives.amount / 1000).toFixed(0)}k</p>
              </div>

              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-1">Foreign Visits</p>
                <p className="text-sm font-semibold text-foreground">{member.foreignVisits.number}</p>
                <p className="text-xs text-muted-foreground">{member.foreignVisits.days} days</p>
              </div>

              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-1">Max Qualification</p>
                <p className="text-sm font-semibold text-foreground truncate">{member.maxQualification}</p>
              </div>
            </div>

            {member.foreignVisits.countries && member.foreignVisits.countries.length > 0 && (
              <div className="bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-2">Countries Visited</p>
                <div className="flex flex-wrap gap-2">
                  {member.foreignVisits.countries.map((country, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {country}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {/* Modals */}
      <TeamMemberFormModal
        open={showAddForm}
        onOpenChange={setShowAddForm}
        onSubmit={editingMember ? handleEditSubmit : handleAddMember}
        initialData={editingMember}
      />
      <DeleteConfirmationDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Remove Team Member"
        description={`Are you sure you want to remove ${selectedMember?.user?.name} from this project?`}
      />
    </div>
  );
}
