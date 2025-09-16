import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="text-white text-lg font-bold">ProjectManager</Link>
        <div>
          <Link to="/projects" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Projects</Link>
          <Link to="/tasks" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Tasks</Link>
          <button className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
