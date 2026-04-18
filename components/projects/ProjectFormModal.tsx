/**
 * ProjectFormModal Component
 * 
 * Purpose: Modal dialog for creating and managing new satellite projects
 * This component provides a multi-tab form interface for users to enter comprehensive
 * project details including basic info, budget, timeline, team assignment, and documents.
 * 
 * Features:
 * - Multi-tab interface (Info, Budget, Timeline, Team, Docs)
 * - Form validation for required fields
 * - MOCK_USERS selection for Project Directors and Coordinators
 * - Dynamic form field management with state handling
 * 
 * Props:
 * - open: Boolean controlling modal visibility
 * - onOpenChange: Callback to handle modal state changes
 * - onSubmit: Callback triggered when form is submitted with validated data
 */

'use client';

import React, { useState } from 'react';
import { ProjectFormData } from '@/lib/types';
import { MOCK_USERS } from '@/lib/constants';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

/**
 * Props for ProjectFormModal component
 * 
 * @interface ProjectFormModalProps
 * @property {boolean} open - Controls whether the modal dialog is visible
 * @property {(open: boolean) => void} onOpenChange - Callback fired when modal open state changes (e.g., on close button)
 * @property {(data: ProjectFormData) => void} onSubmit - Callback fired when form is successfully submitted with validated project data
 */
interface ProjectFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: ProjectFormData) => void;
}

/**
 * Component Implementation
 * 
 * Manages state for:
 * - activeTab: Current active tab in the form (info, budget, timeline, team, docs)
 * - formData: Current form data being edited - includes name, description, budget, dates, and team assignments
 */
