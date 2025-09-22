import React from 'react';
import type { TreatmentCategory } from '../types';

interface CategoryIconProps {
  category: TreatmentCategory;
}

const CategoryIcon: React.FC<CategoryIconProps> = ({ category }) => {
  const { Icon, name } = category;
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-background-card shadow-card flex items-center justify-center mb-2 transition-transform">
        <Icon className="w-full h-full" />
      </div>
      <p className="text-sm text-text-secondary leading-tight">{name}</p>
    </div>
  );
};

export default CategoryIcon;