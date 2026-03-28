import React from 'react';
import { Activity } from 'lucide-react';

const BloodInventoryCard = ({ bloodGroup, units }) => {
  let statusClass = 'good';
  let statusText = 'Adequate';

  if (units < 5) {
    statusClass = 'low';
    statusText = 'Critical';
  } else if (units < 10) {
    statusClass = 'medium';
    statusText = 'Low Output';
  }

  return (
    <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ 
        width: '60px', 
        height: '60px', 
        borderRadius: '50%', 
        background: statusClass === 'low' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(230, 57, 70, 0.1)', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <Activity color="var(--primary)" size={32} />
      </div>
      
      <h2 style={{ fontSize: '2rem', margin: '0' }}>{bloodGroup}</h2>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: '0.5rem 0' }}>
        <strong>{units}</strong> Units Available
      </p>
      
      <span className={`badge ${statusClass}`} style={{ marginTop: 'auto' }}>
        {statusText}
      </span>
    </div>
  );
};

export default BloodInventoryCard;
