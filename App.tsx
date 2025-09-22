import React from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RecommendedDoctors from './components/RecommendedDoctors';
import TreatmentCategories from './components/TreatmentCategories';
import AllDoctors from './components/AllDoctors';

const App: React.FC = () => {
  return (
    <div className="bg-background-page min-h-screen font-body">
      <div className="w-full lg:max-w-7xl lg:mx-auto bg-background-page flex flex-col min-h-screen">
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
    </div>
  );
};

export default App;