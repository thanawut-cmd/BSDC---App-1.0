import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Doctor } from '../types';
import { allDoctors } from '../data';
import { StarIcon, ClinicIcon } from './icons';
import Header from './Header';
import FloatingMenu from './FloatingMenu';
import DoctorInformation from './DoctorInformation';
import RatingsAndReviews from './RatingsAndReviews';
import PrimaryButton from './PrimaryButton';
import OutlineButton from './OutlineButton';

const DoctorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);

  const doctor = allDoctors.find(d => d.id === Number(id));

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background-page flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-heading-md font-semibold text-text-heading">ไม่พบข้อมูลหมอฟัน</h2>
          <button
            onClick={() => navigate('/')}
            className="mt-4 text-primary hover:text-primary/80"
          >
            กลับสู่หน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  const rightButtons = (
    <div className="flex items-center space-x-3">
      <motion.button
        className="p-2 hover:bg-background-page rounded-full relative"
        onClick={() => setIsLiked(!isLiked)}
        whileTap={{ scale: 0.8 }}
      >
        <motion.svg
          className="w-6 h-6"
          fill={isLiked ? "#EC4899" : "none"}
          stroke={isLiked ? "#EC4899" : "currentColor"}
          viewBox="0 0 24 24"
          animate={isLiked ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </motion.svg>
        {isLiked && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 2], opacity: [1, 0.5, 0] }}
            transition={{ duration: 0.5 }}
          >
            <svg className="w-full h-full" fill="#EC4899" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </motion.div>
        )}
      </motion.button>
      <button className="p-2 hover:bg-background-page rounded-full">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
        </svg>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background-page pt-16">
      {/* Header */}
      <Header
        showBackButton={true}
        title="Doctor detail"
        rightButtons={rightButtons}
      />

      {/* Doctor Info */}
      <div className="px-4 mt-6">
        <div className="bg-white rounded-lg p-3 shadow-card flex space-x-3">
          {/* Doctor Image */}
          <div className="flex-shrink-0">
            <img
              src={doctor.imageUrl}
              alt={doctor.name}
              className="w-36 h-40 rounded-lg object-cover"
            />
          </div>

          {/* Doctor Details */}
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            {/* Top Group: Name */}
            <div>
              <div className="font-bold text-text-heading text-heading-sm leading-tight">
                {(() => {
                  const nameParts = doctor.name.split(' ');
                  if (nameParts.length >= 3) {
                    // คำนำหน้า + ชื่อ ในบรรทัดแรก, นามสกุลในบรรทัดที่สอง
                    return (
                      <>
                        <div>{nameParts[0]} {nameParts[1]}</div>
                        <div>{nameParts.slice(2).join(' ')}</div>
                      </>
                    );
                  } else {
                    // กรณีมี 2 คำ หรือ 1 คำ
                    return nameParts.map((namePart, index) => (
                      <div key={index}>{namePart}</div>
                    ));
                  }
                })()}
              </div>
            </div>

            {/* Middle Group: Clinic, Rating and Specialty */}
            <div className="space-y-1">
              <div className="flex items-center text-body text-text-secondary">
                <ClinicIcon className="w-5 h-5 text-primary mr-2 flex-shrink-0" />
                <span className="truncate">{doctor.clinic}</span>
              </div>
              <div className="flex items-center text-body text-text-secondary">
                <StarIcon className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="font-semibold">{doctor.rating.toFixed(2)}</span>
                <span className="ml-1">({doctor.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center text-body text-text-secondary">
                <svg className="w-5 h-5 text-purple-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
                <span className="truncate">{doctor.specialty}</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Doctor's Area of Expertise */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-lg p-3 shadow-card">
          <h3 className="text-heading-sm font-semibold text-text-heading mb-3">Doctor's area of expertise</h3>

          {doctor.areaOfExpertise && (
            <p className="text-body text-text-body mb-3 leading-relaxed">{doctor.areaOfExpertise}</p>
          )}

          <div className="flex flex-wrap gap-2">
            {doctor.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-tag-background text-primary text-caption font-medium rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Doctor's Information Section */}
      <DoctorInformation doctor={doctor} />

      {/* Ratings and Reviews Section */}
      <RatingsAndReviews doctor={doctor} />

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-background-page">
        <div className="px-4 py-3 flex flex-col sm:flex-row gap-3">
          <PrimaryButton
            onClick={() => navigate('/consult-form', {
              state: {
                doctorId: doctor.id,
                doctorName: doctor.name
              }
            })}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            }
          >
            แชทประเมินการรักษา
          </PrimaryButton>

          <OutlineButton
            onClick={() => navigate('/booking', { state: { doctor } })}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
          >
            Schedule appointment
          </OutlineButton>
        </div>
      </div>

      {/* Bottom padding to account for fixed buttons */}
      <div className="pb-40"></div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default DoctorDetail;