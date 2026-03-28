import React, { useContext } from 'react';
import { BloodBankContext } from '../context/BloodBankContext';
import { MapPin } from 'lucide-react';

const ClinicList = ({ onSelect, selectedClinicId, actionText }) => {
  const { clinics } = useContext(BloodBankContext);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {clinics.map(clinic => (
        <div 
          key={clinic.id} 
          className="glass-card" 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            cursor: 'pointer',
            borderColor: selectedClinicId === clinic.id ? 'var(--primary)' : 'var(--border-color)',
            boxShadow: selectedClinicId === clinic.id ? '0 0 15px rgba(230,57,70,0.2)' : 'none'
          }}
          onClick={() => onSelect(clinic.id)}
        >
          <div>
            <h3 style={{ margin: 0 }}>{clinic.name}</h3>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.9rem', margin: '0.5rem 0 0 0' }}>
              <MapPin size={14} /> {clinic.location} ({clinic.distance})
            </p>
          </div>
          {onSelect && (
            <button className={`btn ${selectedClinicId === clinic.id ? 'btn-primary' : ''}`}>
              {selectedClinicId === clinic.id ? 'Selected' : actionText || 'Select Clinic'}
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default ClinicList;
