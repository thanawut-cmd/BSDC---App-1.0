import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserCircleIcon } from './icons';
import Header from './Header';
import FloatingMenu from './FloatingMenu';

const ConsultForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get doctor info from navigation state
  const doctorId = location.state?.doctorId || 1;
  const doctorName = location.state?.doctorName || 'พญ. จันทกร นิติเนาวรัตน์';
  const [symptoms, setSymptoms] = useState('');

  // New state for additional sections
  const [treatmentTopics, setTreatmentTopics] = useState<string[]>([]);
  const [customTreatment, setCustomTreatment] = useState('');
  const [showTreatmentOther, setShowTreatmentOther] = useState(false);
  const [concerns, setConcerns] = useState<string[]>([]);
  const [customConcern, setCustomConcern] = useState('');
  const [showConcernOther, setShowConcernOther] = useState(false);
  const [medicalHistory, setMedicalHistory] = useState('');

  // States for image uploads
  const [uploadedImage1, setUploadedImage1] = useState<string | null>(null);
  const [uploadedImage2, setUploadedImage2] = useState<string | null>(null);
  const fileInput1Ref = useRef<HTMLInputElement>(null);
  const fileInput2Ref = useRef<HTMLInputElement>(null);

  // Error states
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Refs for scrolling to errors
  const symptomsRef = useRef<HTMLDivElement>(null);
  const treatmentRef = useRef<HTMLDivElement>(null);
  const concernsRef = useRef<HTMLDivElement>(null);
  const photosRef = useRef<HTMLDivElement>(null);

  // Helper functions for multi-select chips
  const toggleTreatmentTopic = (topic: string) => {
    // Clear error when user interacts
    if (errors.treatment) {
      setErrors(prev => ({...prev, treatment: ''}));
    }

    if (topic === 'อื่น ๆ') {
      setShowTreatmentOther(!showTreatmentOther);
      if (showTreatmentOther) {
        // ถ้ากำลังปิด, เอาออกจาก array และล้าง custom text
        setTreatmentTopics(prev => prev.filter(t => t !== topic));
        setCustomTreatment('');
      } else {
        // ถ้ากำลังเปิด, เพิ่มเข้า array
        setTreatmentTopics(prev =>
          prev.includes(topic) ? prev : [...prev, topic]
        );
      }
    } else {
      setTreatmentTopics(prev =>
        prev.includes(topic)
          ? prev.filter(t => t !== topic)
          : [...prev, topic]
      );
    }
  };

  const toggleConcern = (concern: string) => {
    if (concern === 'อื่น ๆ') {
      setShowConcernOther(!showConcernOther);
      if (showConcernOther) {
        // ถ้ากำลังปิด, เอาออกจาก array และล้าง custom text
        setConcerns(prev => prev.filter(c => c !== concern));
        setCustomConcern('');
      } else {
        // ถ้ากำลังเปิด, เพิ่มเข้า array
        setConcerns(prev =>
          prev.includes(concern) ? prev : [...prev, concern]
        );
      }
    } else {
      setConcerns(prev =>
        prev.includes(concern)
          ? prev.filter(c => c !== concern)
          : [...prev, concern]
      );
    }
  };

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, imageNumber: 1 | 2) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file type
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        alert('กรุณาอัปโหลดไฟล์รูปภาพในรูปแบบ PNG, JPG หรือ JPEG');
        return;
      }

      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        if (imageNumber === 1) {
          setUploadedImage1(reader.result as string);
        } else {
          setUploadedImage2(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    let firstErrorRef: React.RefObject<HTMLDivElement> | null = null;

    // Validate treatment topics - ONLY REQUIRED FIELD
    if (treatmentTopics.length === 0 && !customTreatment.trim()) {
      newErrors.treatment = 'กรุณาเลือกหัวข้อการรักษาอย่างน้อย 1 รายการ';
      if (!firstErrorRef) firstErrorRef = treatmentRef;
    }

    setErrors(newErrors);

    // If there are errors, scroll to first error
    if (Object.keys(newErrors).length > 0 && firstErrorRef) {
      firstErrorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }

    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    // Handle form submission
    const allTreatmentTopics = [...treatmentTopics];
    if (customTreatment.trim()) {
      allTreatmentTopics.push(customTreatment.trim());
    }

    const allConcerns = [...concerns];
    if (customConcern.trim()) {
      allConcerns.push(customConcern.trim());
    }

    // Navigate to ConsultChat with form data and doctor info
    navigate('/consult-chat', {
      state: {
        symptoms,
        treatmentTopics: allTreatmentTopics,
        concerns: allConcerns,
        medicalHistory,
        images: [uploadedImage1, uploadedImage2].filter(img => img !== null),
        doctorId: doctorId,
        doctorName: doctorName
      }
    });
  };

  return (
    <div className="min-h-screen bg-background-page flex flex-col">
      {/* Header */}
      <Header
        showBackButton={true}
        title="Update symptoms"
        rightButtons={<></>}
      />

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-16 pb-24">
        {/* Basic Information */}
        <div className="px-4 mt-6">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">Basic Information</h3>

            <div className="flex items-center mb-3">
              <UserCircleIcon className="w-10 h-10 text-primary mr-3" />
              <span className="text-body text-text-heading">ธนาวุฒิ เปรมัษเฐียร</span>
            </div>

            <div className="flex space-x-4 text-body text-text-secondary">
              <span>Gender: Male</span>
              <span>Age: 28 years</span>
            </div>
          </div>
        </div>

        {/* หัวข้อการรักษา */}
        <div className="px-4 mt-4" ref={treatmentRef}>
          <div className={`bg-white rounded-lg p-3 shadow-card ${errors.treatment ? 'border-2 border-red-500' : ''}`}>
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">
              หัวข้อการรักษา <span className="text-red-500">*</span>
            </h3>
            {errors.treatment && (
              <div className="mb-2 text-red-500 text-caption flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.treatment}
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-3">
              {['ฟอกสีฟัน', 'จัดฟัน', 'วีเนียร์', 'ครอบฟัน', 'รากฟันเทียม'].map((topic) => (
                <button
                  key={topic}
                  onClick={() => toggleTreatmentTopic(topic)}
                  className={`px-3 py-2 rounded-lg text-caption font-medium transition-colors ${
                    treatmentTopics.includes(topic)
                      ? 'bg-primary text-white'
                      : 'bg-tag-background text-primary border border-primary'
                  }`}
                >
                  {topic}
                </button>
              ))}
              <button
                onClick={() => toggleTreatmentTopic('อื่น ๆ')}
                className={`px-3 py-2 rounded-lg text-caption font-medium transition-colors ${
                  showTreatmentOther
                    ? 'bg-primary text-white'
                    : 'bg-tag-background text-primary border border-primary'
                }`}
              >
                อื่น ๆ
              </button>
            </div>
            {showTreatmentOther && (
              <div className="mb-3">
                <input
                  type="text"
                  value={customTreatment}
                  onChange={(e) => {
                    setCustomTreatment(e.target.value);
                    if (errors.treatment) {
                      setErrors(prev => ({...prev, treatment: ''}));
                    }
                  }}
                  placeholder="ระบุหัวข้อการรักษาอื่น ๆ"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-body placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background-page"
                  autoFocus
                />
              </div>
            )}
          </div>
        </div>

        {/* ปัญหาที่กังวล */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">
              ปัญหาที่กังวล
            </h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {['ฟันเหลือง', 'ฟันไม่เรียง', 'ช่องว่าง', 'ฟันบิ่นหรือแตก', 'เหงือกบวม/ดำ', 'กลิ่นปาก'].map((concern) => (
                <button
                  key={concern}
                  onClick={() => toggleConcern(concern)}
                  className={`px-3 py-2 rounded-lg text-caption font-medium transition-colors ${
                    concerns.includes(concern)
                      ? 'bg-primary text-white'
                      : 'bg-tag-background text-primary border border-primary'
                  }`}
                >
                  {concern}
                </button>
              ))}
              <button
                onClick={() => toggleConcern('อื่น ๆ')}
                className={`px-3 py-2 rounded-lg text-caption font-medium transition-colors ${
                  showConcernOther
                    ? 'bg-primary text-white'
                    : 'bg-tag-background text-primary border border-primary'
                }`}
              >
                อื่น ๆ
              </button>
            </div>
            {showConcernOther && (
              <div className="mb-3">
                <input
                  type="text"
                  value={customConcern}
                  onChange={(e) => setCustomConcern(e.target.value)}
                  placeholder="ระบุปัญหาที่กังวลอื่น ๆ"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-body placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background-page"
                  autoFocus
                />
              </div>
            )}
          </div>
        </div>

        {/* Symptoms for Consultation */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">
              Symptoms for Consultation
            </h3>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Enter Symptoms for Consultation"
              className="w-full h-32 px-3 py-2 border border-gray-200 rounded-lg text-body placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none bg-background-page"
            />
          </div>
        </div>

        {/* Symptoms photos */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">
              Symptoms photos <span className="font-normal text-text-secondary">(2-4 images)</span>
            </h3>

            {/* Example photos */}
            <div className="mb-3">
              <p className="text-caption text-text-secondary mb-2">ตัวอย่างการถ่ายภาพ:</p>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src="https://i.postimg.cc/68hKfnkK/Frame-11.png"
                    alt="ตัวอย่างการถ่ายภาพ 1"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src="https://i.postimg.cc/kVXm1DCb/Frame-12.png"
                    alt="ตัวอย่างการถ่ายภาพ 2"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Upload buttons */}
            <div className="grid grid-cols-2 gap-3">
              {/* Upload Image 1 */}
              <div className="relative h-32">
                <input
                  ref={fileInput1Ref}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={(e) => handleImageUpload(e, 1)}
                  className="hidden"
                />
                {uploadedImage1 ? (
                  <div className="relative border-2 border-primary rounded-lg overflow-hidden h-full">
                    <img
                      src={uploadedImage1}
                      alt="Uploaded 1"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => setUploadedImage1(null)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInput1Ref.current?.click()}
                    className="w-full h-full border-2 border-dashed border-primary rounded-lg p-4 hover:bg-primary/5 transition-colors bg-background-page flex flex-col items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-primary mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-primary text-caption mb-1 whitespace-nowrap">Upload picture 1</p>
                    <p className="text-xs text-text-secondary">PNG, JPG, JPEG</p>
                  </button>
                )}
              </div>

              {/* Upload Image 2 */}
              <div className="relative h-32">
                <input
                  ref={fileInput2Ref}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={(e) => handleImageUpload(e, 2)}
                  className="hidden"
                />
                {uploadedImage2 ? (
                  <div className="relative border-2 border-primary rounded-lg overflow-hidden h-full">
                    <img
                      src={uploadedImage2}
                      alt="Uploaded 2"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => setUploadedImage2(null)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInput2Ref.current?.click()}
                    className="w-full h-full border-2 border-dashed border-primary rounded-lg p-4 hover:bg-primary/5 transition-colors bg-background-page flex flex-col items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-primary mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-primary text-caption mb-1 whitespace-nowrap">Upload picture 2</p>
                    <p className="text-xs text-text-secondary">PNG, JPG, JPEG</p>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* โรคประจำตัว / การแพ้ยา */}
        <div className="px-4 mt-4">
          <div className="bg-white rounded-lg p-3 shadow-card">
            <h3 className="text-heading-sm font-semibold text-text-heading mb-3">
              โรคประจำตัว / การแพ้ยา
            </h3>
            <textarea
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              placeholder="ระบุโรคประจำตัว หรือประวัติการแพ้ยา (ถ้ามี)"
              className="w-full h-24 px-3 py-2 border border-gray-200 rounded-lg text-body placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-y bg-background-page"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Proceed Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-background-page">
        <div className="px-4 py-3">
          <button
            onClick={handleSubmit}
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold text-base sm:text-heading-sm hover:bg-primary/90 transition-colors"
          >
            แชทประเมินการรักษา
          </button>
        </div>
      </div>


      {/* Floating Menu */}
      <FloatingMenu />
    </div>
  );
};

export default ConsultForm;