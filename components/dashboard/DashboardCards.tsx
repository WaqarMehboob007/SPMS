'use client';

import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useProjects } from '@/hooks/useProjects';
import { useTasks } from '@/hooks/useTasks';
import { Briefcase, Users, AlertCircle, TrendingUp, CheckCircle2, Clock, Zap } from 'lucide-react';
import Link from 'next/link';
import { MOCK_USERS } from '@/lib/constants';
import { Progress } from '@/components/ui/progress';

export default function DashboardCards() {
  const { projects } = useProjects();
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const activeProjects = projects.filter(p => p.status === 'on-track').length;
    const delayedProjects = projects.filter(p => p.status === 'delayed').length;
    const atRiskProjects = projects.filter(p => p.status === 'at-risk').length;
    const completedProjects = projects.filter(p => p.progress === 100).length;
    const totalTeamMembers = MOCK_USERS.filter(u => u.role !== 'admin').length;
   
    const X1 = projects.reduce((sum, p) => sum + p.approvedBudget, 0)/ 1000000; 
    const X2 = projects.reduce((sum, p) => sum + p.expenditure, 0)/ 1000000;
    const X3 = X1 - X2;

    const totalBudget = "$" + X1.toFixed(2) + "M"; 
    const totalExpenditure = "$" + X2.toFixed(2) + "M";
    const totalRemaining = "$" + X3.toFixed(2) + "M";



    const avgBudgetUtil = projects.length > 0
      ? Math.round(projects.reduce((sum, p) => sum + (p.expenditure / p.approvedBudget * 100), 0) / projects.length)
      : 0;
    
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const pendingTasks = tasks.filter(t => t.status !== 'done').length;
    const totalTasks = tasks.length;
    const criticalRisks = 2;

    return {
      total: projects.length,
      activeProjects,
      delayedProjects,
      atRiskProjects,
      completedProjects,
      totalTeamMembers,
      budgetUtil: avgBudgetUtil,
      completedTasks,
      pendingTasks,
      criticalRisks,
    totalTasks,
      totalBudget,
      totalExpenditure,
      totalRemaining
    };
  }, [projects, tasks]);

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    description, 
    href, 
    progress,
    subStats 
  }: any) => (
    <Link href={href || '#'}>
      <Card className="hover:shadow-lg transition-all cursor-pointer h-70 flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-sm font-semibold">{title}</CardTitle>
          <Icon className="w-5 h-5 text-chart-1" />
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between">
          <div>
            <div className="text-3xl font-bold text-foreground">{value}</div>
            <p className="text-xs text-muted-foreground mt-2">{description}</p>
            {progress !== undefined && (
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}
          </div>
          {subStats && (
            <div className="mt-3 space-y-1 text-xs border-t-2 border-border pt-3">
              {subStats.map((stat: any, idx: number) => (
                <div key={idx} className="flex justify-between">
                  <span className="text-muted-foreground">{stat.label}</span>
                  <span className="font-medium">{stat.value}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Active Projects Card */}
      <StatCard
        title="Active Projects"
        value={stats.total}
        icon={Briefcase}
        description="Total projects managed"
        href="/projects"
        progress={Math.round((stats.activeProjects / Math.max(stats.total, 1)) * 100)}
        subStats={[
          { label: 'On Track', value: stats.activeProjects },
          { label: 'Delayed', value: stats.delayedProjects },
          { label: 'At Risk', value: stats.atRiskProjects }
        ]}
      />

      {/* Team Members Card */}
      <StatCard
        title="Team Members"
        value={stats.totalTeamMembers}
        icon={Users}
        description="Active team members"
        href="/team"
        progress={75}
        subStats={[
          { label: 'Available', value: stats.totalTeamMembers - 2 },
          { label: 'On Leave', value: 2 }
        ]}
      />

      {/* Budget Utilization Card */}
      <StatCard
        title="Budget Utilization"
        value={`${stats.budgetUtil}%`}
        icon={TrendingUp}
        description="Average across projects"
        href="/financial-planning"
        progress={stats.budgetUtil}
        subStats={[
          { label: 'Total Budget', value: stats.totalBudget },
          { label: 'Spent', value: stats.totalExpenditure },
          { label: 'Remaining', value: stats.totalRemaining }
        ]}
      />

      {/* Critical Alerts Card */}
      <StatCard
        title="Critical Alerts"
        value={stats.criticalRisks}
        icon={AlertCircle}
        description="Require immediate attention"
        href="/risks"
        progress={Math.round(( stats.completedTasks / Math.max(stats.totalTasks, 1)) * 100)}
        subStats={[
          { label: 'Total Tasks', value: stats.totalTasks },
          { label: 'Tasks Pending', value: stats.pendingTasks },
          { label: 'Completed', value: stats.completedTasks }
        ]}
      />
    </div>
  );
}
