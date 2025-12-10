import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Clients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/clients');
        setClients(response.data);
      } catch (error) {
        console.error('Error fetching clients:', error);
      }
    };
    fetchClients();
  }, []);

  return (
    <section id="clients" className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Happy Clients</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clients.map((client) => (
            <div key={client._id} className="bg-white rounded-lg shadow-md p-6 text-center">
              <img src={`http://localhost:5000/${client.image}`} alt={client.name} className="w-24 h-24 rounded-full mx-auto mb-4" />
              <p className="text-gray-700 mb-4">{client.description}</p>
              <h3 className="text-xl font-bold">{client.name}</h3>
              <p className="text-gray-500">{client.designation}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
