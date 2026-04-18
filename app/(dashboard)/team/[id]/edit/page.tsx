/**
 * Edit Team Member Page
 * 
 * Purpose:
 * Dedicated page for editing team member details
 * Provides professional form layout spanning full page for better UX
 * Pre-populates form with current member data
 * 
 * Features:
 * - Full-page form for editing team members
 * - Navigation back to team member detail
 * - Multi-step form with validation
 * - Pre-filled form data
 * - Submit button with loading state
 * - Professional header with breadcrumbs
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import TeamMemberForm from '@/components/team/TeamMemberForm';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function EditTeamMemberPage() {
  const router = useRouter();
  const params = useParams();
  const memberId = params.id as string;
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [teamMembers, setTeamMembers] = useLocalStorage('satellite_team', []);
  const [member, setMember] = useState<any>(null);

  // Load team member data
  useEffect(() => {
    const foundMember = teamMembers.find(m => m.id === memberId);
    setMember(foundMember);
    setIsLoadingData(false);
  }, [teamMembers, memberId]);

  /**
   * handleSubmit - Processes form submission
   * Updates team member in localStorage and navigates back to detail page
   */
  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      // Update team member in storage
      const updatedTeamMembers = teamMembers.map(m =>
        m.id === memberId ? { ...data, id: memberId, updatedAt: new Date().toISOString() } : m
      );
      setTeamMembers(updatedTeamMembers);

      console.log('Team member updated:', data);
      
      // Redirect to team member detail page
      router.push(`/team/${memberId}`);
    } catch (error) {
      console.error('Error updating team member:', error);
      setIsLoading(false);
    }
  };

  /**
   * handleCancel - Returns to team member detail without saving
   */
  const handleCancel = () => {
    router.push(`/team/${memberId}`);
  };

  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-background p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-muted-foreground">Loading team member...</p>
        </div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="gap-2 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Card>
            <CardContent className="pt-6 text-center py-12">
              <p className="text-lg font-medium text-muted-foreground">Team member not found</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => router.push('/team')}
              >
                Return to Team List
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
            Back to Profile
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Edit Team Member</h1>
            <p className="text-muted-foreground mt-1">
              Update {member.name}'s information
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Update Team Member Information</CardTitle>
            <CardDescription>
              Modify the details below. All marked with * are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TeamMemberForm
              initialData={member}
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
