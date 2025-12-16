import React from 'react';
import { Client } from '../../types/Client';

interface FollowUpStatsProps {
  clients: Client[];
}

export function FollowUpStats({ clients }: FollowUpStatsProps) {
  const stats = [
    {
      label: 'Site Visits Needed',
      count: clients.filter(c => c.interested && !c.siteVisit).length,
      color: 'bg-orange-500',
    },
    {
      label: 'Deal Follow-ups',
      count: clients.filter(c => c.siteVisit && !c.deal).length,
      color: 'bg-blue-500',
    },
    {
      label: 'Advance Payment Due',
      count: clients.filter(c => c.deal && c.advancePayment === 'Pending').length,
      color: 'bg-yellow-500',
    },
    {
      label: 'Stage Progress',
      count: clients.filter(c => {
        return ['stage1', 'stage2', 'stage3', 'stage4', 'stage5'].some(stage => 
          c[stage as keyof Client] === 'Pending'
        );
      }).length,
      color: 'bg-purple-500',
    },
    {
      label: 'Final Payment Due',
      count: clients.filter(c => c.finalPayment === 'Pending').length,
      color: 'bg-green-500',
    },
  ];

  const total = stats.reduce((sum, stat) => sum + stat.count, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow-ups by Category</h3>
      
      {total === 0 ? (
        <div className="text-center text-gray-500 py-8">
          <p>No pending follow-ups</p>
        </div>
      ) : (
        <div className="space-y-4">
          {stats.map((stat) => {
            const percentage = (stat.count / total) * 100;
            
            return (
              <div key={stat.label} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                  <span className="text-sm text-gray-700">{stat.label}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${stat.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-8 text-right">
                    {stat.count}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}