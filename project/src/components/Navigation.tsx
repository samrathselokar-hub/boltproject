import React from 'react';
import { BarChart3, Users, Calendar, DollarSign, MapPin, Handshake, Settings, TrendingUp } from 'lucide-react';

type ViewType = 'dashboard' | 'clients' | 'site-visits' | 'deals' | 'advance-payment' | 'stages' | 'final-payment';

interface NavigationProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: BarChart3 },
    { id: 'clients' as ViewType, label: 'All Clients', icon: Users },
    { id: 'site-visits' as ViewType, label: 'Site Visits', icon: MapPin },
    { id: 'deals' as ViewType, label: 'Deals', icon: Handshake },
    { id: 'advance-payment' as ViewType, label: 'Advance Payment', icon: DollarSign },
    { id: 'stages' as ViewType, label: 'Stages', icon: TrendingUp },
    { id: 'final-payment' as ViewType, label: 'Final Payment', icon: Settings },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Client Tracker</h1>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentView === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="md:hidden">
            <select
              value={currentView}
              onChange={(e) => onViewChange(e.target.value as ViewType)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              {navItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}