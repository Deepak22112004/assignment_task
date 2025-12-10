import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ContactDetails = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/contacts');
        setContacts(response.data);
      } catch (error) {
        console.error('Error fetching contacts:', error);
      }
    };
    fetchContacts();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Contact Form Details</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="w-1/4 py-3 px-4 uppercase font-semibold text-sm">Full Name</th>
              <th className="w-1/4 py-3 px-4 uppercase font-semibold text-sm">Email</th>
              <th className="w-1/4 py-3 px-4 uppercase font-semibold text-sm">Mobile Number</th>
              <th className="w-1/4 py-3 px-4 uppercase font-semibold text-sm">City</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {contacts.map((contact) => (
              <tr key={contact._id}>
                <td className="w-1/4 py-3 px-4">{contact.fullName}</td>
                <td className="w-1/4 py-3 px-4">{contact.email}</td>
                <td className="w-1/4 py-3 px-4">{contact.mobileNumber}</td>
                <td className="w-1/4 py-3 px-4">{contact.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactDetails;
