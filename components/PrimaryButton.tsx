import React from 'react';

interface PrimaryButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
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
      className={`${fullWidth ? 'flex-1' : ''} bg-primary text-white py-3 px-4 rounded-lg font-semibold text-base sm:text-heading-sm hover:bg-primary/90 transition-colors flex items-center justify-center min-h-[48px] disabled:bg-gray-300 disabled:cursor-not-allowed ${className}`}
    >
      {icon && <span className="mr-2 flex-shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
    </button>
  );
};

export default PrimaryButton;