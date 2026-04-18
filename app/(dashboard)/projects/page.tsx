'use client';

import React, { useState, useMemo } from 'react';
import { useProjects } from '@/hooks/useProjects';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Briefcase, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import ProjectTable from '@/components/projects/ProjectTable';
import ProjectFormModal from '@/components/projects/ProjectFormModal';
import { Loader2 } from 'lucide-react';

export default function ProjectsPage() {
  const { projects, loading, createProject } = useProjects();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFormModal, setShowFormModal] = useState(false);

  const filteredProjects = projects.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.director.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = (data: any) => {
    createProject(data);
    setShowFormModal(false);
  };

  const projectStats = useMemo(() => {
    const onTrack = projects.filter(p => p.status === 'on-track').length;
    const delayed = projects.filter(p => p.status === 'delayed').length;
    const atRisk = projects.filter(p => p.status === 'at-risk').length;
    const completed = projects.filter(p => p.progress === 100).length;

    return {
      total: projects.length,
      onTrack,
      delayed,
      atRisk,
      completed,
    };
  }, [projects]);

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground mt-2">Manage satellite program projects</p>
        </div>
        <Button
          onClick={() => setShowFormModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Mini Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Briefcase className="w-4 h-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.total}</div>
            <p className="text-xs text-muted-foreground mt-1">All projects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">On Track</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.onTrack}</div>
            <p className="text-xs text-muted-foreground mt-1">Running smoothly</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Delayed</CardTitle>
            <AlertCircle className="w-4 h-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.delayed}</div>
            <p className="text-xs text-muted-foreground mt-1">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">At Risk</CardTitle>
            <TrendingUp className="w-4 h-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.atRisk}</div>
            <p className="text-xs text-muted-foreground mt-1">High risk</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.completed}</div>
            <p className="text-xs text-muted-foreground mt-1">100% done</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Search Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by project name or director..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Projects</CardTitle>
          <CardDescription>{filteredProjects.length} projects found</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredProjects.length > 0 ? (
            <ProjectTable projects={filteredProjects} />
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No projects found. Create one to get started.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Project Form Modal */}
      <ProjectFormModal
        open={showFormModal}
        onOpenChange={setShowFormModal}
        onSubmit={handleCreateProject}
      />
    </div>
  );
}
