'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { storage } from '@/lib/storage';
import { MOCK_RISKS } from '@/lib/constants';
import { Risk } from '@/lib/types';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RisksPage() {
  const [risks, setRisks] = useState<Risk[]>([]);

  useEffect(() => {
    const stored = storage.getRisks();
    setRisks(stored.length > 0 ? stored : MOCK_RISKS);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive';
      case 'high':
        return 'bg-chart-4';
      case 'medium':
        return 'bg-chart-3';
      default:
        return 'bg-chart-1';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-destructive';
      case 'in-progress':
        return 'bg-chart-1';
      case 'resolved':
        return 'bg-chart-2';
      default:
        return 'bg-muted';
    }
  };

  const riskMatrixData = risks.map(r => ({
    x: r.probability,
    y: r.impact,
    fill: getSeverityColor(r.severity),
    title: r.title
  }));

  const criticalRisks = risks.filter(r => r.severity === 'critical').length;
  const openRisks = risks.filter(r => r.status === 'open').length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Risks & Alerts</h1>
        <p className="text-muted-foreground mt-2">Risk management and mitigation tracking</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Risks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{risks.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active risks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{criticalRisks}</div>
            <p className="text-xs text-muted-foreground mt-1">Require immediate action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Open</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-4">{openRisks}</div>
            <p className="text-xs text-muted-foreground mt-1">Not yet addressed</p>
          </CardContent>
        </Card>
      </div>

      {/* Risk Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Risk Matrix</CardTitle>
          <CardDescription>Probability vs Impact</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="x" 
                name="Probability" 
                type="number" 
                domain={[0, 5]}
                stroke="var(--color-muted-foreground)"
                label={{ value: 'Probability →', position: 'insideBottomRight', offset: -5, fill: 'var(--color-foreground)' }}
              />
              <YAxis 
                dataKey="y" 
                name="Impact" 
                type="number" 
                domain={[0, 5]}
                stroke="var(--color-muted-foreground)"
                label={{ value: 'Impact →', angle: -90, position: 'insideLeft', fill: 'var(--color-foreground)' }}
              />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Risks" data={riskMatrixData} fill="#8884d8">
                {riskMatrixData.map((entry, index) => (
                  <Scatter key={`scatter-${index}`} dataKey="y" fill={entry.fill} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Risks List */}
      <Card>
        <CardHeader>
          <CardTitle>All Risks</CardTitle>
          <CardDescription>{risks.length} risks identified</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {risks.map((risk) => (
              <div
                key={risk.id}
                className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{risk.title}</h3>
                  <div className="flex gap-2">
                    <Badge className={getSeverityColor(risk.severity)}>
                      {risk.severity}
                    </Badge>
                    <Badge className={getStatusColor(risk.status)}>
                      {risk.status}
                    </Badge>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3">{risk.description}</p>

                <div className="grid grid-cols-4 gap-3 mb-3">
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-xs text-muted-foreground">Probability</p>
                    <p className="text-sm font-semibold text-foreground">{risk.probability}/5</p>
                  </div>
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-xs text-muted-foreground">Impact</p>
                    <p className="text-sm font-semibold text-foreground">{risk.impact}/5</p>
                  </div>
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className="text-sm font-semibold text-foreground">{risk.probability * risk.impact}</p>
                  </div>
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-xs text-muted-foreground">Owner</p>
                    <p className="text-sm font-semibold text-foreground">{risk.owner.name}</p>
                  </div>
                </div>

                <div className="bg-muted/30 rounded p-2">
                  <p className="text-xs text-muted-foreground mb-1">Mitigation Strategy</p>
                  <p className="text-xs text-foreground">{risk.mitigation}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
