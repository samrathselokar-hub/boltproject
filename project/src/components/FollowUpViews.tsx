import React, { useState } from 'react';
import { Search, Phone, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { Client, StageKey } from '../types/Client';
import { StatusBadge } from './ui/StatusBadge';
import { formatDate } from '../utils/dateUtils';

type ViewType = 'site-visits' | 'deals' | 'advance-payment' | 'stages' | 'final-payment';

interface FollowUpViewsProps {
  viewType: ViewType;
  clients: Client[];
  onEditClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
}

export function FollowUpViews({ viewType, clients, onEditClient, onUpdateClient }: FollowUpViewsProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const getFilteredClients = () => {
    let filtered: Client[] = [];
    
    switch (viewType) {
      case 'site-visits':
        filtered = clients.filter(c => c.interested && !c.siteVisit);
        break;
      case 'deals':
        filtered = clients.filter(c => c.siteVisit && !c.deal);
        break;
      case 'advance-payment':
        filtered = clients.filter(c => c.deal && c.advancePayment === 'Pending');
        break;
      case 'stages':
        filtered = clients.filter(c => {
          const stages: StageKey[] = ['stage1', 'stage2', 'stage3', 'stage4', 'stage5'];
          return stages.some(stage => c[stage] === 'Pending');
        });
        break;
      case 'final-payment':
        filtered = clients.filter(c => c.finalPayment === 'Pending');
        break;
      default:
        filtered = [];
    }

    return filtered.filter(client =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.number.includes(searchTerm) ||
      client.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const getViewTitle = () => {
    const titles = {
      'site-visits': 'Site Visit Follow-ups',
      'deals': 'Deal Follow-ups',
      'advance-payment': 'Advance Payment Pending',
      'stages': 'Stage Follow-ups',
      'final-payment': 'Final Payment Follow-ups',
    };
    return titles[viewType];
  };

  const getViewDescription = () => {
    const descriptions = {
      'site-visits': 'Clients who are interested but haven\'t had a site visit yet',
      'deals': 'Clients who had a site visit but deal isn\'t confirmed yet',
      'advance-payment': 'Clients with confirmed deals waiting for advance payment',
      'stages': 'Clients with pending stages in their project timeline',
      'final-payment': 'Clients with pending final payments',
    };
    return descriptions[viewType];
  };

  const handleQuickAction = (client: Client, action: string) => {
    const updatedClient = { ...client };
    
    switch (action) {
      case 'mark-site-visit':
        updatedClient.siteVisit = true;
        break;
      case 'mark-deal':
        updatedClient.deal = true;
        break;
      case 'mark-advance-payment':
        updatedClient.advancePayment = 'Done';
        break;
      case 'mark-final-payment':
        updatedClient.finalPayment = 'Done';
        break;
    }
    
    onUpdateClient(updatedClient);
  };

  const filteredClients = getFilteredClients();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{getViewTitle()}</h1>
        <p className="text-gray-600 mt-2">{getViewDescription()}</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Search clients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <div
            key={client.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
              <button
                onClick={() => onEditClient(client)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Edit
              </button>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="h-4 w-4" />
                <span>{client.number}</span>
              </div>
              <div className="flex items-start space-x-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-2">{client.address}</span>
              </div>
              {client.followUpDate && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Follow-up: {formatDate(client.followUpDate)}</span>
                </div>
              )}
            </div>

            {viewType === 'stages' && (
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Stage Progress:</div>
                <div className="flex flex-wrap gap-1">
                  {(['stage1', 'stage2', 'stage3', 'stage4', 'stage5'] as StageKey[]).map((stage) => (
                    <StatusBadge
                      key={stage}
                      status={client[stage]}
                      label={stage.replace('stage', 'S')}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <p className="text-sm text-gray-600 line-clamp-2">{client.notes}</p>
            </div>

            <div className="flex space-x-2">
              {viewType === 'site-visits' && (
                <button
                  onClick={() => handleQuickAction(client, 'mark-site-visit')}
                  className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark Visited</span>
                </button>
              )}

              {viewType === 'deals' && (
                <button
                  onClick={() => handleQuickAction(client, 'mark-deal')}
                  className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark Deal Done</span>
                </button>
              )}

              {viewType === 'advance-payment' && (
                <button
                  onClick={() => handleQuickAction(client, 'mark-advance-payment')}
                  className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark Paid</span>
                </button>
              )}

              {viewType === 'final-payment' && (
                <button
                  onClick={() => handleQuickAction(client, 'mark-final-payment')}
                  className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark Paid</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            {searchTerm 
              ? 'No clients found matching your search.'
              : 'No follow-ups needed in this category.'
            }
          </p>
        </div>
      )}
    </div>
  );
}