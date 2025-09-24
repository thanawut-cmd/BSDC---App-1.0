import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './components/Home';
import DoctorDetail from './components/DoctorDetail';
import DoctorReviews from './components/DoctorReviews';
import AllRecommendedDoctors from './components/AllRecommendedDoctors';
import Profile from './components/Profile';
import ConsultForm from './components/ConsultForm';
import Chat from './components/Chat';
import Booking from './components/Booking';
import Rating from './components/Rating';
import ConsultChat from './components/ConsultChat';
import Notification from './components/Notification';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  React.useEffect(() => {
    if (location.pathname === '/profile') {
      setShowProfile(true);
    } else {
      setShowProfile(false);
    }
  }, [location.pathname]);

  const handleCloseProfile = () => {
    navigate(-1);
  };

  return (
    <>
      {/* Main Routes - Always rendered */}
      <Routes location={location} key={location.pathname === '/profile' ? location.key : location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorDetail />} />
        <Route path="/doctor/:id/reviews" element={<DoctorReviews />} />
        <Route path="/recommended-doctors" element={<AllRecommendedDoctors />} />
        <Route path="/profile" element={<Home />} /> {/* Show Home underneath Profile */}
        <Route path="/consult-form" element={<ConsultForm />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/consult-chat" element={<ConsultChat />} />
        <Route path="/notification" element={<Notification />} />
      </Routes>

      {/* Profile Overlay */}
      <AnimatePresence>
        {showProfile && (
          <>
            {/* Dark backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-40"
              onClick={handleCloseProfile}
            />

            {/* Profile panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 200,
              }}
              className="fixed inset-0 z-50"
            >
              <Profile />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
};

export default App;