import type React from 'react';

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, title }) => {
  return (
    <div className="flex justify-between items-center px-4 lg:px-8 mb-3">
      <div className="flex items-center">
        <div className="w-8 h-8 flex items-center justify-center rounded-full mr-2">
          {icon}
        </div>
        <h2 className="text-xl font-bold text-text-heading">{title}</h2>
      </div>
      <button className="text-caption font-regular text-text-link px-4 py-1.5 rounded-full transition-colors">
        See all
      </button>
    </div>
  );
};

export default SectionHeader;