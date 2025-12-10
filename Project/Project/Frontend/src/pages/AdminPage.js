import React, { useState } from 'react';
import AddProject from '../components/AddProject';
import AddClient from '../components/AddClient';
import ContactDetails from '../components/ContactDetails';
import SubscribedUsers from '../components/SubscribedUsers';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
      <div className="flex border-b mb-8">
        <button
          className={`px-4 py-2 ${activeTab === 'projects' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Manage Projects
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'clients' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('clients')}
        >
          Manage Clients
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'contacts' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          Contact Form Details
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'users' ? 'border-b-2 border-blue-500' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Subscribed Users
        </button>
      </div>
      <div>
        {activeTab === 'projects' && <AddProject />}
        {activeTab === 'clients' && <AddClient />}
        {activeTab === 'contacts' && <ContactDetails />}
        {activeTab === 'users' && <SubscribedUsers />}
      </div>
    </div>
  );
};

export default AdminPage;
