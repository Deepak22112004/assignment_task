import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="flex items-center">
          <img src="https://www.flipr.ai/images/logo-dark.svg" alt="Logo" className="h-8" />
        </div>
        <nav className="hidden md:flex space-x-4">
          <a href="#projects" className="text-gray-600 hover:text-gray-800">Our Projects</a>
          <a href="#clients" className="text-gray-600 hover:text-gray-800">Happy Clients</a>
          <a href="#contact" className="text-gray-600 hover:text-gray-800">Contact Us</a>
        </nav>
        <div className="hidden md:flex items-center space-x-2">
          <a href="/admin" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Admin Panel</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
