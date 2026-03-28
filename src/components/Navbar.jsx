import React from 'react';
import { NavLink } from 'react-router-dom';
import { Droplet, Activity, User, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', fontSize: '1.25rem', fontWeight: 700 }}>
          <Droplet color="var(--primary)" fill="var(--primary)" size={28} />
          <span>LifeSource Blood Bank</span>
        </NavLink>

        <div style={{ display: 'flex', gap: '2rem' }}>
          <NavLink to="/donor" style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.4rem', color: isActive ? 'var(--primary)' : 'var(--text-muted)'
          })}>
            <Activity size={18} /> Donor Portal
          </NavLink>

          <NavLink to="/patient" style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.4rem', color: isActive ? 'var(--primary)' : 'var(--text-muted)'
          })}>
            <User size={18} /> Patient Portal
          </NavLink>

          <NavLink to="/admin" style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.4rem', color: isActive ? 'var(--primary)' : 'var(--text-muted)'
          })}>
            <ShieldAlert size={18} /> Admin Console
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
