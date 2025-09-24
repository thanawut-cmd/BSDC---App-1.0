import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NotificationIcon, UserCircleIcon } from './icons';

interface HeaderProps {
  showBackButton?: boolean;
  title?: string;
  rightButtons?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ showBackButton = false, title, rightButtons }) => {
  const navigate = useNavigate();

  return (
    <header className="bg-white/80 backdrop-blur-xl backdrop-saturate-200 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-16 border-b border-gray-200/30 shadow-sm">
      <div className="flex items-center space-x-2">
        {showBackButton && (
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full mr-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        {!showBackButton && (
          <img
            src="https://bsdcdental.com/wp-content/uploads/2023/01/LOGO_BSDC_PNG.png"
            alt="BSDC Dental Logo"
            className="w-8 h-8 object-contain"
          />
        )}
        <h1 className="text-xl font-bold text-text-heading font-heading">
          {title || 'BSDC Dental'}
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        {rightButtons || (
          <>
            <button
              onClick={() => navigate('/notification')}
              className="relative text-gray-800"
            >
              <NotificationIcon className="w-6 h-6" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <UserCircleIcon className="w-8 h-8" />
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;