import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchNotifications,
  markNotifRead,
  markAllRead,
} from '../../store/slices/notificationSlice';
import { timeAgo } from '../../utils/helpers';
import './Notifications.css';

const TYPE_ICONS = {
  request: '🔔',
  done: '✅',
  review: '👁',
  payment: '💰',
  system: '⚡',
  update: '🔄',
};

const Notifications = ({ showToast }) => {
  const dispatch = useDispatch();
  const { items: notifications, loading } = useSelector((s) => s.notifications);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkRead = (id) => {
    dispatch(markNotifRead(id));
  };

  const handleMarkAll = async () => {
    await dispatch(markAllRead());
    showToast('All notifications marked as read', 'info');
  };

  return (
    <div>
      <div className="notif-toolbar">
        <div className="notif-summary">
          {unreadCount > 0 ? (
            <span className="unread-count">{unreadCount} unread</span>
          ) : (
            <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>All caught up</span>
          )}
        </div>
        {unreadCount > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={handleMarkAll}>
            Mark all read
          </button>
        )}
      </div>

      <div className="card">
        {loading ? (
          <div className="loading-spinner"><div className="spinner" />Loading…</div>
        ) : notifications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔔</div>
            <div className="empty-text">No notifications yet</div>
          </div>
        ) : (
          <div className="notif-list">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`notif-item ${!n.isRead ? 'unread' : ''}`}
                onClick={() => !n.isRead && handleMarkRead(n._id)}
              >
                <div className={`notif-unread-dot ${n.isRead ? 'read' : ''}`} />
                <div className="notif-icon-wrap">
                  {TYPE_ICONS[n.type] || '🔔'}
                </div>
                <div className="notif-content">
                  <div className="notif-message">{n.message}</div>
                  <div className="notif-time">{timeAgo(n.createdAt)}</div>
                </div>
                {!n.isRead && (
                  <div className="notif-new-badge">New</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
