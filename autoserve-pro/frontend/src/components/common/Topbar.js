import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Topbar.css';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/requests': 'Service Requests',
  '/mechanics': 'Mechanics',
  '/customers': 'Customers',
  '/reports': 'Reports',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
};

const Topbar = ({ onSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [clock, setClock] = useState('');
  const [query, setQuery] = useState('');

  const title = PAGE_TITLES[location.pathname] || 'AutoServe Pro';

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit', minute: '2-digit', hour12: true,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch && onSearch(e.target.value);
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div>
          <div className="page-title">{title}</div>
          <div className="breadcrumb">
            AutoServe Pro / <span>{title}</span>
          </div>
        </div>
      </div>

      <div className="topbar-right">
        <div className="clock">{clock}</div>

        <div className="search-bar">
          <svg width="13" height="13" fill="none" stroke="#555570" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search requests, customers…"
            value={query}
            onChange={handleSearch}
          />
        </div>

        <div
          className="icon-btn"
          title="Notifications"
          onClick={() => navigate('/notifications')}
        >
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
          </svg>
          <div className="notif-dot" />
        </div>

        <div className="icon-btn socket-btn" title="Socket.IO — Live">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
          </svg>
          <div className="socket-dot" />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
