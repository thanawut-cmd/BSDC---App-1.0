import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import FloatingMenu from './FloatingMenu';
import PrimaryButton from './PrimaryButton';
import { StarIcon, ClinicIcon } from './icons';

const Rating: React.FC = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('');
  const maxChars = 500;

  // Mock doctor data
  const doctor = {
    id: 1,
    name: 'พญ. นภัสสรณ์ ศรีสุรเดชา',
    clinic: 'BSDC Dental Clinic',
    imageUrl: 'https://randomuser.me/api/portraits/women/1.jpg',
    rating: 4.97,
    reviewCount: 7123,
    specialty: 'ทันตกรรมความงาม'
  };

  const handleSubmit = () => {
    if (rating > 0 || feedback.trim()) {
      console.log('Rating submitted:', {
        doctor: doctor.name,
        rating,
        feedback
      });
      // Navigate to success page or back to home
      navigate('/');
    }
  };

  const handleStarClick = (value: number) => {
    setRating(value);
  };

  const handleStarHover = (value: number) => {
    setHoveredRating(value);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  const getRatingText = (rating: number) => {
    if (rating === 0) return '';
    if (rating === 1) return 'แย่มาก';
    if (rating === 2) return 'แย่';
    if (rating === 3) return 'ปานกลาง';
    if (rating === 4) return 'ดี';
    if (rating === 5) return 'ดีมาก';
    return '';
  };

  return (
    <div className="min-h-screen bg-background-page flex flex-col">
      {/* Header */}
      <Header
        showBackButton={true}
        title="Rating"
        rightButtons={<></>}
      />

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-16 pb-24">
        {/* Doctor Info Card */}
        <div className="px-4 mt-6">
          <div className="bg-white rounded-lg p-3 shadow-card flex space-x-3">
            {/* Doctor Image */}
            <div className="flex-shrink-0">
              <img
                src={doctor.imageUrl}
                alt={doctor.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
            </div>

            {/* Doctor Details */}
            <div className="flex-1 min-w-0">
              <p className="font-bold text-text-heading text-heading-sm">{doctor.name}</p>
              <div className="flex items-center text-caption text-text-secondary mt-1">
                <ClinicIcon className="w-4 h-4 text-primary mr-1.5 flex-shrink-0" />
                <span className="truncate">{doctor.clinic}</span>
              </div>
              <div className="flex items-center text-caption text-text-secondary mt-1">
                <StarIcon className="w-4 h-4 text-yellow-400 mr-1.5" />
                <span className="font-semibold">{doctor.rating.toFixed(2)}</span>
                <span className="ml-1">({doctor.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center text-caption text-text-secondary mt-1">
                <svg className="w-4 h-4 text-purple-400 mr-1.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
                <span className="truncate">{doctor.specialty}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="px-4 mt-6">
          <div className="bg-white rounded-lg p-4 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-4">Rate Your Doctor</h3>

            {/* Stars */}
            <div className="flex items-center justify-center space-x-2 mb-3">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  onClick={() => handleStarClick(value)}
                  onMouseEnter={() => handleStarHover(value)}
                  onMouseLeave={handleStarLeave}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <svg
                    className={`w-10 h-10 transition-colors ${
                      value <= (hoveredRating || rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300 fill-current'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
            </div>

            {/* Rating Text */}
            {(rating > 0 || hoveredRating > 0) && (
              <p className={`text-center text-body font-medium mb-2 ${
                (hoveredRating || rating) <= 2 ? 'text-red-500' :
                (hoveredRating || rating) === 3 ? 'text-yellow-500' :
                'text-green-500'
              }`}>
                {getRatingText(hoveredRating || rating)}
              </p>
            )}
          </div>
        </div>

        {/* Feedback Box */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-4 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">ความคิดเห็นเพิ่มเติม</h3>

            <div className="relative">
              <textarea
                value={feedback}
                onChange={(e) => {
                  if (e.target.value.length <= maxChars) {
                    setFeedback(e.target.value);
                  }
                }}
                placeholder="How did you feel about our service?"
                className="w-full h-32 px-3 py-2 border border-gray-200 rounded-lg text-body placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none"
                maxLength={maxChars}
              />

              {/* Character Counter */}
              <div className="absolute bottom-2 right-2 text-caption text-text-secondary">
                {feedback.length}/{maxChars}
              </div>
            </div>

            {/* Optional: Add tags for quick feedback */}
            <div className="mt-3 flex flex-wrap gap-2">
              {['บริการดีมาก', 'หมอใจดี', 'สะอาด', 'รวดเร็ว', 'ราคาเหมาะสม'].map((tag, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (feedback.length > 0) {
                      setFeedback(feedback + ' ' + tag);
                    } else {
                      setFeedback(tag);
                    }
                  }}
                  className="px-3 py-1 bg-background-page text-text-body text-caption rounded-full hover:bg-primary/10 hover:text-primary transition-colors border border-gray-200"
                  disabled={feedback.length + tag.length + 1 > maxChars}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Rating Summary (optional) */}
        {rating > 0 && (
          <div className="px-4 mt-4">
            <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
              <p className="text-body text-primary font-medium">
                คะแนนของคุณ: {rating} ดาว
              </p>
              {feedback && (
                <p className="text-caption text-text-body mt-1">
                  "{feedback.substring(0, 100)}{feedback.length > 100 && '...'}"
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-background-page">
        <div className="px-4 py-3">
          <PrimaryButton
            onClick={handleSubmit}
            disabled={rating === 0 && !feedback.trim()}
            fullWidth={true}
          >
            Submit
          </PrimaryButton>
        </div>
      </div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default Rating;