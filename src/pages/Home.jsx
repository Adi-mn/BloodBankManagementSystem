import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Droplets, ShieldPlus } from 'lucide-react';

const Home = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', background: 'linear-gradient(to right, #e63946, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Give Blood, Save Lives.
        </h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '1rem auto' }}>
          Connect with local clinics to donate or receive life-saving blood. Every drop counts. Join the LifeSource network today.
        </p>
      </div>

      <div className="grid-3">
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <HeartPulse size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3>Donate Blood</h3>
          <p style={{ marginBottom: '1.5rem' }}>Find the nearest clinic and register to donate. Help those in urgent need.</p>
          <Link to="/donor" className="btn btn-primary" style={{ marginTop: 'auto', width: '100%' }}>I Want to Donate</Link>
        </div>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Droplets size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3>Request Blood</h3>
          <p style={{ marginBottom: '1.5rem' }}>Check real-time blood storage and request units from a clinic near you.</p>
          <Link to="/patient" className="btn btn-primary" style={{ marginTop: 'auto', width: '100%' }}>I Need Blood</Link>
        </div>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <ShieldPlus size={48} color="var(--success)" style={{ marginBottom: '1rem' }} />
          <h3>Manage Storage</h3>
          <p style={{ marginBottom: '1.5rem' }}>Admin portal to update inventory and manage requests across clinics.</p>
          <Link to="/admin" className="btn" style={{ marginTop: 'auto', width: '100%' }}>Admin Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
