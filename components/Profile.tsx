import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { UserCircleIcon, StarIcon } from './icons';
import FloatingMenu from './FloatingMenu';
import { allDoctors } from '../data';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const x = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnd = () => {
    setIsDragging(false);
    if (x.get() > 100) {
      navigate(-1);
    } else {
      // Snap back to original position
      x.set(0);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-background-page shadow-xl"
      drag="x"
      dragConstraints={{ left: 0, right: 300 }}
      dragElastic={0.2}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      style={{ x }}
      animate={{ x: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
    >
      {/* Header Background */}
      <div className="relative">
        <div className="h-32 bg-gradient-to-br from-primary to-primary/90 relative">
          {/* Fixed Header with back button - positioned at same height as Global Header */}
          <div className="fixed top-0 left-0 right-0 z-50 px-4">
            <div className="flex items-center justify-between text-white h-16">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-white/10 rounded-full"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Profile Picture */}
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
          <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
            <UserCircleIcon className="w-20 h-20 text-primary" />
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="pt-16 pb-4 px-4">
        <h1 className="text-heading-sm font-bold text-center text-text-heading mb-4">REIJIE</h1>


        {/* Edit Profile Button */}
        <button className="w-full bg-primary text-white py-2.5 rounded-full font-semibold text-body hover:bg-primary/90 transition-colors">
          Edit profile
        </button>
      </div>

      {/* Favourite Doctors */}
      <div className="px-4 pb-20">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-heading-sm font-bold text-text-heading">Favourite Doctors</h2>
          <button
            onClick={() => navigate('/all-doctors')}
            className="text-primary text-body hover:underline"
          >
            See all
          </button>
        </div>

        {/* Doctor Cards */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {/* Doctor 1 - พญ. จันทกร */}
          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={() => navigate('/doctor/1')}
          >
            <div className="w-36 h-36 bg-gray-100 rounded-lg mb-2 relative overflow-hidden shadow-sm">
              <img
                src={allDoctors[0].imageUrl}
                alt={allDoctors[0].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1">
                <StarIcon className="w-3 h-3 text-yellow-400" />
                <span className="text-xs font-semibold">{allDoctors[0].rating.toFixed(1)}</span>
              </div>
              <div className="absolute top-2 left-2">
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/90 backdrop-blur rounded-full p-1"
                >
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </motion.div>
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 truncate">{allDoctors[0].name}</p>
            <p className="text-sm text-gray-600 truncate">{allDoctors[0].clinic}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-xs px-1.5 py-0.5 bg-tag-background text-primary rounded">
                {allDoctors[0].specialty}
              </span>
            </div>
          </div>

          {/* Doctor 2 - พญ. ธีรารัตน์ */}
          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={() => navigate('/doctor/3')}
          >
            <div className="w-36 h-36 bg-gray-100 rounded-lg mb-2 relative overflow-hidden shadow-sm">
              <img
                src={allDoctors[2].imageUrl}
                alt={allDoctors[2].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1">
                <StarIcon className="w-3 h-3 text-yellow-400" />
                <span className="text-xs font-semibold">{allDoctors[2].rating.toFixed(1)}</span>
              </div>
              <div className="absolute top-2 left-2">
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/90 backdrop-blur rounded-full p-1"
                >
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </motion.div>
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 truncate">{allDoctors[2].name}</p>
            <p className="text-sm text-gray-600 truncate">{allDoctors[2].clinic}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-xs px-1.5 py-0.5 bg-tag-background text-primary rounded">
                {allDoctors[2].specialty}
              </span>
            </div>
          </div>

          {/* Doctor 3 - นพ. วรุตม์ */}
          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={() => navigate('/doctor/5')}
          >
            <div className="w-36 h-36 bg-gray-100 rounded-lg mb-2 relative overflow-hidden shadow-sm">
              <img
                src={allDoctors[4].imageUrl}
                alt={allDoctors[4].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1">
                <StarIcon className="w-3 h-3 text-yellow-400" />
                <span className="text-xs font-semibold">{allDoctors[4].rating.toFixed(1)}</span>
              </div>
              <div className="absolute top-2 left-2">
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/90 backdrop-blur rounded-full p-1"
                >
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </motion.div>
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 truncate">{allDoctors[4].name}</p>
            <p className="text-sm text-gray-600 truncate">{allDoctors[4].clinic}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-xs px-1.5 py-0.5 bg-tag-background text-primary rounded">
                {allDoctors[4].specialty}
              </span>
            </div>
          </div>
        </div>
      </div>


      {/* Floating Menu */}
      <FloatingMenu />
    </motion.div>
  );
};

export default Profile;