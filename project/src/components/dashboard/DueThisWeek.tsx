import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { Client } from '../../types/Client';
import { isWithinDays } from '../../utils/dateUtils';

interface DueThisWeekProps {
  clients: Client[];
  onEditClient: (client: Client) => void;
}

export function DueThisWeek({ clients, onEditClient }: DueThisWeekProps) {
  const dueThisWeek = clients.filter(client => {
    if (!client.followUpDate) return false;
    return isWithinDays(client.followUpDate, 7);
  }).sort((a, b) => {
    if (!a.followUpDate || !b.followUpDate) return 0;
    return new Date(a.followUpDate).getTime() - new Date(b.followUpDate).getTime();
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <Calendar className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Due This Week</h3>
      </div>
      
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {dueThisWeek.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No follow-ups due this week</p>
        ) : (
          dueThisWeek.map((client) => (
            <div
              key={client.id}
              onClick={() => onEditClient(client)}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-medium text-gray-900">{client.name}</h4>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Phone className="h-3 w-3" />
                    <span className="text-xs">{client.number}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{client.notes.slice(0, 50)}...</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  {client.followUpDate ? new Date(client.followUpDate).toLocaleDateString() : 'No date'}
                </div>
                <div className="text-xs text-gray-500">
                  {client.followUpDate && isWithinDays(client.followUpDate, 1) ? 'Due today' : 'Due soon'}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}