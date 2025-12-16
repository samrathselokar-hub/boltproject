import { useState, useEffect } from 'react';
import { Client } from '../types/Client';
import { generateSampleData } from '../utils/sampleData';

export function useClientData() {
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    const storedClients = localStorage.getItem('clientTracker_clients');
    if (storedClients) {
      setClients(JSON.parse(storedClients));
    } else {
      const sampleData = generateSampleData();
      setClients(sampleData);
      localStorage.setItem('clientTracker_clients', JSON.stringify(sampleData));
    }
  }, []);

  const saveToStorage = (clientsData: Client[]) => {
    localStorage.setItem('clientTracker_clients', JSON.stringify(clientsData));
  };

  const addClient = (clientData: Omit<Client, 'id'>) => {
    const newClient: Client = {
      ...clientData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const updatedClients = [...clients, newClient];
    setClients(updatedClients);
    saveToStorage(updatedClients);
  };

  const updateClient = (updatedClient: Client) => {
    const updatedClients = clients.map(client =>
      client.id === updatedClient.id
        ? { ...updatedClient, updatedAt: new Date().toISOString() }
        : client
    );
    setClients(updatedClients);
    saveToStorage(updatedClients);
  };

  const deleteClient = (clientId: string) => {
    const updatedClients = clients.filter(client => client.id !== clientId);
    setClients(updatedClients);
    saveToStorage(updatedClients);
  };

  return {
    clients,
    addClient,
    updateClient,
    deleteClient,
  };
}