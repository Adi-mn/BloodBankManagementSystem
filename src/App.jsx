import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BloodBankProvider } from './context/BloodBankContext';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import DonorDashboard from './pages/DonorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <BloodBankProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - 70px)' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/donor" element={<DonorDashboard />} />
              <Route path="/patient" element={<PatientDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </BloodBankProvider>
  );
}

export default App;
