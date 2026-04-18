/**
 * Add Team Member Page
 * 
 * Purpose:
 * Dedicated page for adding new team members with comprehensive form
 * Provides professional form layout spanning full page for better UX
 * 
 * Features:
 * - Full-page form for adding team members
 * - Navigation back to team list
 * - Multi-tab form with validation
 * - Submit button with loading state
 * - Professional header with breadcrumbs
 */

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import TeamMemberForm from '@/components/team/TeamMemberForm';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function AddTeamMemberPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [teamMembers, setTeamMembers] = useLocalStorage('satellite_team', []);

  /**
   * handleSubmit - Processes form submission
   * Saves new team member to localStorage and navigates back to team list
   */
  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      // Generate new ID
      const newId = `team_${Date.now()}`;
      const newMember = {
        ...data,
        id: newId,
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const updatedTeamMembers = [...teamMembers, newMember];
      setTeamMembers(updatedTeamMembers);

      console.log('New team member added:', newMember);
      
      // Redirect to team list
      router.push('/team');
    } catch (error) {
      console.error('Error adding team member:', error);
      setIsLoading(false);
    }
  };

  /**
   * handleCancel - Returns to team list without saving
   */
  const handleCancel = () => {
    router.push('/team');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b">
        <div className="p-6 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCancel}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Team
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Add New Team Member</h1>
            <p className="text-muted-foreground mt-1">
              Fill in the form below to add a new team member to your organization
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Team Member Information</CardTitle>
            <CardDescription>
              Fill in all required fields (marked with *) to add a new team member
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TeamMemberForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
