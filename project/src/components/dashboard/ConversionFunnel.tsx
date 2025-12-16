import React from 'react';
import { Client } from '../../types/Client';

interface ConversionFunnelProps {
  clients: Client[];
}

export function ConversionFunnel({ clients }: ConversionFunnelProps) {
  const stages = [
    {
      label: 'Interested',
      count: clients.filter(c => c.interested).length,
      color: 'bg-blue-500',
    },
    {
      label: 'Site Visit',
      count: clients.filter(c => c.siteVisit).length,
      color: 'bg-indigo-500',
    },
    {
      label: 'Deal Closed',
      count: clients.filter(c => c.deal).length,
      color: 'bg-purple-500',
    },
    {
      label: 'Advance Payment',
      count: clients.filter(c => c.advancePayment === 'Done').length,
      color: 'bg-green-500',
    },
    {
      label: 'Final Payment',
      count: clients.filter(c => c.finalPayment === 'Done').length,
      color: 'bg-emerald-500',
    },
  ];

  const maxCount = Math.max(...stages.map(s => s.count));

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Funnel</h3>
      
      <div className="space-y-4">
        {stages.map((stage, index) => {
          const percentage = maxCount > 0 ? (stage.count / maxCount) * 100 : 0;
          const conversionRate = index > 0 && stages[index - 1].count > 0
            ? ((stage.count / stages[index - 1].count) * 100).toFixed(1)
            : '100.0';
          
          return (
            <div key={stage.label} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{stage.label}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-gray-900">{stage.count}</span>
                  {index > 0 && (
                    <span className="text-xs text-gray-500">({conversionRate}%)</span>
                  )}
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${stage.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}