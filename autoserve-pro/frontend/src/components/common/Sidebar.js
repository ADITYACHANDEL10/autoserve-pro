import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../store/slices/authSlice';
import { getInitials } from '../../utils/helpers';
import './Sidebar.css';

const NAV = [
  { to: '/', label: 'Dashboard', icon: '▣', section: 'Main' },
  { to: '/requests', label: 'Service Requests', icon: '📋', section: null },
  { to: '/mechanics', label: 'Mechanics', icon: '👨‍🔧', section: null },
  { to: '/customers', label: 'Customers', icon: '👥', section: null },
  { to: '/reports', label: 'Reports', icon: '📈', section: 'Analytics' },
  { to: '/notifications', label: 'Notifications', icon: '🔔', section: null },
  { to: '/settings', label: 'Settings', icon: '⚙️', section: 'System' },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const { items: notifications } = useSelector((s) => s.notifications);
  const { items: requests } = useSelector((s) => s.requests);

  const unreadNotifs = notifications.filter((n) => !n.isRead).length;
  const pendingReqs = requests.filter((r) => r.status === 'Pending').length;

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  let lastSection = null;

  return (
    <nav className="sidebar">
      <div className="sidebar-top-line" />

      <div className="logo">
        <div className="logo-icon">🔧</div>
        <div className="logo-text">
          Auto<span>Serve</span> Pro
        </div>
      </div>

      <div className="nav-links">
        {NAV.map((item) => {
          const showSection = item.section && item.section !== lastSection;
          if (item.section) lastSection = item.section;
          return (
            <React.Fragment key={item.to}>
              {showSection && (
                <div className="nav-section">{item.section}</div>
              )}
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-item${isActive ? ' active' : ''}`
                }
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.to === '/notifications' && unreadNotifs > 0 && (
                  <span className="nav-badge">{unreadNotifs}</span>
                )}
                {item.to === '/requests' && pendingReqs > 0 && (
                  <span className="nav-badge amber">{pendingReqs}</span>
                )}
              </NavLink>
            </React.Fragment>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <div className="user-card" onClick={handleLogout} title="Click to logout">
          <div className="user-avatar">
            {user ? getInitials(user.name) : 'AP'}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || 'Aditya Pratap'}</div>
            <div className="user-role">{user?.role || 'Admin'}</div>
          </div>
          <div className="online-indicator" />
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
