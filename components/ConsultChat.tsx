import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import FloatingMenu from './FloatingMenu';
import { UserCircleIcon } from './icons';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'agent' | 'system';
  timestamp: Date;
  isCard?: boolean;
  cardContent?: React.ReactNode;
  isQuotation?: boolean;
}

interface ConsultFormData {
  symptoms?: string;
  treatmentTopics?: string[];
  concerns?: string[];
  medicalHistory?: string;
  images?: string[];
  doctorId?: number;
  doctorName?: string;
}

const ConsultChat: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state as ConsultFormData;

  // Get doctor ID from form data or default to 1
  const doctorId = formData?.doctorId || 1;
  const doctorName = formData?.doctorName || 'พญ. จันทกร นิติเนาวรัตน์';

  // Storage keys specific to each doctor
  const messageCountKey = `consultChatMessageCount_doctor${doctorId}`;
  const quotationSentKey = `consultChatQuotationSent_doctor${doctorId}`;
  const messagesKey = `consultChatMessages_doctor${doctorId}`;

  // Use session storage to persist chat state per doctor
  const [messageCount, setMessageCount] = useState(() => {
    const saved = sessionStorage.getItem(messageCountKey);
    return saved ? parseInt(saved) : 0;
  });

  const [quotationSent, setQuotationSent] = useState(() => {
    const saved = sessionStorage.getItem(quotationSentKey);
    return saved === 'true';
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = sessionStorage.getItem(messagesKey);
    if (saved) {
      const parsedMessages = JSON.parse(saved);
      // Restore message objects with proper date conversion
      return parsedMessages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }));
    }
    return [
    {
      id: 1,
      text: '',
      sender: 'system',
      timestamp: new Date(),
      isCard: true,
      cardContent: (
        <div className="bg-white rounded-lg p-2.5 shadow-card w-full">
          <div className="flex items-center space-x-2.5 mb-2">
            <UserCircleIcon className="w-7 h-7 text-primary flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-body text-text-heading">ธนาวุฒิ เปรมัษเฐียร</p>
              <p className="text-xs text-text-secondary">Male, 28 years</p>
            </div>
          </div>

          <div className="border-t pt-1.5 space-y-1.5">
            {/* อาการที่ปรึกษา */}
            {formData?.symptoms && formData.symptoms.trim() !== '' && (
              <div className="bg-background-page rounded-md p-1.5">
                <p className="text-xs text-text-secondary mb-0.5">อาการที่ปรึกษา</p>
                <p className="text-caption text-text-heading">{formData.symptoms}</p>
              </div>
            )}

            {/* หัวข้อการรักษา และ ปัญหาที่กังวล ในบรรทัดเดียวกัน */}
            {(formData?.treatmentTopics?.length > 0 || formData?.concerns?.length > 0) && (
              <div className="grid grid-cols-2 gap-1.5">
                {/* หัวข้อการรักษา */}
                {formData?.treatmentTopics && formData.treatmentTopics.length > 0 && (
                  <div className="bg-background-page rounded-md p-1.5">
                    <p className="text-xs text-text-secondary mb-0.5">หัวข้อการรักษา</p>
                    <div className="flex flex-wrap gap-1">
                      {formData.treatmentTopics.map((topic, index) => (
                        <span key={index} className="px-1.5 py-0.5 bg-primary/10 text-primary text-xs rounded">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* ปัญหาที่กังวล */}
                {formData?.concerns && formData.concerns.length > 0 && (
                  <div className="bg-background-page rounded-md p-1.5">
                    <p className="text-xs text-text-secondary mb-0.5">ปัญหาที่กังวล</p>
                    <div className="flex flex-wrap gap-1">
                      {formData.concerns.map((concern, index) => (
                        <span key={index} className="px-1.5 py-0.5 bg-orange-100 text-orange-700 text-xs rounded">
                          {concern}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* โรคประจำตัว / การแพ้ยา */}
            {formData?.medicalHistory && formData.medicalHistory.trim() !== '' && (
              <div className="bg-background-page rounded-md p-1.5">
                <p className="text-xs text-text-secondary mb-0.5">โรคประจำตัว / การแพ้ยา</p>
                <p className="text-caption text-text-heading">{formData.medicalHistory}</p>
              </div>
            )}

            {/* รูปภาพที่แนบมา */}
            {formData?.images && formData.images.length > 0 && (
              <div className="bg-background-page rounded-md p-1.5">
                <p className="text-xs text-text-secondary mb-1">รูปภาพที่แนบมา</p>
                <div className="flex gap-1.5">
                  {formData.images.map((img, index) => (
                    <div key={index} className="w-12 h-12 rounded overflow-hidden border border-gray-200">
                      <img src={img} alt={`อาการ ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ถ้าไม่มีข้อมูลเลย แสดงข้อความ default */}
            {(!formData || (!formData.symptoms && !formData.treatmentTopics?.length && !formData.concerns?.length && !formData.medicalHistory && !formData.images?.length)) && (
              <div className="bg-background-page rounded-md p-1.5">
                <p className="text-caption text-text-heading text-center">กำลังเริ่มการปรึกษา</p>
              </div>
            )}
          </div>
        </div>
      )
    }
  ];
  });

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate agent joining after 2 seconds
    if (formData) {
      const timer = setTimeout(() => {
        const agentMessage: Message = {
          id: messages.length + 1,
          text: 'สวัสดีครับ คุณธนาวุฒิ ผมได้รับข้อมูลอาการของคุณแล้ว กำลังตรวจสอบข้อมูลและจะให้คำปรึกษาเบื้องต้นให้คุณนะครับ',
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentMessage]);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [formData]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Save state to session storage whenever it changes (per doctor)
  useEffect(() => {
    sessionStorage.setItem(messageCountKey, messageCount.toString());
  }, [messageCount, messageCountKey]);

  useEffect(() => {
    sessionStorage.setItem(quotationSentKey, quotationSent.toString());
  }, [quotationSent, quotationSentKey]);

  useEffect(() => {
    // Save messages but exclude cardContent to avoid circular references
    const messagesToSave = messages.map(msg => ({
      id: msg.id,
      text: msg.text,
      sender: msg.sender,
      timestamp: msg.timestamp,
      isCard: msg.isCard,
      isQuotation: msg.isQuotation
    }));
    sessionStorage.setItem(messagesKey, JSON.stringify(messagesToSave));
  }, [messages, messagesKey]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Increment message count
    const newCount = messageCount + 1;
    setMessageCount(newCount);

    // Simulate agent typing and response
    setIsTyping(true);

    // Check if it's time to send quotation (after 3 messages from user)
    if (newCount === 3 && !quotationSent) {
      // Send quotation after agent response
      setTimeout(() => {
        const agentResponse: Message = {
          id: messages.length + 2,
          text: 'จากอาการและข้อมูลที่คุณให้มา ทันตแพทย์ของเราได้ประเมินแล้วครับ ขอส่งใบเสนอราคาเบื้องต้นให้คุณพิจารณา',
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentResponse]);

        // Send quotation card after 1 second
        setTimeout(() => {
          const quotationMessage: Message = {
            id: messages.length + 3,
            text: '',
            sender: 'system',
            timestamp: new Date(),
            isQuotation: true,
            isCard: true,
            cardContent: (
              <div className="bg-white rounded-lg p-4 shadow-card w-full">
                <h3 className="text-heading-sm font-bold text-text-heading mb-3">ใบเสนอราคาเบื้องต้น</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-body">
                    <span className="text-text-secondary">การอุดฟัน (Filling)</span>
                    <span className="text-text-heading font-medium">฿1,500 - 2,500</span>
                  </div>
                  <div className="flex justify-between text-body">
                    <span className="text-text-secondary">การขูดหินปูน (Scaling)</span>
                    <span className="text-text-heading font-medium">฿800 - 1,200</span>
                  </div>
                  <div className="flex justify-between text-body">
                    <span className="text-text-secondary">ค่าตรวจและ X-Ray</span>
                    <span className="text-text-heading font-medium">฿500</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between text-body">
                      <span className="font-semibold text-text-heading">รวมประมาณ</span>
                      <span className="font-bold text-primary">฿2,800 - 4,200</span>
                    </div>
                  </div>
                </div>

                <p className="text-caption text-text-secondary mb-4">
                  * ราคานี้เป็นการประเมินเบื้องต้น ราคาจริงขึ้นอยู่กับการตรวจวินิจฉัยโดยทันตแพทย์
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate('/booking', {
                      state: {
                        doctorId: doctorId,
                        fromConsultChat: true
                      },
                      replace: false
                    })}
                    className="flex-1 bg-primary text-white py-2 px-4 rounded-lg font-medium text-body hover:bg-primary/90"
                  >
                    นัดหมอ
                  </button>
                  <button
                    className="flex-1 border border-primary text-primary py-2 px-4 rounded-lg font-medium text-body hover:bg-primary/5"
                    onClick={() => {
                      // Continue chat
                      const continueMsg: Message = {
                        id: messages.length + 4,
                        text: 'ขอบคุณครับ ขอสอบถามเพิ่มเติมก่อน',
                        sender: 'user',
                        timestamp: new Date()
                      };
                      setMessages(prev => [...prev, continueMsg]);
                    }}
                  >
                    สอบถามเพิ่ม
                  </button>
                </div>
              </div>
            )
          };
          setMessages(prev => [...prev, quotationMessage]);
          setQuotationSent(true);
        }, 1000);

        setIsTyping(false);
      }, 1500);
    } else {
      // Normal response
      setTimeout(() => {
        let responseText = 'ขอบคุณสำหรับข้อมูลครับ ทันตแพทย์ของเรากำลังพิจารณาและจะตอบกลับให้คุณโดยเร็ว';

        if (newCount === 1) {
          responseText = 'ผมเข้าใจครับ อาการปวดฟันอาจเกิดจากหลายสาเหตา คุณมีอาการปวดมานานแค่ไหนแล้วครับ?';
        } else if (newCount === 2) {
          responseText = 'อาการปวดเมื่อเคี้ยวอาจบ่งชี้ถึงฟันผุหรือการอักเสบ คุณเคยมีประวัติการรักษาฟันซี่นี้มาก่อนไหมครับ?';
        }

        const agentResponse: Message = {
          id: messages.length + 2,
          text: responseText,
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentResponse]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Helper function to reconstruct card content for restored messages
  const getCardContent = (message: Message) => {
    if (message.isQuotation) {
      return (
        <div className="bg-white rounded-lg p-4 shadow-card w-full">
          <h3 className="text-heading-sm font-bold text-text-heading mb-3">ใบเสนอราคาเบื้องต้น</h3>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-body">
              <span className="text-text-secondary">การอุดฟัน (Filling)</span>
              <span className="text-text-heading font-medium">฿1,500 - 2,500</span>
            </div>
            <div className="flex justify-between text-body">
              <span className="text-text-secondary">การขูดหินปูน (Scaling)</span>
              <span className="text-text-heading font-medium">฿800 - 1,200</span>
            </div>
            <div className="flex justify-between text-body">
              <span className="text-text-secondary">ค่าตรวจและ X-Ray</span>
              <span className="text-text-heading font-medium">฿500</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between text-body">
                <span className="font-semibold text-text-heading">รวมประมาณ</span>
                <span className="font-bold text-primary">฿2,800 - 4,200</span>
              </div>
            </div>
          </div>

          <p className="text-caption text-text-secondary mb-4">
            * ราคานี้เป็นการประเมินเบื้องต้น ราคาจริงขึ้นอยู่กับการตรวจวินิจฉัยโดยทันตแพทย์
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => navigate('/booking', {
                state: {
                  doctorId: 1,
                  fromConsultChat: true
                }
              })}
              className="flex-1 bg-primary text-white py-2 px-4 rounded-lg font-medium text-body hover:bg-primary/90"
            >
              นัดหมอ
            </button>
            <button
              className="flex-1 border border-primary text-primary py-2 px-4 rounded-lg font-medium text-body hover:bg-primary/5"
              onClick={() => {
                // Continue chat
                const continueMsg: Message = {
                  id: messages.length + 1,
                  text: 'ขอบคุณครับ ขอสอบถามเพิ่มเติมก่อน',
                  sender: 'user',
                  timestamp: new Date()
                };
                setMessages(prev => [...prev, continueMsg]);
              }}
            >
              สอบถามเพิ่ม
            </button>
          </div>
        </div>
      );
    }
    return message.cardContent;
  };

  return (
    <div className="min-h-screen bg-background-page flex flex-col">
      {/* Header */}
      <Header
        showBackButton={true}
        title="ปรึกษาทันตแพทย์"
        rightButtons={<></>}
      />

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto pt-20 pb-4 px-4">
        <div className="space-y-4">
          {messages.map((message) => (
            message.isCard ? (
              <div key={message.id} className="w-full">
                {message.cardContent || getCardContent(message)}
              </div>
            ) : (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-end space-x-2 max-w-[75%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'user' ? 'bg-primary' : 'bg-teal-500'
                }`}>
                  {message.sender === 'user' ? (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>

                {/* Message Bubble */}
                <div>
                  <div className={`px-4 py-2 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-primary text-white rounded-br-sm'
                      : 'bg-white text-text-heading rounded-bl-sm shadow-card'
                  }`}>
                    <p className="text-body">{message.text}</p>
                  </div>
                  <p className="text-caption text-text-secondary mt-1 px-1">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            </div>
            )
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-end space-x-2">
                <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-2 shadow-card">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2">
            {/* Attach Button */}
            <button className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:text-primary hover:bg-gray-50 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>

            {/* Input Field Container */}
            <div className="flex-1 bg-gray-100 rounded-full flex items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="อธิบายอาการหรือปัญหาของคุณ..."
                className="flex-1 bg-transparent px-4 py-2.5 text-body placeholder-gray-500 focus:outline-none"
              />

              {/* Send Button */}
              <button
                onClick={handleSend}
                disabled={!inputText.trim()}
                className={`mr-1 w-9 h-9 rounded-full transition-all flex items-center justify-center ${
                  inputText.trim()
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'text-gray-400'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default ConsultChat;