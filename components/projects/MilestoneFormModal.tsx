/**
 * MilestoneFormModal Component
 * 
 * Purpose:
 * Modal form for creating or editing project milestones
 * Allows definition of milestone timeline, completion tracking, and performance metrics
 * 
 * Features:
 * - Create new milestone with planned start/end dates
 * - Edit existing milestone details
 * - Track actual start/end dates when completed
 * - Monitor completion percentage
 * - Calculate lag (delay) from planned timeline
 * - Form validation for required fields
 * 
 * @param {boolean} open - Controls modal visibility
 * @param {function} onOpenChange - Callback when modal should close
 * @param {function} onSubmit - Callback with submitted form data
 * @param {object} initialData - (Optional) Milestone data for edit mode
 */

'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

interface MilestoneFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
  initialData?: {
    id: string;
    name: string;
    plannedStart: Date | string;
    plannedEnd: Date | string;
    actualStart?: Date | string;
    actualEnd?: Date | string;
    completion: number;
    lag?: number;
    remaining?: number;
    estimatedCompletion?: Date | string;
  };
}

export default function MilestoneFormModal({
  open,
  onOpenChange,
  onSubmit,
  initialData,
}: MilestoneFormModalProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [formData, setFormData] = useState({
    name: '',
    plannedStart: '',
    plannedEnd: '',
    actualStart: '',
    actualEnd: '',
    completion: 0,
    lag: 0,
  });

  /**
   * Helper function to format date for input fields
   * Converts Date object or string to YYYY-MM-DD format
   */
  const toDateString = (dateInput?: string | Date): string => {
    if (!dateInput) return '';
    const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
    return date.toISOString().split('T')[0];
  };

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        plannedStart: toDateString(initialData.plannedStart),
        plannedEnd: toDateString(initialData.plannedEnd),
        actualStart: toDateString(initialData.actualStart),
        actualEnd: toDateString(initialData.actualEnd),
        completion: initialData.completion,
        lag: initialData.lag || 0,
      });
    } else {
      setFormData({
        name: '',
        plannedStart: '',
        plannedEnd: '',
        actualStart: '',
        actualEnd: '',
        completion: 0,
        lag: 0,
      });
    }
  }, [initialData, open]);

  /**
   * handleChange - Generic form field updater
   * Updates milestone property and maintains state consistency
   */
  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /**
   * handleSubmit - Form submission handler
   * Validates required fields (name, planned dates) before submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.plannedStart && formData.plannedEnd) {
      onSubmit(formData);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Milestone' : 'Create Milestone'}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? 'Update milestone details and timeline'
              : 'Create a new project milestone'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="planned">Planned Timeline</TabsTrigger>
              <TabsTrigger value="actual">Actual Progress</TabsTrigger>
            </TabsList>

            {/* Basic Information Tab */}
            <TabsContent value="basic" className="space-y-4 mt-4">
              <div>
                <Label htmlFor="name">Milestone Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="e.g., Design Phase Completion"
                />
              </div>

              <div>
                <Label htmlFor="completion">Completion Percentage (%)</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="completion"
                    type="number"
                    min="0"
                    max="100"
                    value={formData.completion}
                    onChange={(e) => handleChange('completion', parseInt(e.target.value) || 0)}
                  />
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-chart-1 transition-all"
                      style={{ width: `${formData.completion}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-foreground min-w-fit">
                    {formData.completion}%
                  </span>
                </div>
              </div>
            </TabsContent>

            {/* Planned Timeline Tab */}
            <TabsContent value="planned" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="plannedStart">Planned Start Date *</Label>
                  <Input
                    id="plannedStart"
                    type="date"
                    value={formData.plannedStart}
                    onChange={(e) => handleChange('plannedStart', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="plannedEnd">Planned End Date *</Label>
                  <Input
                    id="plannedEnd"
                    type="date"
                    value={formData.plannedEnd}
                    onChange={(e) => handleChange('plannedEnd', e.target.value)}
                  />
                </div>
              </div>

              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-2">Planned Duration</p>
                  <p className="text-lg font-semibold text-foreground">
                    {formData.plannedStart && formData.plannedEnd
                      ? Math.ceil(
                          (new Date(formData.plannedEnd).getTime() -
                            new Date(formData.plannedStart).getTime()) /
                            (1000 * 60 * 60 * 24)
                        )
                      : 0}{' '}
                    days
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Actual Progress Tab */}
            <TabsContent value="actual" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="actualStart">Actual Start Date</Label>
                  <Input
                    id="actualStart"
                    type="date"
                    value={formData.actualStart}
                    onChange={(e) => handleChange('actualStart', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="actualEnd">Actual End Date</Label>
                  <Input
                    id="actualEnd"
                    type="date"
                    value={formData.actualEnd}
                    onChange={(e) => handleChange('actualEnd', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="lag">Lag (Days) - Delay from planned timeline</Label>
                <Input
                  id="lag"
                  type="number"
                  value={formData.lag}
                  onChange={(e) => handleChange('lag', parseInt(e.target.value) || 0)}
                  placeholder="Positive = delayed, Negative = ahead of schedule"
                />
              </div>

              <Card>
                <CardContent className="pt-6 space-y-3">
                  {formData.actualStart && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Actual Duration</span>
                      <span className="text-sm font-semibold text-foreground">
                        {formData.actualEnd
                          ? Math.ceil(
                              (new Date(formData.actualEnd).getTime() -
                                new Date(formData.actualStart).getTime()) /
                                (1000 * 60 * 60 * 24)
                            )
                          : 'In Progress'}{' '}
                        days
                      </span>
                    </div>
                  )}
                  {formData.lag !== 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Schedule Status</span>
                      <span
                        className={`text-sm font-semibold ${
                          formData.lag > 0 ? 'text-destructive' : 'text-chart-2'
                        }`}
                      >
                        {formData.lag > 0
                          ? `${formData.lag} days behind schedule`
                          : `${Math.abs(formData.lag)} days ahead of schedule`}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? 'Update' : 'Create'} Milestone
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
