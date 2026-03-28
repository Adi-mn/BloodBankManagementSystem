import React, { useState, useContext } from 'react';
import { BloodBankContext } from '../context/BloodBankContext';
import BloodInventoryCard from '../components/BloodInventoryCard';
import ClinicList from '../components/ClinicList';
import { Search } from 'lucide-react';

const PatientDashboard = () => {
  const { inventory, requestBlood, patientRequests } = useContext(BloodBankContext);
  
  const [patientName, setPatientName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [unitsNeeded, setUnitsNeeded] = useState(1);
  const [selectedClinicId, setSelectedClinicId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleRequest = (e) => {
    e.preventDefault();
    if (!selectedClinicId) {
      setMessage({ text: 'Please select a clinic close to you.', type: 'danger' });
      return;
    }
    
    // Attempt request
    const success = requestBlood(patientName, bloodGroup, selectedClinicId, Number(unitsNeeded));
    if (success) {
      setMessage({ text: 'Blood request approved! Please visit the clinic.', type: 'success' });
      setPatientName('');
    } else {
      setMessage({ text: 'Insufficient blood units available for this type.', type: 'danger' });
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <h1>Patient / Recipient Portal</h1>
      <p style={{ marginBottom: '2rem' }}>Check real-time availability and request blood.</p>

      {message.text && (
        <div style={{ 
          background: message.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)', 
          padding: '1rem', 
          borderRadius: '8px', 
          marginBottom: '2rem', 
          border: `1px solid var(--${message.type})`, 
          color: `var(--${message.type === 'success' ? 'success' : 'text-main'})` 
        }}>
          {message.text}
        </div>
      )}

      <div className="grid-3" style={{ gridTemplateColumns: 'minmax(300px, 1.5fr) minmax(300px, 1fr)' }}>
        
        {/* Blood Availability Map */}
        <div>
          <h2 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Search size={20} /> Real-time Storage
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '1rem' }}>
            {Object.entries(inventory).map(([bg, units]) => (
              <BloodInventoryCard key={bg} bloodGroup={bg} units={units} />
            ))}
          </div>
        </div>

        {/* Request Form */}
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Request Blood</h2>
          <form className="glass-card" onSubmit={handleRequest} style={{ marginBottom: '2rem' }}>
            <div className="input-group">
              <label>Patient Name</label>
              <input type="text" className="input-field" value={patientName} onChange={e => setPatientName(e.target.value)} required />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Blood Group</label>
                <select className="input-field" value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
                  {Object.keys(inventory).map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              <div className="input-group" style={{ flex: 1 }}>
                <label>Units Needed</label>
                <input type="number" min="1" max="10" className="input-field" value={unitsNeeded} onChange={e => setUnitsNeeded(e.target.value)} required />
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nearest Clinic Location</label>
              <ClinicList onSelect={(id) => setSelectedClinicId(id)} selectedClinicId={selectedClinicId} actionText="Select" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Request</button>
          </form>
        </div>
      </div>
      
    </div>
  );
};

export default PatientDashboard;
