import React from 'react';
import { NotificationIcon, UserCircleIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10 flex items-center justify-between p-4 border-b border-gray-200">
      <div className="flex items-center space-x-2">
        <img 
          src="https://bsdcdental.com/wp-content/uploads/2023/01/LOGO_BSDC_PNG.png"
          alt="BSDC Dental Logo"
          className="w-8 h-8 object-contain"
        />
        <h1 className="text-xl font-bold text-text-heading font-heading">BSDC Dental</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-800">
          <NotificationIcon className="w-6 h-6" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
        <button className="text-gray-500">
          <UserCircleIcon className="w-8 h-8" />
        </button>
      </div>
    </header>
  );
};

export default Header;