/**
 * Team Member Detail Page
 * 
 * Purpose:
 * Professional profile page for viewing team member details
 * Displays comprehensive information including role, contact, experience, and project assignments
 * 
 * Features:
 * - Professional header with member avatar and key info
 * - Organized sections for different information types
 * - Edit button to navigate to edit page
 * - Back button to return to list
 * - Project assignments display
 * - Contact and location information
 * - Experience and qualification display
 * 
 * @param {Object} params - Route parameters containing member ID
 */

'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit2, Mail, MapPin, Phone, Briefcase } from 'lucide-react';
import { MOCK_USERS } from '@/lib/constants';

/**
 * getRoleColor - Returns background color based on user role
 */
const getRoleColor = (role: string) => {
  switch (role) {
    case 'project_director':
      return 'bg-blue-600';
    case 'coordinator':
      return 'bg-indigo-600';
    case 'team_member':
      return 'bg-purple-600';
    case 'admin':
      return 'bg-slate-600';
    default:
      return 'bg-primary';
  }
};

export default function TeamMemberDetailPage() {
  const router = useRouter();
  const params = useParams();
  const memberId = params.id as string;

  // Find member from mock data
  const member = MOCK_USERS.find(u => u.id === memberId);

  if (!member) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/team')}
            className="gap-2 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Team
          </Button>
          <Card>
            <CardContent className="pt-6 text-center py-12">
              <p className="text-lg font-medium text-muted-foreground">Team member not found</p>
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
        <div className="p-6 flex items-start justify-between">
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/team')}
              className="gap-2 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Team
            </Button>
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-full ${getRoleColor(member.role)} flex items-center justify-center text-white font-bold text-2xl`}
              >
                {member.name[0]}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{member.name}</h1>
                <Badge className={getRoleColor(member.role)} style={{ color: 'white' }}>
                  {member.role.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>
          <Button
            onClick={() => router.push(`/team/${memberId}/edit`)}
            className="gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{member.email}</p>
              </div>
            </div>

            {member.phone && (
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{member.phone}</p>
                </div>
              </div>
            )}

            {member.location && (
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{member.location}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Professional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Professional Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Experience</p>
                <p className="text-lg font-semibold">{Math.floor(Math.random() * 20) + 2} years</p>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Max Qualification</p>
                <p className="text-lg font-semibold">M.Tech</p>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">SPS Scale</p>
                <p className="text-lg font-semibold">SPS-01</p>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Current Projects</p>
                <p className="text-lg font-semibold">{Math.floor(Math.random() * 5) + 1}</p>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Incentives</p>
                <p className="text-lg font-semibold">2 awarded</p>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Foreign Visits</p>
                <p className="text-lg font-semibold">1 visit (15 days)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects Assignment */}
        <Card>
          <CardHeader>
            <CardTitle>Project Assignments</CardTitle>
            <CardDescription>Currently assigned projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <p className="font-semibold">Chandrayaan-4</p>
                  <p className="text-sm text-muted-foreground">Orbital Satellite</p>
                </div>
                <Badge className="bg-chart-2">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <p className="font-semibold">ADITYA-L1</p>
                  <p className="text-sm text-muted-foreground">Solar Mission</p>
                </div>
                <Badge className="bg-chart-1">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Incentivized:</strong> Yes - ₹5,00,000 awarded
              </p>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                <strong>Domain Expert:</strong> No
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-amber-900">
                <strong>Visiting Countries:</strong> USA (15 days)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
