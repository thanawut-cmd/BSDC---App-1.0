import type React from 'react';
import { useNavigate } from 'react-router-dom';

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  seeAllLink?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, title, seeAllLink }) => {
  const navigate = useNavigate();

  const handleSeeAllClick = () => {
    if (seeAllLink) {
      navigate(seeAllLink);
    }
  };

  return (
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center">
        <div className="w-8 h-8 flex items-center justify-center rounded-full mr-2">
          {icon}
        </div>
        <h2 className="text-xl font-bold text-text-heading">{title}</h2>
      </div>
      {seeAllLink && (
        <button
          onClick={handleSeeAllClick}
          className="text-caption font-regular text-text-link py-1.5 transition-colors hover:text-text-link/80"
        >
          See all
        </button>
      )}
    </div>
  );
};

export default SectionHeader;