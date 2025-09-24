import React from 'react';
import Header from './Header';
import SearchBar from './SearchBar';
import RecommendedDoctors from './RecommendedDoctors';
import TreatmentCategories from './TreatmentCategories';
import AllDoctors from './AllDoctors';
import FloatingMenu from './FloatingMenu';

const Home: React.FC = () => {
  return (
    <div className="bg-background-page min-h-screen font-body">
      <div className="w-full lg:max-w-7xl lg:mx-auto bg-background-page flex flex-col min-h-screen pt-16">
        <Header />
        <main className="flex-1 pb-8">
          <div className="px-4 pt-4 lg:px-8">
            <SearchBar />
          </div>
          <div className="mt-4">
            <RecommendedDoctors />
          </div>
          <div className="mt-4">
            <TreatmentCategories />
          </div>
          <div className="mt-6">
            <AllDoctors />
          </div>
        </main>
      </div>
      <FloatingMenu />
    </div>
  );
};

export default Home;