'use client';

import React from 'react';
import { Project } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, MapPin, FileText } from 'lucide-react';

interface ProjectDetailHeaderProps {
  project: Project;
}

export default function ProjectDetailHeader({ project }: ProjectDetailHeaderProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track':
        return 'bg-chart-2';
      case 'delayed':
        return 'bg-destructive';
      case 'at-risk':
        return 'bg-chart-4';
      default:
        return 'bg-chart-1';
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        {/* Title and Status */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{project.name}</h1>
            <div className="flex gap-2 mt-2">
              <Badge className={getStatusColor(project.status)}>
                {project.status.replace('-', ' ').toUpperCase()}
              </Badge>
              <Badge variant="outline">{project.type.toUpperCase()}</Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-primary">{project.progress}%</p>
            <p className="text-sm text-muted-foreground">Progress</p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {/* Director Info */}
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">PROJECT DIRECTOR</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                {project.director.name[0]}
              </div>
              <div>
                <p className="font-semibold text-foreground">{project.director.name}</p>
                <p className="text-xs text-muted-foreground">{project.director.email}</p>
                {project.director.phone && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Phone className="w-3 h-3" />
                    {project.director.phone}
                  </div>
                )}
                {project.director.location && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {project.director.location}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Coordinator Info */}
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">PROJECT COORDINATOR</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-chart-2 flex items-center justify-center text-white font-bold">
                {project.coordinator.name[0]}
              </div>
              <div>
                <p className="font-semibold text-foreground">{project.coordinator.name}</p>
                <p className="text-xs text-muted-foreground">{project.coordinator.email}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-3">PROJECT TIMELINE</p>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Start Date</p>
                <p className="font-semibold text-foreground">
                  {new Date(project.startDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">End Date</p>
                <p className="font-semibold text-foreground">
                  {new Date(project.endDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-xs text-muted-foreground mb-3 font-semibold">BUDGET OVERVIEW</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Approved Budget</p>
              <p className="text-lg font-bold text-foreground">₹{(project.approvedBudget / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Expenditure</p>
              <p className="text-lg font-bold text-foreground">₹{(project.expenditure / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Remaining</p>
              <p className="text-lg font-bold text-chart-2">
                ₹{((project.approvedBudget - project.expenditure) / 1000000).toFixed(1)}M
              </p>
            </div>
          </div>
          <div className="mt-3 w-full bg-muted rounded-full h-2">
            <div
              className="bg-chart-1 h-2 rounded-full"
              style={{ width: `${(project.expenditure / project.approvedBudget * 100).toFixed(0)}%` }}
            />
          </div>
        </div>

        {/* Description */}
        {project.description && (
          <div className="mt-6 bg-muted/50 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2 font-semibold">DESCRIPTION</p>
            <p className="text-sm text-foreground">{project.description}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
