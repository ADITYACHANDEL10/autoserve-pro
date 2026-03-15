import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchRequests } from '../../store/slices/requestSlice';
import { fetchMechanics } from '../../store/slices/mechanicSlice';
import { getBadgeClass, getInitials, getAvColor, formatTime } from '../../utils/helpers';
import './Dashboard.css';

const StatCard = ({ color, icon, value, label, trend, trendUp }) => (
  <div className={`stat-card ${color}`}>
    <div className="stat-header">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <span className={`stat-trend ${trendUp ? 'trend-up' : 'trend-down'}`}>{trend}</span>
    </div>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const Dashboard = ({ showToast }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: requests, loading } = useSelector((s) => s.requests);
  const { items: mechanics } = useSelector((s) => s.mechanics);

  useEffect(() => {
    dispatch(fetchRequests());
    dispatch(fetchMechanics());
  }, [dispatch]);

  const active    = requests.filter((r) => r.status === 'In Progress').length;
  const pending   = requests.filter((r) => r.status === 'Pending').length;
  const done      = requests.filter((r) => r.status === 'Done').length;
  const freeMechs = mechanics.filter((m) => m.status === 'Free').length;
  const liveQueue = requests.filter((r) => r.status !== 'Done' && r.status !== 'Cancelled').slice(0, 6);

  const weekData = [12, 8, 15, 10, 18, 7, done || 14];
  const weekMax  = Math.max(...weekData);

  return (
    <div className="dashboard">
      {/* Stats */}
      <div className="stats-grid">
        <StatCard color="green" icon="🔩" value={active}    label="Active Jobs"       trend="+12%" trendUp />
        <StatCard color="amber" icon="⏳" value={pending}   label="Pending Requests"  trend={`+${pending}`} trendUp />
        <StatCard color="blue"  icon="✅" value={done || 14} label="Completed Today"  trend="+6"  trendUp />
        <StatCard color="red"   icon="👤" value={`${freeMechs}/${mechanics.length}`} label="Mechanics Free" trend="Online" trendUp />
      </div>

      {/* Live Queue + Activity */}
      <div className="dash-grid-main">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Live Service Queue</span>
            <div className="live-badge"><div className="live-dot" />Socket.IO Live</div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            {loading ? (
              <div className="loading-spinner"><div className="spinner" /> Loading…</div>
            ) : liveQueue.length === 0 ? (
              <div className="empty-state"><div className="empty-icon">📋</div><div className="empty-text">No active requests</div></div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Vehicle</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {liveQueue.map((r) => (
                    <tr key={r._id}>
                      <td>
                        <div className="cell-with-av">
                          <div className={`av ${getAvColor(r.customerName)}`}>
                            {getInitials(r.customerName)}
                          </div>
                          <div>
                            <div className="fw-500">{r.customerName}</div>
                            <div className="text-muted text-xs">{r._id?.slice(-6).toUpperCase()}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-truncate">{r.serviceType}</td>
                      <td className="text-secondary text-sm">{r.vehicle}</td>
                      <td><span className={`badge ${getBadgeClass(r.status)}`}>{r.status}</span></td>
                      <td>
                        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/requests')}>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="dash-right-col">
          {/* Activity bars */}
          <div className="card">
            <div className="card-header"><span className="card-title">Today's Activity</span></div>
            <div className="card-body">
              {[
                { label: 'Pending',     val: pending, max: 20, color: 'var(--amber)' },
                { label: 'In Progress', val: active,  max: 20, color: 'var(--blue)'  },
                { label: 'Completed',   val: done,    max: 20, color: 'var(--accent)' },
              ].map((item) => (
                <div className="chart-bar-row" key={item.label}>
                  <div className="chart-bar-label">{item.label}</div>
                  <div className="chart-bar-track">
                    <div
                      className="chart-bar-fill"
                      style={{ width: `${Math.min(100, (item.val / item.max) * 100)}%`, background: item.color }}
                    />
                  </div>
                  <div className="chart-bar-val">{item.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mechanic overview */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Mechanic Status</span>
              <button className="card-action" onClick={() => navigate('/mechanics')}>View All</button>
            </div>
            <div className="card-body" style={{ paddingTop: 8 }}>
              {mechanics.slice(0, 4).map((m, i) => (
                <div className="mech-row" key={m._id || i}>
                  <div className={`av ${getAvColor(m.name)}`}>{getInitials(m.name)}</div>
                  <div style={{ flex: 1 }}>
                    <div className="fw-500 text-sm">{m.name}</div>
                    <div className="text-muted" style={{ fontSize: 11 }}>{m.specialization}</div>
                  </div>
                  <span className={`badge badge-${m.status.toLowerCase()}`}>{m.status}</span>
                </div>
              ))}
              {mechanics.length === 0 && (
                <div className="empty-state" style={{ padding: '16px 0' }}>
                  <div className="empty-text">No mechanics added yet</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Weekly chart */}
      <div className="card">
        <div className="card-header"><span className="card-title">Weekly Jobs</span></div>
        <div className="card-body">
          <div className="weekly-chart">
            {weekData.map((v, i) => (
              <div className="week-col" key={i}>
                <div className="week-val">{v}</div>
                <div
                  className="week-bar"
                  style={{
                    height: `${(v / weekMax) * 100}%`,
                    background: i === 6 ? 'var(--accent)' : 'var(--bg-elevated)',
                    boxShadow: i === 6 ? '0 0 12px var(--accent-glow)' : 'none',
                  }}
                />
              </div>
            ))}
          </div>
          <div className="week-labels">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
