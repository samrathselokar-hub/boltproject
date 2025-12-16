import React from 'react';
import { Users, MapPin, Handshake, DollarSign } from 'lucide-react';
import { Client } from '../../types/Client';

interface QuickStatsProps {
  clients: Client[];
}

export function QuickStats({ clients }: QuickStatsProps) {
  const stats = [
    {
      label: 'Total Clients',
      value: clients.length,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      label: 'Site Visits Pending',
      value: clients.filter(c => c.interested && !c.siteVisit).length,
      icon: MapPin,
      color: 'bg-orange-500',
    },
    {
      label: 'Active Deals',
      value: clients.filter(c => c.siteVisit && c.deal).length,
      icon: Handshake,
      color: 'bg-green-500',
    },
    {
      label: 'Final Payments Due',
      value: clients.filter(c => c.finalPayment === 'Pending').length,
      icon: DollarSign,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.color}`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}