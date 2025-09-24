import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import DoctorCard from './DoctorCard';
import FloatingMenu from './FloatingMenu';
import { allDoctors } from '../data';

const AllRecommendedDoctors: React.FC = () => {
  const navigate = useNavigate();
  const recommendedDoctors = allDoctors.filter(doctor => doctor.isRecommended);

  const rightButtons = (
    <div className="flex items-center space-x-3">
      <button className="p-2 hover:bg-gray-100 rounded-full">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header
        showBackButton={true}
        title="Recommended Doctors"
        rightButtons={rightButtons}
      />

      {/* Doctors List */}
      <div className="px-4 mt-4 pb-24">
        <div className="space-y-4">
          {recommendedDoctors.map(doctor => (
            <div
              key={doctor.id}
              onClick={() => navigate(`/doctor/${doctor.id}`)}
              className="cursor-pointer"
            >
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default AllRecommendedDoctors;