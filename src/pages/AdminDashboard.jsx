import React, { useState, useContext } from 'react';
import { BloodBankContext } from '../context/BloodBankContext';
import { ShieldCheck, Plus } from 'lucide-react';
import BloodInventoryCard from '../components/BloodInventoryCard';

const AdminDashboard = () => {
  const { inventory, updateInventory, donationRequests, patientRequests } = useContext(BloodBankContext);

  const [addBloodGroup, setAddBloodGroup] = useState('A+');
  const [addUnits, setAddUnits] = useState(1);

  const handleAddInventory = (e) => {
    e.preventDefault();
    updateInventory(addBloodGroup, Number(addUnits));
    alert(`Successfully added ${addUnits} units of ${addBloodGroup}`);
    setAddUnits(1);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck color="var(--success)" /> Admin Console</h1>
      <p style={{ marginBottom: '2rem' }}>Manage system inventory and review hospital requests.</p>

      <div className="grid-3" style={{ gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)' }}>
        
        {/* Add Inventory Form */}
        <div className="glass-card">
          <h2><Plus size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }}/> Receive Blood Supply</h2>
          <form onSubmit={handleAddInventory} style={{ marginTop: '1rem' }}>
            <div className="input-group">
              <label>Blood Group</label>
              <select className="input-field" value={addBloodGroup} onChange={e => setAddBloodGroup(e.target.value)}>
                {Object.keys(inventory).map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            
            <div className="input-group">
              <label>Units Received</label>
              <input type="number" min="1" className="input-field" value={addUnits} onChange={e => setAddUnits(e.target.value)} required />
            </div>

            <button type="submit" className="btn btn-success" style={{ width: '100%', marginTop: '0.5rem' }}>Add to Storage</button>
          </form>
        </div>

        {/* Current Overview */}
        <div>
          <h2>Current Global Storage</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1rem' }}>
            {Object.entries(inventory).map(([bg, units]) => (
              <div key={bg} className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                <h3 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.5rem' }}>{bg}</h3>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>{units}</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Units</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '3rem' }}>
        <h2>System Logs</h2>
        
        <div className="grid-3" style={{ marginTop: '1rem' }}>
           <div className="glass-card">
              <h3>Recent Donation Pledges</h3>
              {donationRequests.length === 0 ? <p>No records</p> : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {donationRequests.slice(-3).map(req => (
                    <li key={req.id} style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                      <strong>{req.donorName}</strong> ({req.bloodGroup}) - {req.date}
                    </li>
                  ))}
                </ul>
              )}
           </div>

           <div className="glass-card">
              <h3>Recent Blood Dispacthes</h3>
              {patientRequests.length === 0 ? <p>No records</p> : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {patientRequests.slice(-3).map(req => (
                    <li key={req.id} style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                      <strong>{req.patientName}</strong> received {req.units} units of {req.bloodGroup} - {req.date}
                    </li>
                  ))}
                </ul>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
