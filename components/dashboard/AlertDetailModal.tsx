'use client';

import React, { useState } from 'react';
import { Alert } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';

interface AlertDetailModalProps {
  alert: Alert;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStatusChange: (alertId: string, status: 'open' | 'in-progress' | 'resolved') => void;
}

export default function AlertDetailModal({
  alert,
  open,
  onOpenChange,
  onStatusChange,
}: AlertDetailModalProps) {
  const [selectedStatus, setSelectedStatus] = useState(alert.status);

  const handleStatusChange = (status: 'open' | 'in-progress' | 'resolved') => {
    setSelectedStatus(status);
    onStatusChange(alert.id, status);
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      case 'high':
        return <AlertCircle className="w-5 h-5 text-chart-4" />;
      case 'medium':
        return <Clock className="w-5 h-5 text-chart-3" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-chart-1" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 flex-1">
              {getSeverityIcon(alert.severity)}
              <div className="flex-1">
                <DialogTitle className="text-lg">{alert.title}</DialogTitle>
                <DialogDescription className="text-sm mt-1">
                  Alert ID: {alert.id}
                </DialogDescription>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Description */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">Description</h4>
            <p className="text-sm text-muted-foreground">{alert.description}</p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Severity</p>
              <Badge className={`${
                alert.severity === 'critical' ? 'bg-destructive' :
                alert.severity === 'high' ? 'bg-chart-4' :
                alert.severity === 'medium' ? 'bg-chart-3' :
                'bg-chart-1'
              }`}>
                {alert.severity}
              </Badge>
            </div>

            <div className="bg-muted/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Type</p>
              <Badge variant="outline" className="text-xs">
                {alert.type}
              </Badge>
            </div>

            {alert.assignedTo && (
              <div className="col-span-2 bg-muted/50 rounded p-3">
                <p className="text-xs text-muted-foreground mb-2">Assigned To</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                    {alert.assignedTo.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {alert.assignedTo.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {alert.assignedTo.email}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Status Selection */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Update Status</h4>
            <div className="space-y-2">
              {['open', 'in-progress', 'resolved'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status as any)}
                  className={`w-full p-2 rounded border transition-colors text-left text-sm font-medium ${
                    selectedStatus === status
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-muted border-border text-foreground hover:bg-muted/80'
                  }`}
                >
                  {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Created Info */}
          <div className="text-xs text-muted-foreground border-t border-border pt-3">
            <p>Created: {new Date(alert.createdAt).toLocaleDateString()}</p>
            <p>Last updated: {new Date(alert.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="flex-1"
          >
            Close
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            className="flex-1"
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
