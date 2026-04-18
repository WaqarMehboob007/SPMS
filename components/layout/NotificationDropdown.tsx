'use client';

import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Alert } from '@/lib/types';
import { storage } from '@/lib/storage';
import { MOCK_ALERTS } from '@/lib/constants';
import AlertDetailModal from '@/components/dashboard/AlertDetailModal';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useRouter } from 'next/navigation';

export default function NotificationDropdown() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const stored = storage.getAlerts();
    setAlerts(stored.length > 0 ? stored : MOCK_ALERTS);
  }, []);

  // Count total alerts with open/in-progress status (all alerts count)
  const totalAlerts = alerts.length;
  const unreadCount = alerts.filter(a => a.status === 'open' || a.status === 'in-progress').length;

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

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="relative group"
          >
            <Bell className="w-5 h-5 group-hover:text-primary transition-colors" />
            {totalAlerts > 0 && (
              <span className="absolute -top-1 -right-1 w-6 h-6 bg-destructive text-white dark:text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg ring-2 ring-background">
                {totalAlerts > 99 ? '99+' : totalAlerts}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-80">
          <div className="px-4 py-3 border-b border-border">
            <h3 className="font-semibold text-sm text-foreground">Notifications</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {unreadCount} unread of {totalAlerts} total
            </p>
          </div>

          <ScrollArea className="h-96">
            {alerts.length > 0 ? (
              <div className="divide-y divide-border">
                {alerts.map((alert) => (
                  <button
                    key={alert.id}
                    onClick={() => handleAlertClick(alert)}
                    className={`w-full text-left px-4 py-3 hover:bg-muted transition-colors focus:outline-none ${
                      alert.status === 'open' ? 'bg-muted/50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${alert.severity === 'critical' ? 'bg-destructive' :
                        alert.severity === 'high' ? 'bg-orange-500 dark:bg-orange-500' :
                        alert.severity === 'medium' ? 'bg-yellow-500 dark:bg-yellow-600' :
                        'bg-blue-500 dark:bg-blue-600'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {alert.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {alert.description}
                        </p>
                        <div className="flex gap-2 mt-2 flex-wrap">
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            alert.severity === 'critical' ? 'bg-destructive/20 text-destructive dark:text-destructive' :
                            alert.severity === 'high' ? 'bg-orange-500/20 text-orange-700 dark:text-orange-400' :
                            alert.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400' :
                            'bg-blue-500/20 text-blue-700 dark:text-blue-400'
                          }`}>
                            {alert.severity}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            alert.status === 'open' ? 'bg-destructive/20 text-destructive dark:text-destructive' :
                            alert.status === 'in-progress' ? 'bg-orange-500/20 text-orange-700 dark:text-orange-400' :
                            'bg-green-500/20 text-green-700 dark:text-green-400'
                          }`}>
                            {alert.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-8 text-center text-muted-foreground text-sm">
                No alerts
              </div>
            )}
          </ScrollArea>

          <div className="px-4 py-3 border-t border-border">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={() => {
                router.push('/risks');
              }}
            >
              View All Alerts →
            </Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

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
