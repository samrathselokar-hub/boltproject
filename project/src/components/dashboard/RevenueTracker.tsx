import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import { Client } from '../../types/Client';

interface RevenueTrackerProps {
  clients: Client[];
}

export function RevenueTracker({ clients }: RevenueTrackerProps) {
  // Mock revenue values - in a real app, these would come from your data
  const avgDealValue = 25000;
  const advancePaymentPercent = 0.3;
  
  const dealsWithAdvance = clients.filter(c => c.advancePayment === 'Done').length;
  const completedDeals = clients.filter(c => c.finalPayment === 'Done').length;
  const pendingFinalPayments = clients.filter(c => c.finalPayment === 'Pending' && c.advancePayment === 'Done').length;
  
  const advanceRevenue = dealsWithAdvance * avgDealValue * advancePaymentPercent;
  const finalRevenue = completedDeals * avgDealValue * (1 - advancePaymentPercent);
  const totalRevenue = advanceRevenue + finalRevenue;
  const pendingRevenue = pendingFinalPayments * avgDealValue * (1 - advancePaymentPercent);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <DollarSign className="h-5 w-5 text-green-600" />
        <h3 className="text-lg font-semibold text-gray-900">Revenue Tracking</h3>
      </div>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              ${totalRevenue.toLocaleString()}
            </div>
            <div className="text-sm text-green-700">Total Revenue</div>
          </div>
          
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              ${pendingRevenue.toLocaleString()}
            </div>
            <div className="text-sm text-blue-700">Pending Revenue</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Advance Payments</span>
            <span className="font-semibold text-gray-900">${advanceRevenue.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Final Payments</span>
            <span className="font-semibold text-gray-900">${finalRevenue.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center pt-2 border-t border-gray-200">
            <span className="text-sm font-medium text-gray-700">Expected Pipeline Value</span>
            <span className="font-bold text-gray-900">
              ${(clients.filter(c => c.deal).length * avgDealValue).toLocaleString()}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-green-600">
          <TrendingUp className="h-4 w-4" />
          <span>Average Deal Value: ${avgDealValue.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}