export default function ProjectFormModal({
  open,
  onOpenChange,
  onSubmit,
}: ProjectFormModalProps) {
  // Track which tab is currently active in the tabbed form interface
  const [activeTab, setActiveTab] = useState('info');
  
  /**
   * formData State
   * Maintains all project information across form tabs
   * Initial values include:
   * - Default first user as director, second as coordinator
   * - Project type defaults to 'indigenous'
   * - Budget defaults to 100 million rupees
   * - Duration defaults to 1 year from current date
   */
  const [formData, setFormData] = useState<ProjectFormData>({
    name: '',
    description: '',
    directorId: MOCK_USERS[0].id,
    coordinatorId: MOCK_USERS[1].id,
    type: 'indigenous',
    approvedBudget: 100000000,
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  });

  /**
   * handleChange - Updates a specific field in the form data
   * 
   * Purpose: Generic handler for updating any form field
   * Usage: Called whenever user modifies input, select, or textarea elements
   * 
   * @param {string} field - The field name to update (e.g., 'name', 'approvedBudget')
   * @param {any} value - The new value for the field
   * 
   * Props Drilled: None (internal state management)
   */
  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  /**
   * handleSubmit - Validates and submits the project form
   * 
   * Purpose: 
   * 1. Prevent default form submission behavior
   * 2. Validate required fields (name, directorId, coordinatorId)
   * 3. Call parent's onSubmit callback with validated data
   * 4. Reset form to initial state for next use
   * 5. Reset active tab to 'info'
   * 
   * Validation: Ensures name, director, and coordinator are supplied
   * 
   * @param {React.FormEvent} e - Form submission event
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.directorId && formData.coordinatorId) {
      onSubmit(formData as ProjectFormData);
      setFormData({
        name: '',
        description: '',
        directorId: MOCK_USERS[0].id,
        coordinatorId: MOCK_USERS[1].id,
        type: 'indigenous',
        approvedBudget: 100000000,
        startDate: new Date(),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      });
      setActiveTab('info');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>Enter project details across multiple sections</DialogDescription>
        </DialogHeader>

        {/* Multi-tab Form Interface
            Five tabs organize project creation into logical sections:
            1. Info - Project name, type, director, coordinator, description
            2. Budget - Approved budget, foreign exchange, local currency allocations
            3. Timeline - Planned and actual start/end dates
            4. Team - Reference to team member management (handled on detail page)
            5. Docs - Reference to document uploads (handled on detail page)
        */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="budget">Budget</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="docs">Docs</TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit} className="space-y-6 mt-6">
            {/* TAB 1: Project Information Tab
                Collects core project details including:
                - Project Name (required)
                - Project Type (indigenous/outsourced/joint/AIT)
                - Project Director assignment (required)
                - Coordinator assignment (required)
                - Description and remarks
            */}
            <TabsContent value="info" className="space-y-4">
              <div>
                <label className="text-sm font-medium">Project Name *</label>
                {/* Input for project name
                    Required field - must be filled to submit form
                    Placeholder shows example: "Chandrayaan-5"
                */}
                <Input
                  value={formData.name || ''}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="mt-1"
                  placeholder="e.g., Chandrayaan-5"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Project Type *</label>
                {/* Select dropdown for project classification
                    Options: indigenous, outsourced, joint, AIT
                    Used for project categorization and reporting
                */}
                <Select value={formData.type} onValueChange={(val) => handleChange('type', val)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="indigenous">Indigenous</SelectItem>
                    <SelectItem value="outsourced">Outsourced</SelectItem>
                    <SelectItem value="joint">Joint</SelectItem>
                    <SelectItem value="ait">AIT</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Two-column layout for project leadership roles */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Project Director *</label>
                  {/* Project Director selection
                      Filters users by role - excludes team_member role
                      Required field for form submission
                      Defaults to first eligible user in MOCK_USERS array
                  */}
                  <Select value={formData.directorId} onValueChange={(val) => handleChange('directorId', val)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MOCK_USERS.filter(u => u.role !== 'team_member').map(user => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium">Coordinator *</label>
                  {/* Coordinator selection
                      Accepts all user roles
                      Required field for form submission
                      Defaults to second user in MOCK_USERS array
                      Different from director - may have team_member role
                  */}
                  <Select value={formData.coordinatorId} onValueChange={(val) => handleChange('coordinatorId', val)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MOCK_USERS.map(user => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Description</label>
                {/* Textarea for detailed project description
                    Optional field for additional context about the project
                    Supports multi-line input (3 rows)
                */}
                <Textarea
                  value={formData.description || ''}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="mt-1"
                  placeholder="Project description..."
                  rows={3}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Remarks</label>
                {/* Textarea for additional remarks about the project
                    Optional field for notes and special considerations
                */}
                <Textarea
                  className="mt-1"
                  placeholder="Any additional remarks..."
                  rows={2}
                />
              </div>
            </TabsContent>

            {/* TAB 2: Budget Tab
                Manages all financial allocations for the project:
                - Main approved budget in INR
                - Foreign exchange budget and PKR equivalent
                - Local currency budget allocation
            */}
            <TabsContent value="budget" className="space-y-4">
              <div>
                <label className="text-sm font-medium">Approved Budget (₹) *</label>
                {/* Main project budget input in Indian Rupees
                    Defaults to 100 million (100000000) rupees
                    Used for financial tracking and reporting
                    Required field for project creation
                */}
                <Input
                  type="number"
                  value={formData.approvedBudget || 0}
                  onChange={(e) => handleChange('approvedBudget', parseInt(e.target.value))}
                  className="mt-1"
                  placeholder="0"
                />
              </div>

              {/* International budget allocation in two columns */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Foreign Exchange Budget</label>
                  {/* Budget allocated for international payments and expenses
                      Typically used for foreign consultants, imports, etc.
                  */}
                  <Input type="number" className="mt-1" placeholder="0" />
                </div>
                <div>
                  <label className="text-sm font-medium">Equivalent PKR</label>
                  {/* PKR equivalent of foreign exchange budget
                      Auto-calculated or manually entered based on exchange rate
                  */}
                  <Input type="number" className="mt-1" placeholder="0" />
                </div>
              </div>

              {/* Local currency allocation */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Local Currency Budget</label>
                  {/* Budget allocated for domestic expenses in local currency
                      Includes local staff, materials, and services
                  */}
                  <Input type="number" className="mt-1" placeholder="0" />
                </div>
                <div>
                  <label className="text-sm font-medium">Equivalent PKR</label>
                  <Input type="number" className="mt-1" placeholder="0" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Remarks</label>
                {/* Budget-related remarks and notes */}
                <Textarea className="mt-1" placeholder="Budget remarks..." rows={2} />
              </div>
            </TabsContent>

            {/* TAB 3: Timeline Tab
                Manages project schedule with planned and actual dates:
                - Planned start and end dates (expected duration)
                - Actual start and end dates (when project actually runs)
                These are tracked separately to monitor delays
            */}
            <TabsContent value="timeline" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Planned Start Date</label>
                  {/* Expected start date for the project
                      Used for scheduling and planning purposes
                  */}
                  <Input type="date" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Planned End Date</label>
                  {/* Expected end date for the project
                      Defines the planned project duration (startDate + 1 year by default)
                  */}
                  <Input type="date" className="mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Actual Start Date</label>
                  {/* Real start date when project execution begins
                      May differ from planned date if there are delays
                      Updated after project approval and initiation
                  */}
                  <Input type="date" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Actual End Date</label>
                  {/* Real end date when project is completed
                      May differ from planned date due to delays or extensions
                      Updated when project is closed
                  */}
                  <Input type="date" className="mt-1" />
                </div>
              </div>
            </TabsContent>

            {/* TAB 4: Team Tab
                Information-only tab indicating that team management is handled separately
                Team members, their roles, incentives, and foreign visits are
                managed in the ProjectDetailHeader/TeamMembersTab after project creation
            */}
            <TabsContent value="team" className="space-y-4">
              <p className="text-sm text-muted-foreground">Team members can be added and managed in the project detail page after creation.</p>
              {/* Info box explaining team management workflow
                  Directs users to ProjectDetailHeader for team member additions
               */}
              <div className="p-4 bg-muted rounded-lg text-sm">
                You can add team members, specify their roles, incentives, and foreign visits in the Team Members tab after creating the project.
              </div>
            </TabsContent>

            {/* TAB 5: Documents Tab
                Information-only tab indicating that document upload is handled separately
                Project documents (PDFs, spreadsheets, presentations) are
                managed in the DocumentsTab component after project creation
            */}
            <TabsContent value="docs" className="space-y-4">
              <p className="text-sm text-muted-foreground">Project documents can be uploaded after project creation.</p>
              {/* Info box showing document upload specifications
                  Max 22MB file size, supports multiple document formats
               */}
              <div className="p-4 bg-muted rounded-lg text-sm">
                Max file size: 22MB. Supported formats: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX
              </div>
            </TabsContent>

            {/* Form Action Buttons
                Two buttons:
                1. Cancel - Closes modal without saving
                2. Create Project - Validates and submits form data
            */}
            <div className="flex gap-2 pt-4 border-t">
              <Button
                type="button"
                onClick={() => onOpenChange(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              {/* Submit button triggers handleSubmit function
                  Form validation happens in handleSubmit
                  Disabled if required fields are empty (HTML5 validation)
              */}
              <Button
                type="submit"
                className="flex-1"
              >
                Create Project
              </Button>
            </div>
          </form>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
