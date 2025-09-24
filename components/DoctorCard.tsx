import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Doctor } from '../types';
import { StarIcon, AwardIcon, ClinicIcon } from './icons';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/doctor/${doctor.id}`);
  };

  return (
    <div className="relative">
      {/* Recommended Badge for recommended doctors in Recommended section */}
      {doctor.isRecommended && (
        <div className="absolute top-2 -left-2 bg-primary text-white text-[10px] px-2 py-0.5 rounded-full font-semibold z-20 shadow-md">
          แนะนำ
        </div>
      )}
      <div
        className="w-full h-full bg-white rounded-lg p-3 shadow-card flex space-x-3 cursor-pointer hover:shadow-lg transition-shadow"
        onClick={handleCardClick}
      >
      <div className="flex-shrink-0">
        <img
          src={doctor.imageUrl}
          alt={doctor.name}
          className="w-24 h-full rounded-md object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        {/* Top Group: Name and Clinic */}
        <div>
          <p className="font-bold text-text-heading truncate text-body">{doctor.name}</p>
          <div className="flex items-center text-sm text-text-secondary mt-0.5">
            <ClinicIcon className="w-4 h-4 text-primary mr-1.5 flex-shrink-0" />
            <span className="truncate">{doctor.clinic}</span>
          </div>
        </div>

        {/* Middle Group: Rating and Specialty */}
        <div className="space-y-0.5">
          <div className="flex items-center text-sm text-text-secondary">
            <StarIcon className="w-4 h-4 text-yellow-400 mr-1.5" />
            <span className="font-semibold">{doctor.rating.toFixed(2)}</span>
            <span className="ml-1">({doctor.reviewCount.toLocaleString()})</span>
          </div>
          <div className="flex items-center text-sm text-text-secondary">
            <AwardIcon className="w-4 h-4 text-purple-400 mr-1.5 flex-shrink-0" />
            <span className="truncate">{doctor.specialty}</span>
          </div>
        </div>

        {/* Bottom Group: Tags */}
        <div className="relative">
          <div className="flex items-center gap-2 overflow-x-hidden flex-nowrap">
            {doctor.tags.map((tag, index) => (
              <span key={index} className="flex-shrink-0 bg-tag-background text-primary/70 text-sm font-semibold px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-r from-transparent to-white pointer-events-none" />
        </div>
      </div>
    </div>
    </div>
  );
};

export default DoctorCard;