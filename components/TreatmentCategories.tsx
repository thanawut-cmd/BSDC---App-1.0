import React from 'react';
import SectionHeader from './SectionHeader';
import CategoryIcon from './CategoryIcon';
import { GridIcon } from './icons';
import { categories } from '../data';

const TreatmentCategories: React.FC = () => {
  return (
    <div>
      <div className="px-4 lg:px-8">
        <SectionHeader
          icon={<GridIcon className="w-8 h-8 text-white bg-category-icon rounded-full p-1.5" />}
          title="Treatment categories"
        />
      </div>
      <div className="mt-4">
        <div className="flex justify-around items-start">
          {categories.map(category => (
            <CategoryIcon key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TreatmentCategories;