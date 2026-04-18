'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useProjects } from '@/hooks/useProjects';
import { Project } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';
import ProjectDetailHeader from '@/components/projects/ProjectDetailHeader';
import MilestonesTab from '@/components/projects/MilestonesTab';
import TeamMembersTab from '@/components/projects/TeamMembersTab';
import FinancialOverviewTab from '@/components/projects/FinancialOverviewTab';
import DocumentsTab from '@/components/projects/DocumentsTab';

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const { getProjectById, loading } = useProjects();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const proj = getProjectById(projectId);
    setProject(proj || null);
  }, [projectId, getProjectById]);

  if (loading || !project) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Project Header */}
      <ProjectDetailHeader project={project} />

      {/* Tabs */}
      <Card>
        <Tabs defaultValue="milestones" className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b p-0">
            <TabsTrigger value="milestones" className="rounded-none">
              Milestones
            </TabsTrigger>
            <TabsTrigger value="team" className="rounded-none">
              Team Members
            </TabsTrigger>
            <TabsTrigger value="financial" className="rounded-none">
              Financial Overview
            </TabsTrigger>
            <TabsTrigger value="documents" className="rounded-none">
              Documents
            </TabsTrigger>
          </TabsList>

          <TabsContent value="milestones" className="p-6">
            <MilestonesTab project={project} />
          </TabsContent>

          <TabsContent value="team" className="p-6">
            <TeamMembersTab project={project} />
          </TabsContent>

          <TabsContent value="financial" className="p-6">
            <FinancialOverviewTab project={project} />
          </TabsContent>

          <TabsContent value="documents" className="p-6">
            <DocumentsTab project={project} />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
