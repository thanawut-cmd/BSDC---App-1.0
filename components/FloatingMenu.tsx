import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { allDoctors } from '../data';

interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}

const FloatingMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // สร้างรายการ menu items หลัก
  const mainMenuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'หน้าหลัก',
      path: '/',
      icon: '🏠'
    },
    {
      id: 'recommended',
      label: 'หมอฟันแนะนำ',
      path: '/recommended-doctors',
      icon: '⭐'
    },
    {
      id: 'consult',
      label: 'แบบฟอร์มปรึกษา',
      path: '/consult-form',
      icon: '📋'
    },
    {
      id: 'consult-chat',
      label: 'ปรึกษาทันตแพทย์',
      path: '/consult-chat',
      icon: '🦷'
    },
    {
      id: 'chat',
      label: 'แชทกับเจ้าหน้าที่',
      path: '/chat',
      icon: '💬'
    },
    {
      id: 'booking',
      label: 'จองนัดหมาย',
      path: '/booking',
      icon: '📅'
    },
    {
      id: 'rating',
      label: 'ให้คะแนน',
      path: '/rating',
      icon: '⭐'
    },
    {
      id: 'profile',
      label: 'โปรไฟล์',
      path: '/profile',
      icon: '👤'
    }
  ];

  // สร้างรายการหมอ
  const doctorMenuItems: MenuItem[] = allDoctors.map(doctor => ({
    id: `doctor-${doctor.id}`,
    label: doctor.name,
    path: `/doctor/${doctor.id}`,
    icon: '👨‍⚕️'
  }));

  const handleMenuClick = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {/* Menu Items */}
      {isOpen && (
        <div className="absolute bottom-16 left-0 bg-white rounded-lg shadow-lg border border-gray-200 w-80 max-h-96 overflow-y-auto">
          <div className="p-3 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700">เลือกหน้าที่ต้องการไป</h3>
          </div>

          <div className="py-2">
            {/* เมนูหลัก */}
            {mainMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.path)}
                className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center space-x-3 ${
                  location.pathname === item.path ? 'bg-teal-50 text-teal-700' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium truncate">{item.label}</span>
                {location.pathname === item.path && (
                  <span className="ml-auto text-teal-500 text-xs">●</span>
                )}
              </button>
            ))}

            {/* แยกส่วนหมอ */}
            {doctorMenuItems.length > 0 && (
              <>
                <div className="px-4 py-2 border-t border-gray-200 mt-2">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">ทันตแพทย์</h4>
                </div>
                {doctorMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleMenuClick(item.path)}
                    className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center space-x-3 ${
                      location.pathname === item.path ? 'bg-teal-50 text-teal-700' : 'text-gray-700'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm font-medium truncate">{item.label}</span>
                    {location.pathname === item.path && (
                      <span className="ml-auto text-teal-500 text-xs">●</span>
                    )}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={toggleMenu}
        className={`w-14 h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        <svg
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 -z-10"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default FloatingMenu;