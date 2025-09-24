import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Doctor } from '../types';
import { StarIcon } from './icons';

interface RatingsAndReviewsProps {
  doctor: Doctor;
}

const RatingsAndReviews: React.FC<RatingsAndReviewsProps> = ({ doctor }) => {
  const navigate = useNavigate();
  const reviews = doctor.reviews || [];
  const consultedCount = doctor.consultedCount || 0;

  const handleSeeAllReviews = () => {
    navigate(`/doctor/${doctor.id}/reviews`);
  };

  return (
    <div className="px-4 mt-4">
      <div className="bg-white rounded-lg p-3 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-heading-sm font-bold text-text-heading">Ratings and reviews</h2>
          <button
            onClick={handleSeeAllReviews}
            className="text-primary text-body font-medium hover:text-primary/80 transition-colors"
          >
            See all
          </button>
        </div>

        {/* Rating Summary */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {/* Rating Score */}
          <div className="bg-yellow-50 rounded-lg p-3 flex items-center space-x-3">
            <div className="flex-shrink-0">
              <StarIcon className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="flex-1">
              <div className="text-heading-lg font-bold text-text-heading">{doctor.rating.toFixed(2)}</div>
              <div className="text-caption text-text-secondary">{doctor.reviewCount.toLocaleString()} Reviews</div>
            </div>
          </div>

          {/* Consulted Count */}
          <div className="bg-teal-50 rounded-lg p-3 flex items-center space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-8 h-8 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-heading-lg font-bold text-text-heading">{consultedCount.toLocaleString()}</div>
              <div className="text-caption text-text-secondary">Consulted</div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          <h3 className="text-heading-sm font-semibold text-text-heading">
            Review ({reviews.length})
          </h3>

          {reviews.length > 0 ? (
            <div className="space-y-3">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-background-page pb-3 last:border-b-0">
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <StarIcon className="w-5 h-5 text-yellow-400" />
                        <span className="ml-1 text-body font-medium text-text-heading">{review.rating}</span>
                        <span className="mx-2 text-text-secondary">•</span>
                        <span className="text-body font-medium text-text-heading">{review.reviewerName}</span>
                      </div>
                    </div>
                    <span className="text-caption text-text-secondary">{review.date}</span>
                  </div>

                  {review.comment && (
                    <div className="bg-background-page rounded-lg p-2 mt-1">
                      <p className="text-body text-text-secondary">{review.comment}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-text-secondary">ยังไม่มีรีวิว</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RatingsAndReviews;