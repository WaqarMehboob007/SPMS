/**
 * FinancialOverviewTab Component
 * 
 * Purpose: 
 * Displays comprehensive financial overview for a satellite project including:
 * - Approved budget vs expenditure comparison
 * - Budget utilization percentage with color-coded progress
 * - Pie chart visualization of budget allocation (spent vs remaining)
 * - Financial metrics like burn rate, per-month spending, and project duration
 * 
 * Features:
 * - Summary cards showing approved budget, expenditure, and remaining funds
 * - Dynamic color coding: green when within budget, red when over-budget
 * - Interactive pie chart with labels showing amounts in Millions (₹M)
 * - Financial details including burn rate, average monthly spend
 * - Duration calculation in days using start and end dates
 * 
 * @param {Project} project - The project data containing budget and date information
 * 
 * Props Drilling: Receives project as prop from parent tab component
 * 
 * Key Functions:
 * - Calculate remaining budget: approved - expended
 * - Formula for burn rate: (expenditure / approvedBudget) * 100
 * - Duration in days: (endDate - startDate) / milliseconds_per_day
 * - Budget status: green if utilized < 70%, yellow 70-90%, red > 90%
 */

'use client';

import React from 'react';
import { Project } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface FinancialOverviewTabProps {
  project: Project;
}

export default function FinancialOverviewTab({ project }: FinancialOverviewTabProps) {
  /**
   * Helper function to convert date string or Date object to Date
   * Handles both ISO string dates from storage and native Date objects
   * 
   * @param {string | Date} dateInput - Date string or Date object
   * @returns {Date} Parsed Date object
   */
  const toDate = (dateInput: string | Date): Date => {
    return typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  };

  const remaining = project.approvedBudget - project.expenditure;
  const budgetUtil = (project.expenditure / project.approvedBudget * 100).toFixed(1);

  /**
   * Calculate project duration in days
   * Handles date conversion from string or Date object
   * Rounds up to nearest day using Math.ceil()
   */
  const durationDays = Math.ceil(
    (toDate(project.endDate).getTime() - toDate(project.startDate).getTime()) / 
    (1000 * 60 * 60 * 24)
  );

  const chartData = [
    {
      name: 'Spent',
      value: project.expenditure,
      fill: 'var(--color-chart-1)'
    },
    {
      name: 'Remaining',
      value: Math.max(0, remaining),
      fill: 'var(--color-chart-2)'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Approved Budget</p>
            <p className="text-2xl font-bold text-foreground">
              ₹{(project.approvedBudget / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-muted-foreground mt-2">Total allocation</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Total Expenditure</p>
            <p className="text-2xl font-bold text-primary">
              ₹{(project.expenditure / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-muted-foreground mt-2">{budgetUtil}% utilized</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Remaining Funds</p>
            <p className={`text-2xl font-bold ${remaining > 0 ? 'text-chart-2' : 'text-destructive'}`}>
              ₹{(remaining / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-muted-foreground mt-2">Available balance</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-3">
            <p className="font-semibold text-foreground">Budget Utilization</p>
            <span className="text-lg font-bold text-primary">{budgetUtil}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className={`h-3 rounded-full ${
                parseFloat(budgetUtil) > 90 ? 'bg-destructive' :
                parseFloat(budgetUtil) > 70 ? 'bg-chart-4' :
                'bg-chart-2'
              }`}
              style={{ width: `${Math.min(100, parseFloat(budgetUtil))}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Budget Chart */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold text-foreground mb-4">Budget Allocation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ₹${(value / 1000000).toFixed(1)}M`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any) => `₹${(value / 1000000).toFixed(1)}M`}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Financial Details */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold text-foreground mb-4">Financial Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Budget Per Year</p>
              <p className="text-sm font-semibold text-foreground">
                ₹{(project.approvedBudget / 2 / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="bg-muted/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Spent Per Month (Avg)</p>
              <p className="text-sm font-semibold text-foreground">
                ₹{(project.expenditure / 24 / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="bg-muted/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Project Duration</p>
              <p className="text-sm font-semibold text-foreground">
                {durationDays} days
              </p>
            </div>
            <div className="bg-muted/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Burn Rate</p>
              <p className="text-sm font-semibold text-foreground">
                {((project.expenditure / project.approvedBudget) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
