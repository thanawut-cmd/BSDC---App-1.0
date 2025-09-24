import React from 'react';

interface OutlineButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const OutlineButton: React.FC<OutlineButtonProps> = ({
  onClick,
  children,
  icon,
  type = 'button',
  disabled = false,
  className = '',
  fullWidth = true
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${fullWidth ? 'flex-1' : ''} bg-white text-primary py-3 px-4 rounded-lg font-semibold text-base sm:text-heading-sm border-2 border-primary hover:bg-background-page transition-colors flex items-center justify-center min-h-[48px] disabled:border-gray-300 disabled:text-gray-300 disabled:cursor-not-allowed ${className}`}
    >
      {icon && <span className="mr-2 flex-shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
    </button>
  );
};

export default OutlineButton;