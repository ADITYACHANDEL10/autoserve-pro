import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './Settings.css';

const Toggle = ({ defaultOn = false }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className={`toggle ${on ? 'on' : ''}`} onClick={() => setOn(!on)} />
  );
};

const Settings = ({ showToast }) => {
  const { user } = useSelector((s) => s.auth);

  const [profile, setProfile] = useState({
    garageName: 'AutoServe Pro — Etawah',
    ownerName: user?.name || 'Aditya Pratap Singh',
    phone: '+91 98971 93555',
    address: 'Etawah, Uttar Pradesh',
    email: user?.email || 'admin@autoserve.com',
  });

  const handleSave = () => {
    showToast('Profile updated successfully', 'success');
  };

  return (
    <div className="settings-page">
      <div className="settings-grid">
        {/* Left column */}
        <div>
          {/* Garage Profile */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <span className="card-title">Garage Profile</span>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Garage Name</label>
                <input
                  className="form-input"
                  value={profile.garageName}
                  onChange={(e) => setProfile({ ...profile, garageName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Owner Name</label>
                <input
                  className="form-input"
                  value={profile.ownerName}
                  onChange={(e) => setProfile({ ...profile, ownerName: e.target.value })}
                />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    className="form-input"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    className="form-input"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <input
                  className="form-input"
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                />
              </div>
              <button className="btn btn-primary" onClick={handleSave}>
                Save Changes
              </button>
            </div>
          </div>

          {/* Change Password */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Change Password</span>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Current Password</label>
                <input className="form-input" type="password" placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input className="form-input" type="password" placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input className="form-input" type="password" placeholder="••••••••" />
              </div>
              <button
                className="btn btn-ghost"
                onClick={() => showToast('Password updated successfully', 'success')}
              >
                Update Password
              </button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Notifications */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <span className="card-title">Notification Preferences</span>
            </div>
            <div className="card-body">
              {[
                { label: 'New Service Requests', desc: 'Alert when a customer submits a new request', defaultOn: true },
                { label: 'Job Completion Alerts', desc: 'Notify when mechanic marks job done', defaultOn: true },
                { label: 'Payment Received', desc: 'Alert on successful payment confirmation', defaultOn: true },
                { label: 'Socket.IO Live Updates', desc: 'Real-time mechanic dashboard sync', defaultOn: true },
                { label: 'Daily Summary Email', desc: 'Receive daily activity report by email', defaultOn: false },
              ].map((item) => (
                <div className="settings-row" key={item.label}>
                  <div>
                    <div className="settings-label">{item.label}</div>
                    <div className="settings-desc">{item.desc}</div>
                  </div>
                  <Toggle defaultOn={item.defaultOn} />
                </div>
              ))}
            </div>
          </div>

          {/* System */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <span className="card-title">System Settings</span>
            </div>
            <div className="card-body">
              {[
                { label: 'Dark Mode', desc: 'Always-on dark theme', defaultOn: true },
                { label: 'Auto-assign Mechanics', desc: 'Automatically assign free mechanics to new requests', defaultOn: false },
                { label: 'Priority Alerts', desc: 'Play sound for Urgent priority requests', defaultOn: true },
              ].map((item) => (
                <div className="settings-row" key={item.label}>
                  <div>
                    <div className="settings-label">{item.label}</div>
                    <div className="settings-desc">{item.desc}</div>
                  </div>
                  <Toggle defaultOn={item.defaultOn} />
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Info */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Tech Stack</span>
            </div>
            <div className="card-body">
              <div className="tech-grid">
                {[
                  { label: 'Frontend', val: 'React.js 18 + Redux Toolkit', color: 'var(--blue)' },
                  { label: 'Backend', val: 'Node.js + Express.js', color: 'var(--accent)' },
                  { label: 'Database', val: 'MongoDB + Mongoose', color: 'var(--amber)' },
                  { label: 'Real-time', val: 'Socket.IO v4', color: 'var(--purple)' },
                  { label: 'Auth', val: 'JWT + bcrypt', color: 'var(--red)' },
                  { label: 'HTTP', val: 'Axios', color: 'var(--blue)' },
                ].map((t) => (
                  <div className="tech-item" key={t.label}>
                    <div className="tech-dot" style={{ background: t.color }} />
                    <div>
                      <div className="tech-label">{t.label}</div>
                      <div className="tech-val">{t.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
