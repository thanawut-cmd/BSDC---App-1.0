import React from 'react';
import type { TreatmentCategory } from '../types';

interface CategoryIconProps {
  category: TreatmentCategory;
}

const CategoryIcon: React.FC<CategoryIconProps> = ({ category }) => {
  const { Icon, name } = category;
  return (
    <div className="flex flex-col items-center text-center flex-1">
      <div className="w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] md:w-[104px] md:h-[104px] rounded-full bg-white shadow-sm border border-gray-200 flex items-center justify-center mb-2 transition-transform hover:scale-105">
        <Icon className="w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] md:w-[72px] md:h-[72px]" />
      </div>
      <p className="text-[11px] sm:text-xs md:text-sm text-text-secondary leading-tight px-1">{name}</p>
    </div>
  );
};

export default CategoryIcon;