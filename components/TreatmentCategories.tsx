import React from 'react';
import SectionHeader from './SectionHeader';
import CategoryIcon from './CategoryIcon';
import { GridIcon } from './icons';
import { categories } from '../data';

const TreatmentCategories: React.FC = () => {
  return (
    <div>
      <SectionHeader 
        icon={<GridIcon className="w-8 h-8 text-white bg-category-icon rounded-full p-1.5" />} 
        title="Treatment categories" 
      />
      <div className="px-4 lg:px-8 mt-4">
        <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {categories.map(category => (
            <CategoryIcon key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TreatmentCategories;