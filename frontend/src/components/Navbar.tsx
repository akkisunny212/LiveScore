import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-green-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-white text-xl font-bold">CricketLive</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link 
              to="/" 
              className="text-white hover:text-green-200 px-3 py-2 rounded-md text-sm font-medium"
            >
              Live Scores
            </Link>
            <Link 
              to="/matches" 
              className="text-white hover:text-green-200 px-3 py-2 rounded-md text-sm font-medium"
            >
              All Matches
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;