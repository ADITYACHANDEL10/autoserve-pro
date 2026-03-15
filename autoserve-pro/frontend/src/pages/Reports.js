import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import './Reports.css';

const BAR_DATA = [
  { label: 'Full Service',  val: 45, color: 'var(--accent)' },
  { label: 'AC Repair',     val: 28, color: 'var(--blue)'   },
  { label: 'Engine',        val: 38, color: 'var(--amber)'  },
  { label: 'Tyres',         val: 22, color: 'var(--purple)' },
  { label: 'Others',        val: 15, color: 'var(--red)'    },
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTH_VALS = [62, 78, 55, 90, 82, 96, 71, 88, 104, 118, 99, 124];

const DONUT_DATA = [
  { label: 'Full Service', v: 35, color: '#00d4aa' },
  { label: 'AC & Cooling', v: 22, color: '#4d9fff' },
  { label: 'Engine',       v: 18, color: '#f5a623' },
  { label: 'Tyres',        v: 14, color: '#a78bfa' },
  { label: 'Others',       v: 11, color: '#ff5c5c' },
];

const DonutChart = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const total = DONUT_DATA.reduce((a, b) => a + b.v, 0);
    let start = -Math.PI / 2;
    ctx.clearRect(0, 0, 160, 160);
    DONUT_DATA.forEach((d) => {
      const angle = (d.v / total) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(80, 80);
      ctx.arc(80, 80, 72, start, start + angle);
      ctx.fillStyle = d.color; ctx.fill();
      ctx.beginPath(); ctx.arc(80, 80, 42, 0, Math.PI * 2);
      ctx.fillStyle = '#16161f'; ctx.fill();
      start += angle;
    });
  }, []);
  return <canvas ref={canvasRef} width={160} height={160} />;
};

const Reports = () => {
  const { items: requests } = useSelector((s) => s.requests);
  const { items: mechanics } = useSelector((s) => s.mechanics);
  const { items: customers } = useSelector((s) => s.customers);

  const monthMax = Math.max(...MONTH_VALS);
  const barMax   = Math.max(...BAR_DATA.map((b) => b.val));

  return (
    <div className="reports-page">
      {/* KPI row */}
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-header"><div className="stat-icon green">💰</div><span className="stat-trend trend-up">+18%</span></div>
          <div className="stat-value">₹1.24L</div>
          <div className="stat-label">Revenue This Month</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-header"><div className="stat-icon blue">🔧</div><span className="stat-trend trend-up">+9%</span></div>
          <div className="stat-value">{requests.length || 186}</div>
          <div className="stat-label">Total Requests</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-header"><div className="stat-icon amber">⭐</div><span className="stat-trend trend-up">+0.2</span></div>
          <div className="stat-value">4.8</div>
          <div className="stat-label">Avg Rating</div>
        </div>
        <div className="stat-card red">
          <div className="stat-header"><div className="stat-icon red">⏱</div><span className="stat-trend trend-up">-12%</span></div>
          <div className="stat-value">2.4h</div>
          <div className="stat-label">Avg Service Time</div>
        </div>
      </div>

      <div className="reports-grid">
        {/* Revenue bars */}
        <div className="card">
          <div className="card-header"><span className="card-title">Revenue by Service Type</span></div>
          <div className="card-body">
            {BAR_DATA.map((item) => (
              <div className="chart-bar-row" key={item.label}>
                <div className="chart-bar-label">{item.label}</div>
                <div className="chart-bar-track">
                  <div className="chart-bar-fill" style={{ width: `${(item.val / barMax) * 100}%`, background: item.color }} />
                </div>
                <div className="chart-bar-val">{item.val}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Donut */}
        <div className="card">
          <div className="card-header"><span className="card-title">Service Distribution</span></div>
          <div className="card-body">
            <div className="donut-wrapper">
              <DonutChart />
              <div className="donut-legend">
                {DONUT_DATA.map((d) => (
                  <div className="legend-item" key={d.label}>
                    <div className="legend-dot" style={{ background: d.color }} />
                    <span style={{ color: 'var(--text-secondary)', flex: 1 }}>{d.label}</span>
                    <span style={{ fontWeight: 500 }}>{d.v}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly bars */}
      <div className="card">
        <div className="card-header"><span className="card-title">Monthly Performance — 2024</span></div>
        <div className="card-body">
          <div className="monthly-chart">
            {MONTH_VALS.map((v, i) => (
              <div className="month-col" key={i}>
                <div className="month-val">{v}</div>
                <div
                  className="month-bar"
                  style={{
                    height: `${(v / monthMax) * 100}%`,
                    background: i === 11 ? 'var(--accent)' : 'rgba(0,212,170,0.25)',
                    boxShadow: i === 11 ? '0 0 10px var(--accent-glow)' : 'none',
                  }}
                />
              </div>
            ))}
          </div>
          <div className="month-labels">
            {MONTHS.map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="card">
        <div className="card-header"><span className="card-title">Summary</span></div>
        <table className="data-table">
          <thead>
            <tr><th>Metric</th><th>Value</th><th>Change</th></tr>
          </thead>
          <tbody>
            {[
              ['Total Service Requests', requests.length || 186, '+9%'],
              ['Total Mechanics',        mechanics.length || 6,  '+1'],
              ['Total Customers',        customers.length || 48, '+5'],
              ['Completion Rate',        '94%',                  '+2%'],
              ['Avg Revenue / Job',      '₹3,200',               '+8%'],
            ].map(([metric, val, change]) => (
              <tr key={metric}>
                <td>{metric}</td>
                <td style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>{val}</td>
                <td><span className="stat-trend trend-up">{change}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
