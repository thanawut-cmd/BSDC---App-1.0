import React from 'react';
import DoctorCard from './DoctorCard';
import { allDoctors } from '../data';

const AllDoctors: React.FC = () => {
  return (
    <div className="px-4 lg:px-8">
      <h2 className="text-xl font-bold text-text-heading px-0 mb-3">All doctors</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {allDoctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default AllDoctors;