import React from 'react';
import { Client } from '../types/Client';
import { ConversionFunnel } from './dashboard/ConversionFunnel';
import { FollowUpStats } from './dashboard/FollowUpStats';
import { DueThisWeek } from './dashboard/DueThisWeek';
import { RevenueTracker } from './dashboard/RevenueTracker';
import { QuickStats } from './dashboard/QuickStats';

interface DashboardProps {
  clients: Client[];
  onEditClient: (client: Client) => void;
}

export function Dashboard({ clients, onEditClient }: DashboardProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      <QuickStats clients={clients} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConversionFunnel clients={clients} />
        <FollowUpStats clients={clients} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DueThisWeek clients={clients} onEditClient={onEditClient} />
        <RevenueTracker clients={clients} />
      </div>
    </div>
  );
}