'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { storage } from '@/lib/storage';
import { MOCK_FINANCIAL } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function FinancialPlanningPage() {
  const [financial, setFinancial] = useState<any[]>([]);

  useEffect(() => {
    const stored = storage.getFinancial();
    setFinancial(stored.length > 0 ? stored : MOCK_FINANCIAL);
  }, []);

  const totalBudget = financial.reduce((sum, f) => sum + f.approvedBudget, 0);
  const totalExpenditure = financial.reduce((sum, f) => sum + f.expenditure, 0);
  const totalRemaining = totalBudget - totalExpenditure;
  const avgUtilization = financial.length > 0 ? (totalExpenditure / totalBudget * 100).toFixed(1) : 0;

  const chartData = financial.map(f => ({
    name: f.projectName.split(' ').slice(0, 2).join(' '),
    budget: f.approvedBudget / 1000000,
    spent: f.expenditure / 1000000,
    remaining: (f.approvedBudget - f.expenditure) / 1000000
  }));

  const pieData = [
    { name: 'Spent', value: totalExpenditure, fill: 'var(--color-chart-1)' },
    { name: 'Remaining', value: Math.max(0, totalRemaining), fill: 'var(--color-chart-2)' }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Financial Planning</h1>
        <p className="text-muted-foreground mt-2">Program-level budget management and financial tracking</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">${(totalBudget / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground mt-1">Program allocation</p>
          </CardContent>
        </Card> 

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">${(totalExpenditure / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground mt-1">{avgUtilization}% utilized</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-2">${(totalRemaining / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground mt-1">Available balance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{financial.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active programs</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Budget Comparison</CardTitle>
            <CardDescription>Approved vs Spent by Project</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: '8px' }}
                  labelStyle={{ color: 'var(--color-foreground)' }}
                />
                <Legend />
                <Bar dataKey="budget" name="Budget" fill="var(--color-chart-1)" />
                <Bar dataKey="spent" name="Spent" fill="var(--color-destructive)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overall Utilization</CardTitle>
            <CardDescription>Total Spent vs Remaining</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${(value / 1000000).toFixed(0)}M`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `$${(value / 1000000).toFixed(1)}M`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Project Details Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Project-wise Financial Details</CardTitle>
            <CardDescription>Budget breakdown by project</CardDescription>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Budget
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Project</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Approved</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Spent</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Remaining</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Utilization</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {financial.map((f) => {
                  const util = ((f.expenditure / f.approvedBudget) * 100).toFixed(1);
                  return (
                    <tr key={f.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium text-foreground">{f.projectName}</td>
                      <td className="py-3 px-4 text-foreground">${(f.approvedBudget / 1000000).toFixed(1)}M</td>
                      <td className="py-3 px-4 text-foreground">${(f.expenditure / 1000000).toFixed(1)}M</td>
                      <td className="py-3 px-4 text-foreground">${((f.approvedBudget - f.expenditure) / 1000000).toFixed(1)}M</td>
                      <td className="py-3 px-4">
                        <Badge className={parseInt(util) > 85 ? 'bg-destructive' : parseInt(util) > 70 ? 'bg-chart-4' : 'bg-chart-2'}>
                          {util}%
                        </Badge>
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-muted-foreground hover:text-foreground"
                          title="Edit budget"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive/80"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
