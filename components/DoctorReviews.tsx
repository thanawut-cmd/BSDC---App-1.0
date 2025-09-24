import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import type { Doctor, Review } from '../types';
import { allDoctors } from '../data';
import { StarIcon, ClinicIcon } from './icons';
import Header from './Header';
import FloatingMenu from './FloatingMenu';

const DoctorReviews: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const doctor = allDoctors.find(d => d.id === Number(id));

  // จำลองการ load reviews แบบ infinite scroll
  const loadMoreReviews = useCallback(() => {
    if (loading || !hasMore || !doctor) return;

    setLoading(true);

    // จำลอง API call
    setTimeout(() => {
      const baseReviews = doctor.reviews || [];
      const itemsPerPage = 5;
      const startIndex = (page - 1) * itemsPerPage;

      // สร้าง reviews เพิ่มเติมโดยการ duplicate และปรับ id
      const duplicatedReviews = [];
      for (let i = 0; i < itemsPerPage; i++) {
        const baseIndex = i % baseReviews.length;
        if (baseReviews[baseIndex]) {
          duplicatedReviews.push({
            ...baseReviews[baseIndex],
            id: startIndex + i + 1,
            date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('th-TH', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })
          });
        }
      }

      setReviews(prev => [...prev, ...duplicatedReviews]);
      setPage(prev => prev + 1);

      // จำลองการหมด reviews เมื่อ load ครบ 50 รายการ
      if (startIndex + itemsPerPage >= 50) {
        setHasMore(false);
      }

      setLoading(false);
    }, 1000);
  }, [loading, hasMore, page, doctor]);

  // Initial load
  useEffect(() => {
    if (doctor) {
      loadMoreReviews();
    }
  }, [doctor]);

  // Infinite scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      if (scrollTop + clientHeight >= scrollHeight - 5) {
        loadMoreReviews();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreReviews]);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background-page flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-heading-md font-semibold text-text-heading">ไม่พบข้อมูลหมอฟัน</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-page">
      {/* Header */}
      <Header
        showBackButton={true}
        title="Reviews"
        rightButtons={<></>}
      />

      <div className="pt-16 pb-4">
        {/* Doctor Info - Same as DoctorDetail */}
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
              {/* Top Group: Name and Clinic */}
              <div>
                <p className="font-bold text-text-heading truncate text-heading-md">{doctor.name}</p>
                <div className="flex items-center text-body text-text-secondary mt-1">
                  <ClinicIcon className="w-5 h-5 text-primary mr-2 flex-shrink-0" />
                  <span className="truncate">{doctor.clinic}</span>
                </div>
              </div>

              {/* Middle Group: Rating and Specialty */}
              <div className="space-y-1">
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

        {/* Reviews List */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-4">
              ทุกรีวิว ({doctor.reviewCount.toLocaleString()})
            </h3>

            <div className="space-y-4">
              {reviews.map((review, index) => (
                <div key={`${review.id}-${index}`} className="border-b border-background-page pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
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
                    <div className="bg-background-page rounded-lg p-3">
                      <p className="text-body text-text-secondary leading-relaxed">{review.comment}</p>
                    </div>
                  )}
                </div>
              ))}

              {/* Loading indicator */}
              {loading && (
                <div className="flex justify-center py-4">
                  <div className="flex items-center space-x-2 text-primary">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-body">กำลังโหลดรีวิวเพิ่มเติม...</span>
                  </div>
                </div>
              )}

              {/* End of reviews */}
              {!hasMore && reviews.length > 0 && (
                <div className="text-center py-4">
                  <p className="text-caption text-text-secondary">แสดงรีวิวทั้งหมดแล้ว</p>
                </div>
              )}

              {/* No reviews */}
              {reviews.length === 0 && !loading && (
                <div className="text-center py-8">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <p className="text-text-secondary">ยังไม่มีรีวิว</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default DoctorReviews;