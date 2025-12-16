import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { Client, StageKey } from '../types/Client';
import { addDays } from '../utils/dateUtils';

interface ClientModalProps {
  client: Client | null;
  onSave: (client: Omit<Client, 'id'>) => void;
  onCancel: () => void;
}

export function ClientModal({ client, onSave, onCancel }: ClientModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    number: '',
    address: '',
    interested: false,
    siteVisit: false,
    deal: false,
    advancePayment: 'Pending' as 'Done' | 'Pending',
    stage1: 'Pending' as 'Done' | 'Pending',
    stage2: 'Pending' as 'Done' | 'Pending',
    stage3: 'Pending' as 'Done' | 'Pending',
    stage4: 'Pending' as 'Done' | 'Pending',
    stage5: 'Pending' as 'Done' | 'Pending',
    finalPayment: 'Pending' as 'Done' | 'Pending',
    followUpDate: '',
    notes: '',
  });

  useEffect(() => {
    if (client) {
      setFormData({
        name: client.name,
        number: client.number,
        address: client.address,
        interested: client.interested,
        siteVisit: client.siteVisit,
        deal: client.deal,
        advancePayment: client.advancePayment,
        stage1: client.stage1,
        stage2: client.stage2,
        stage3: client.stage3,
        stage4: client.stage4,
        stage5: client.stage5,
        finalPayment: client.finalPayment,
        followUpDate: client.followUpDate || '',
        notes: client.notes,
      });
    } else {
      setFormData({
        name: '',
        number: '',
        address: '',
        interested: false,
        siteVisit: false,
        deal: false,
        advancePayment: 'Pending',
        stage1: 'Pending',
        stage2: 'Pending',
        stage3: 'Pending',
        stage4: 'Pending',
        stage5: 'Pending',
        finalPayment: 'Pending',
        followUpDate: addDays(new Date(), 7),
        notes: '',
      });
    }
  }, [client]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleCheckboxChange = (field: keyof typeof formData) => {
    setFormData(prev => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSelectChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {client ? 'Edit Client' : 'Add New Client'}
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Basic Information</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.number}
                  onChange={(e) => setFormData(prev => ({ ...prev, number: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <textarea
                rows={2}
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Progress Status */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Progress Status</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.interested}
                  onChange={() => handleCheckboxChange('interested')}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Interested</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.siteVisit}
                  onChange={() => handleCheckboxChange('siteVisit')}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Site Visit</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.deal}
                  onChange={() => handleCheckboxChange('deal')}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Deal Confirmed</span>
              </label>
            </div>
          </div>

          {/* Payment Status */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Payment Status</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Advance Payment
                </label>
                <select
                  value={formData.advancePayment}
                  onChange={(e) => handleSelectChange('advancePayment', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Done">Done</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Final Payment
                </label>
                <select
                  value={formData.finalPayment}
                  onChange={(e) => handleSelectChange('finalPayment', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stages */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Project Stages</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {(['stage1', 'stage2', 'stage3', 'stage4', 'stage5'] as StageKey[]).map((stage, index) => (
                <div key={stage}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stage {index + 1}
                  </label>
                  <select
                    value={formData[stage]}
                    onChange={(e) => handleSelectChange(stage, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Follow-up and Notes */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Follow-up & Notes</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Follow-up Date
              </label>
              <input
                type="date"
                value={formData.followUpDate}
                onChange={(e) => setFormData(prev => ({ ...prev, followUpDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add any relevant notes about this client..."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Save className="h-4 w-4" />
              <span>{client ? 'Update' : 'Save'} Client</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}