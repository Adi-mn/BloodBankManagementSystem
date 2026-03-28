import React, { useState, useContext } from 'react';
import { BloodBankContext } from '../context/BloodBankContext';
import ClinicList from '../components/ClinicList';
import { Calendar } from 'lucide-react';

const DonorDashboard = () => {
  const { registerDonation, donationRequests } = useContext(BloodBankContext);
  
  const [donorName, setDonorName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('A+');
  const [selectedClinicId, setSelectedClinicId] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedClinicId) {
      alert("Please select a clinic.");
      return;
    }
    registerDonation(donorName, bloodGroup, selectedClinicId);
    setSubmitted(true);
    setDonorName('');
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <h1>Donor Portal</h1>
      <p style={{ marginBottom: '2rem' }}>Register to donate blood at your nearest clinic.</p>

      {submitted && (
        <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid var(--success)', color: 'var(--success)' }}>
          Thank you! Your donation request has been registered. The clinic will contact you shortly.
        </div>
      )}

      <div className="grid-3" style={{ gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1.5fr)' }}>
        <form onSubmit={handleSubmit} className="glass-card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Calendar size={20} /> Registration Form
          </h2>
          
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              className="input-field" 
              value={donorName} 
              onChange={e => setDonorName(e.target.value)} 
              required 
              placeholder="e.g. John Doe"
            />
          </div>

          <div className="input-group">
            <label>Blood Group</label>
            <select 
              className="input-field" 
              value={bloodGroup} 
              onChange={e => setBloodGroup(e.target.value)}
            >
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Register to Donate
          </button>
        </form>

        <div>
          <h2 style={{ marginBottom: '1rem' }}>Select Nearest Clinic</h2>
          <ClinicList 
            onSelect={(id) => setSelectedClinicId(id)} 
            selectedClinicId={selectedClinicId}
            actionText="Donate Here"
          />
        </div>
      </div>
      
      <div style={{ marginTop: '3rem' }}>
        <h3>Your Recent Requests (Mocked)</h3>
        <div className="glass-card" style={{ marginTop: '1rem', padding: 0, overflow: 'hidden' }}>
          {donationRequests.length === 0 ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>No donation requests yet.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--surface-light)' }}>
                  <th style={{ padding: '1rem' }}>Date</th>
                  <th style={{ padding: '1rem' }}>Name</th>
                  <th style={{ padding: '1rem' }}>Blood Group</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {donationRequests.slice(-5).map(req => (
                  <tr key={req.id} style={{ borderTop: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>{req.date}</td>
                    <td style={{ padding: '1rem' }}>{req.donorName}</td>
                    <td style={{ padding: '1rem' }}>
                      <span className="badge" style={{ background: 'var(--primary-hover)', color: '#fff' }}>{req.bloodGroup}</span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className="badge medium">{req.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
