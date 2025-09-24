import React, { useRef, useState, MouseEvent } from 'react';
import SectionHeader from './SectionHeader';
import DoctorCard from './DoctorCard';
import { HeartIcon } from './icons';
import { allDoctors } from '../data';

const RecommendedDoctors: React.FC = () => {
  const recommendedDoctors = allDoctors.filter(doctor => doctor.isRecommended);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = 'grabbing';
    scrollContainerRef.current.style.userSelect = 'none';
  };

  const onMouseLeaveOrUp = () => {
    if (!scrollContainerRef.current || !isDragging) return;
    setIsDragging(false);
    scrollContainerRef.current.style.cursor = 'grab';
    scrollContainerRef.current.style.userSelect = 'auto';
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = x - startX; // Make scroll 1:1 with drag
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };


  return (
    <div className="px-4 lg:px-8">
      <SectionHeader
        icon={<HeartIcon className="w-8 h-8 text-white bg-accent rounded-full p-2" />}
        title="Recommended doctors"
        seeAllLink="/recommended-doctors"
      />
      <div>
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-4 overflow-x-auto pb-4 -mb-4 -mx-4 px-4 lg:-mx-8 lg:px-8 scrollbar-hide cursor-grab"
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeaveOrUp}
          onMouseUp={onMouseLeaveOrUp}
          onMouseMove={onMouseMove}
        >
          {recommendedDoctors.map(doctor => (
            <div key={doctor.id} className="w-80 lg:w-96 flex-shrink-0">
              <DoctorCard doctor={doctor} />
            </div>
          ))}
          <div className="flex-shrink-0 w-2 lg:w-4"></div>
        </div>
      </div>
    </div>
  );
};

export default RecommendedDoctors;