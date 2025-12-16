import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { ClientList } from './components/ClientList';
import { FollowUpViews } from './components/FollowUpViews';
import { Navigation } from './components/Navigation';
import { ClientModal } from './components/ClientModal';
import { useClientData } from './hooks/useClientData';
import { Client } from './types/Client';

type ViewType = 'dashboard' | 'clients' | 'site-visits' | 'deals' | 'advance-payment' | 'stages' | 'final-payment';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { clients, updateClient, addClient, deleteClient } = useClientData();

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };

  const handleAddClient = () => {
    setSelectedClient(null);
    setIsModalOpen(true);
  };

  const handleSaveClient = (clientData: Omit<Client, 'id'>) => {
    if (selectedClient) {
      updateClient({ ...selectedClient, ...clientData });
    } else {
      addClient(clientData);
    }
    setIsModalOpen(false);
    setSelectedClient(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard clients={clients} onEditClient={handleEditClient} />;
      case 'clients':
        return (
          <ClientList 
            clients={clients} 
            onEditClient={handleEditClient}
            onAddClient={handleAddClient}
            onDeleteClient={deleteClient}
          />
        );
      default:
        return (
          <FollowUpViews 
            viewType={currentView}
            clients={clients}
            onEditClient={handleEditClient}
            onUpdateClient={updateClient}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {isModalOpen && (
        <ClientModal
          client={selectedClient}
          onSave={handleSaveClient}
          onCancel={() => {
            setIsModalOpen(false);
            setSelectedClient(null);
          }}
        />
      )}
    </div>
  );
}

export default App;