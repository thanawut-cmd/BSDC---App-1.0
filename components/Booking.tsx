import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { allDoctors } from '../data';
import type { Doctor } from '../types';
import Header from './Header';
import FloatingMenu from './FloatingMenu';
import PrimaryButton from './PrimaryButton';
import { StarIcon, ClinicIcon } from './icons';

interface TimeSlot {
  time: string;
  available: boolean;
  hidden: boolean;
}

const Booking: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  // Check if coming from ConsultChat
  const fromConsultChat = location.state?.fromConsultChat;

  // Get doctor from navigation state or URL params or default to first doctor
  const getDoctorData = (): Doctor => {
    // Check if doctor data passed via navigation state
    if (location.state?.doctor) {
      return location.state.doctor;
    }

    // Check if doctorId passed via navigation state
    if (location.state?.doctorId) {
      const foundDoctor = allDoctors.find(d => d.id === location.state.doctorId);
      if (foundDoctor) return foundDoctor;
    }

    // Default to first doctor if no specific selection
    return allDoctors[0];
  };

  const doctor = getDoctorData();

  // Generate dates for the current month starting from today
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    const currentMonthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), today.getDate());

    // If we're viewing a future month, start from day 1
    if (currentMonth.getMonth() > today.getMonth() || currentMonth.getFullYear() > today.getFullYear()) {
      currentMonthStart.setDate(1);
    }

    for (let i = 0; i < 7; i++) {
      const date = new Date(currentMonthStart);
      date.setDate(currentMonthStart.getDate() + i);
      // Only show dates within the current month
      if (date.getMonth() === currentMonth.getMonth()) {
        dates.push(date);
      }
    }
    return dates;
  };

  const dates = generateDates();

  const goToPreviousMonth = () => {
    const today = new Date();
    const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    // Don't allow going to months before current month
    if (prevMonth >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentMonth(prevMonth);
    }
  };

  const goToNextMonth = () => {
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    setCurrentMonth(nextMonth);
  };

  const getMonthYearText = () => {
    const months = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
                   'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
    return `${months[currentMonth.getMonth()]} ${currentMonth.getFullYear() + 543}`;
  };

  // Generate dynamic time slots based on selected date
  const generateTimeSlots = (date: Date): TimeSlot[] => {
    const baseSlots = [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
      '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
      '19:00', '19:30'
    ];

    // Use date as seed for consistent randomization per date
    const dateString = date.toDateString();
    let seed = 0;
    for (let i = 0; i < dateString.length; i++) {
      seed += dateString.charCodeAt(i);
    }

    // Create random number generator with seed
    const random = (index: number, offset: number = 0) => {
      const x = Math.sin(seed + index + offset) * 10000;
      return x - Math.floor(x);
    };

    return baseSlots.map((time, index) => {
      const showSlot = random(index, 100) > 0.2; // 80% chance to show (doctor registered time)
      const isAvailable = showSlot ? random(index, 200) > 0.4 : false; // 60% availability if shown

      return {
        time,
        available: isAvailable,
        hidden: !showSlot
      };
    });
  };

  const timeSlots = generateTimeSlots(selectedDate);

  const formatDate = (date: Date) => {
    const days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

    const isToday = date.toDateString() === new Date().toDateString();
    if (isToday) return 'วันนี้';

    return days[date.getDay()];
  };

  // Reset selected time when date changes
  React.useEffect(() => {
    setSelectedTime('');
  }, [selectedDate]);

  const handleProceed = () => {
    if (selectedTime) {
      console.log('Booking:', {
        doctor: doctor.name,
        date: selectedDate,
        time: selectedTime
      });
      // Navigate to confirmation or payment page
    }
  };

  return (
    <div className="min-h-screen bg-background-page flex flex-col">
      {/* Header */}
      <Header
        showBackButton={true}
        title="Appointment"
        rightButtons={<></>}
      />

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-16 pb-24">
        {/* Doctor Info Card - Same as DoctorDetail */}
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

        {/* Date Selector */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={goToPreviousMonth}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                disabled={currentMonth.getMonth() === new Date().getMonth() && currentMonth.getFullYear() === new Date().getFullYear()}
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <h4 className="text-heading-sm font-semibold text-text-heading">
                {getMonthYearText()}
              </h4>

              <button
                onClick={goToNextMonth}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Date Buttons */}
            <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
              {dates.map((date, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`flex flex-col items-center justify-center min-w-[70px] h-[80px] rounded-lg border-2 transition-all ${
                    selectedDate.toDateString() === date.toDateString()
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 hover:border-gray-300 text-text-secondary'
                  }`}
                >
                  <span className="text-caption font-medium">
                    {formatDate(date)}
                  </span>
                  <span className="text-heading-sm font-bold mt-1">
                    {date.getDate()}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Time Slot Selector */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">เลือกเวลา</h3>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots
                .filter(slot => !slot.hidden)
                .map((slot, index) => (
                  <button
                    key={index}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`py-2 px-3 rounded-lg text-body font-medium transition-all ${
                      !slot.available
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : selectedTime === slot.time
                        ? 'bg-primary text-white'
                        : 'bg-background-page text-text-secondary hover:bg-primary/10 hover:text-primary border border-gray-200'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Selected Summary */}
        {selectedTime && (
          <div className="px-4 mt-4">
            <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
              <p className="text-body text-primary font-medium">
                การนัดหมายของคุณ:
              </p>
              <p className="text-caption text-text-body mt-1">
                {selectedDate.toLocaleDateString('th-TH', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <p className="text-caption text-text-body">
                เวลา {selectedTime} น.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Proceed Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-background-page">
        <div className="px-4 py-3">
          <PrimaryButton
            onClick={handleProceed}
            disabled={!selectedTime}
            fullWidth={true}
          >
            Proceed
          </PrimaryButton>
        </div>
      </div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default Booking;