import React, { useState } from 'react';
import type { Doctor } from '../types';

interface DoctorInformationProps {
  doctor: Doctor;
}

const DoctorInformation: React.FC<DoctorInformationProps> = ({ doctor }) => {
  const [showAllQualifications, setShowAllQualifications] = useState(false);

  const handleSeeMore = () => {
    setShowAllQualifications(!showAllQualifications);
  };

  const displayedQualifications = doctor.qualifications || [];
  const shouldShowSeeMore = displayedQualifications.length > 3;
  const qualificationsToShow = showAllQualifications
    ? displayedQualifications
    : displayedQualifications.slice(0, 3);

  return (
    <div className="px-4 mt-4">
      <div className="bg-white rounded-lg p-3 shadow-card">
        <h2 className="text-heading-sm font-bold text-text-heading mb-4">Doctor's information</h2>

        {/* Academic qualifications */}
        <div className="mb-6">
          <div className="bg-background-page rounded-lg p-4">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">Academic qualification(s)</h3>
            <div className="space-y-3">
              {qualificationsToShow.map((qualification, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-body text-text-secondary leading-relaxed">{qualification}</p>
                </div>
              ))}

              {shouldShowSeeMore && (
                <button
                  onClick={handleSeeMore}
                  className="text-primary text-body font-medium hover:text-primary/80 transition-colors mt-3 ml-5"
                >
                  {showAllQualifications ? 'See less' : 'See more'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Doctor's schedule */}
        {doctor.schedule && (
          <div>
            <div className="bg-background-page rounded-lg p-4">
              <h3 className="text-heading-sm font-semibold text-text-heading mb-3">Doctor's schedule</h3>
              <div className="space-y-2">
                {doctor.schedule.split('\n').map((day, index) => {
                  const [dayName, time] = day.split(': ');
                  return (
                    <div key={index} className="grid grid-cols-[100px_1fr] gap-4 text-body">
                      <span className="text-text-heading font-medium">{dayName}:</span>
                      <span className="text-text-secondary">{time || 'ปิด'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorInformation;