'use client';

import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useProjects } from '@/hooks/useProjects';
import { useTasks } from '@/hooks/useTasks';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from 'recharts';

export default function DashboardCharts() {
  const { projects } = useProjects();
  const { tasks } = useTasks();

  // Financial Progress Data
  const financialData = useMemo(() => {
    const totalBudget = projects.reduce((sum, p) => sum + p.approvedBudget, 0);
    const totalSpent = projects.reduce((sum, p) => sum + p.expenditure, 0);
    const remaining = totalBudget - totalSpent;

    return [
      { name: 'Spent', value: totalSpent, fill: 'var(--color-chart-4)' },
      { name: 'Remaining', value: remaining, fill: 'var(--color-chart-2)' }
    ];
  }, [projects]);

  // Task Distribution Data
  const taskData = useMemo(() => {
    const completed = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const todo = tasks.filter(t => t.status === 'todo').length;

    return [
      { name: 'To Do', value: todo, fill: 'var(--color-chart-1)' },
      { name: 'In Progress', value: inProgress, fill: 'var(--color-chart-3)' },
      { name: 'Completed', value: completed, fill: 'var(--color-chart-2)' }
    ];
  }, [tasks]);

  // Project Progress Chart
  const projectProgressData = useMemo(() => {
    return projects.slice(0, 6).map(p => ({
      name: p.name.substring(0, 10),
      budget: Math.round(p.approvedBudget / 1000000),
      spent: Math.round(p.expenditure / 1000000)
    }));
  }, [projects]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Financial Progress Chart - Enhanced Doughnut */}
      <Card className="hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold bg-linear-to-r from-chart-1 to-chart-3 bg-clip-text text-transparent">💰 Budget Allocation</CardTitle>
          <CardDescription className="text-sm">Program-level budget distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-background)',
                    border: '2px solid var(--color-chart-1)',
                    borderRadius: '12px',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
                  }}
                  labelStyle={{ color: 'var(--color-foreground)', fontWeight: 'bold' }}
                  formatter={(value: number) => `₹${(value / 1000000).toFixed(1)}M`}
                />
                <Pie
                  data={financialData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                  animationEasing="ease-out"
                  label={({ name, value }) => `${name}: ₹${(value / 1000000).toFixed(1)}M`}
                  labelLine={false}
                >
                  {financialData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill}
                      opacity={0.9}
                      style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 w-full grid grid-cols-2 gap-3">
              {financialData.map((item, idx) => (
                <div key={idx} className="p-3 bg-muted/50 rounded-lg border border-border hover:border-chart-2 transition-colors">
                  <p className="text-xs text-muted-foreground font-medium">{item.name}</p>
                  <p className="text-lg font-bold text-foreground">₹{(item.value / 1000000).toFixed(1)}M</p>
                  <p className="text-xs text-muted-foreground">
                    {((item.value / financialData.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(1)}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Task Distribution - Enhanced Doughnut */}
      <Card className="hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold bg-linear-to-r from-chart-2 to-chart-4 bg-clip-text text-transparent">📊 Task Distribution</CardTitle>
          <CardDescription className="text-sm">Overall task status breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-background)',
                    border: '2px solid var(--color-chart-2)',
                    borderRadius: '12px',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
                  }}
                  labelStyle={{ color: 'var(--color-foreground)', fontWeight: 'bold' }}
                />
                <Pie
                  data={taskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                  animationEasing="ease-out"
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={false}
                >
                  {taskData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill}
                      opacity={0.9}
                      style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 w-full grid grid-cols-3 gap-2">
              {taskData.map((item, idx) => {
                const total = taskData.reduce((sum, d) => sum + d.value, 0);
                const percentage = ((item.value / total) * 100).toFixed(1);
                return (
                  <div key={idx} className="p-3 bg-muted/50 rounded-lg border border-border hover:border-chart-3 transition-colors">
                    <p className="text-xs text-muted-foreground font-medium">{item.name}</p>
                    <p className="text-lg font-bold text-foreground">{item.value}</p>
                    <p className="text-xs text-muted-foreground">{percentage}%</p>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Project-wise Budget Comparison - Enhanced */}
      <Card className="lg:col-span-2 hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold bg-linear-to-r from-chart-1 to-destructive bg-clip-text text-transparent">📈 Project Budget Analysis</CardTitle>
          <CardDescription className="text-sm">Top projects by budget allocation vs actual spending</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={projectProgressData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <defs>
                <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0.2}/>
                </linearGradient>
                <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-destructive)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--color-destructive)" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
              <XAxis 
                dataKey="name" 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                label={{ value: '₹ Million', angle: -90, position: 'insideLeft', offset: 10 }}
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-background)',
                  border: '2px solid var(--color-border)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                }}
                labelStyle={{ color: 'var(--color-foreground)', fontWeight: 'bold' }}
                formatter={(value) => `₹${value}M`}
                cursor={{ fill: 'rgba(0,0,0,0.05)' }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="square"
              />
              <Bar 
                dataKey="budget" 
                name="Approved Budget" 
                fill="url(#colorBudget)"
                radius={[8, 8, 0, 0]}
                animationDuration={800}
              />
              <Bar 
                dataKey="spent" 
                name="Amount Spent" 
                fill="url(#colorSpent)"
                radius={[8, 8, 0, 0]}
                animationDuration={800}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
