'use client';

import React from 'react';
import DashboardCards from '@/components/dashboard/DashboardCards';
import AlertsSection from '@/components/dashboard/AlertsSection';
import DashboardCharts from '@/components/dashboard/DashboardCharts';

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Executive overview of satellite program</p>
      </div>

      {/* Main Stats Cards */}
      <DashboardCards />

      {/* Charts Section */}
      <DashboardCharts />

      {/* Alerts Section */}
      <AlertsSection />
    </div>
  );
}
