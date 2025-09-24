import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import FloatingMenu from './FloatingMenu';

interface NotificationItem {
  id: number;
  type: 'appointment' | 'chat' | 'reminder' | 'promotion';
  title: string;
  message: string;
  time: string;
  read: boolean;
  action?: string;
  actionPath?: string;
}

const Notification: React.FC = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      type: 'appointment',
      title: 'การนัดหมายใกล้ถึง',
      message: 'คุณมีนัดกับ พญ.นภัสสรณ์ ในวันพรุ่งนี้ เวลา 10:00 น.',
      time: '2 ชั่วโมงที่แล้ว',
      read: false,
      action: 'ดูรายละเอียด',
      actionPath: '/booking'
    },
    {
      id: 2,
      type: 'chat',
      title: 'ข้อความใหม่จากทันตแพทย์',
      message: 'พญ.นภัสสรณ์ ได้ตอบคำถามของคุณเกี่ยวกับการดูแลฟันหลังอุด',
      time: '5 ชั่วโมงที่แล้ว',
      read: false,
      action: 'ดูข้อความ',
      actionPath: '/consult-chat'
    },
    {
      id: 3,
      type: 'reminder',
      title: 'เตือนตรวจฟันประจำปี',
      message: 'ถึงเวลาตรวจสุขภาพฟันประจำปีแล้ว อย่าลืมนัดหมายนะคะ',
      time: '1 วันที่แล้ว',
      read: true,
      action: 'จองนัด',
      actionPath: '/booking'
    },
    {
      id: 4,
      type: 'appointment',
      title: 'ยืนยันการนัดหมาย',
      message: 'การนัดหมายของคุณในวันที่ 25 ม.ค. เวลา 14:00 น. ได้รับการยืนยันแล้ว',
      time: '2 วันที่แล้ว',
      read: true
    },
    {
      id: 5,
      type: 'chat',
      title: 'การปรึกษาเสร็จสิ้น',
      message: 'ทันตแพทย์ได้สรุปคำแนะนำการรักษาให้คุณแล้ว',
      time: '3 วันที่แล้ว',
      read: true,
      action: 'ดูสรุป',
      actionPath: '/consult-chat'
    },
    {
      id: 6,
      type: 'promotion',
      title: 'โปรโมชั่นพิเศษ',
      message: 'รับส่วนลด 20% สำหรับการขูดหินปูนในเดือนนี้',
      time: '1 สัปดาห์ที่แล้ว',
      read: true
    }
  ]);

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const handleAction = (path?: string, id?: number) => {
    if (id) markAsRead(id);
    if (path) {
      // If navigating to booking, pass default doctor data
      if (path === '/booking') {
        navigate(path, { state: { doctorId: 1 } }); // Default to first doctor
      } else {
        navigate(path);
      }
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'appointment':
        return (
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        );
      case 'chat':
        return (
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
        );
      case 'reminder':
        return (
          <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        );
      case 'promotion':
        return (
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
          </div>
        );
      default:
        return null;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background-page flex flex-col">
      {/* Header */}
      <Header
        showBackButton={true}
        title="การแจ้งเตือน"
        rightButtons={
          unreadCount > 0 ? (
            <button
              onClick={markAllAsRead}
              className="text-primary text-body hover:text-primary/80"
            >
              อ่านทั้งหมด
            </button>
          ) : <></>
        }
      />

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto pt-20 pb-4">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-4">
            <svg className="w-20 h-20 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <p className="text-heading-sm text-text-secondary">ไม่มีการแจ้งเตือน</p>
          </div>
        ) : (
          <div className="px-4 space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`bg-white rounded-lg p-4 shadow-card ${
                  !notif.read ? 'border-l-4 border-primary' : ''
                }`}
                onClick={() => markAsRead(notif.id)}
              >
                <div className="flex space-x-3">
                  {getIcon(notif.type)}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`text-body font-semibold ${
                        !notif.read ? 'text-text-heading' : 'text-text-secondary'
                      }`}>
                        {notif.title}
                      </h3>
                      {!notif.read && (
                        <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></span>
                      )}
                    </div>

                    <p className="text-caption text-text-secondary mb-2">
                      {notif.message}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-caption text-text-secondary">
                        {notif.time}
                      </span>

                      {notif.action && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAction(notif.actionPath, notif.id);
                          }}
                          className="text-caption text-primary hover:text-primary/80 font-medium"
                        >
                          {notif.action}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default Notification;