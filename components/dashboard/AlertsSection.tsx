'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/lib/types';
import { storage } from '@/lib/storage';
import { MOCK_ALERTS } from '@/lib/constants';
import AlertDetailModal from './AlertDetailModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function AlertsSection() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const stored = storage.getAlerts();
    setAlerts(stored.length > 0 ? stored : MOCK_ALERTS);
  }, []);

  const handleAlertClick = (alert: Alert) => {
    setSelectedAlert(alert);
    setShowModal(true);
  };

  const handleUpdateStatus = (alertId: string, newStatus: 'open' | 'in-progress' | 'resolved') => {
    const updated = alerts.map(a =>
      a.id === alertId ? { ...a, status: newStatus, updatedAt: new Date() } : a
    );
    setAlerts(updated);
    storage.setAlerts(updated);

    if (selectedAlert?.id === alertId) {
      setSelectedAlert({ ...selectedAlert, status: newStatus, updatedAt: new Date() });
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive/10 border-destructive hover:bg-destructive/20';
      case 'high':
        return 'bg-chart-4/10 border-chart-4 hover:bg-chart-4/20';
      case 'medium':
        return 'bg-chart-3/10 border-chart-3 hover:bg-chart-3/20';
      default:
        return 'bg-chart-1/10 border-chart-1 hover:bg-chart-1/20';
    }
  };

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive text-destructive-foreground';
      case 'high':
        return 'bg-chart-4 text-white';
      case 'medium':
        return 'bg-chart-3 text-white';
      default:
        return 'bg-chart-1 text-white';
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Alerts & Issues</CardTitle>
              <CardDescription>Critical items requiring attention</CardDescription>
            </div>
            <Badge variant="secondary">{alerts.length} Total</Badge>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {alerts.length > 0 ? (
              <>
                {alerts.slice(0, 5).map((alert) => (
                <button
                  key={alert.id}
                  onClick={() => handleAlertClick(alert)}
                  className={`w-full p-4 rounded-lg border-2 transition-colors text-left ${getSeverityColor(alert.severity)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground">{alert.title}</h4>
                        <Badge className={getSeverityBadgeColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {alert.description}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {alert.type}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            alert.status === 'open' ? 'bg-chart-1/20' :
                            alert.status === 'in-progress' ? 'bg-chart-3/20' :
                            'bg-chart-2/20'
                          }`}
                        >
                          {alert.status}
                        </Badge>
                      </div>
                    </div>
                    {alert.assignedTo && (
                      <div className="ml-4 text-right">
                        <p className="text-xs text-muted-foreground">Assigned to</p>
                        <p className="text-sm font-semibold text-foreground">
                          {alert.assignedTo.name}
                        </p>
                      </div>
                    )}
                  </div>
                </button>
                ))}
                {alerts.length > 5 && (
                  <Link href="/risks">
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      View All Alerts ({alerts.length})
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                )}
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No alerts at this time. Great job!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <AlertDetailModal
          alert={selectedAlert}
          open={showModal}
          onOpenChange={setShowModal}
          onStatusChange={handleUpdateStatus}
        />
      )}
    </>
  );
}
