import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import RegionSearch from './components/RegionSearch';
import CooperativeDetails from './components/CooperativeDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/region/:regionName" element={<RegionSearch />} />
          <Route path="/cooperative/:id" element={<CooperativeDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

