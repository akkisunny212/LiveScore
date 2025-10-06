import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ScorecardPage from './pages/ScorecardPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/matches" element={<HomePage />} />
          <Route path="/scorecard/:matchId" element={<ScorecardPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
