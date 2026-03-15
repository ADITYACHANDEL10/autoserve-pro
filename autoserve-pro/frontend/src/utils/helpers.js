export const getInitials = (name = '') =>
  name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

const AV_COLORS = ['av-g', 'av-a', 'av-b', 'av-r', 'av-p'];
export const getAvColor = (name = '') =>
  AV_COLORS[name.charCodeAt(0) % AV_COLORS.length];

export const STATUS_ORDER = ['Pending', 'In Progress', 'Review', 'Done'];

export const getBadgeClass = (status) => {
  const map = {
    Pending: 'badge-pending',
    'In Progress': 'badge-progress',
    Review: 'badge-review',
    Done: 'badge-done',
    Cancelled: 'badge-cancelled',
  };
  return map[status] || 'badge-pending';
};

export const getPriorityIcon = (priority) => {
  const map = { High: '▲', Normal: '►', Urgent: '‼', Low: '▼' };
  return map[priority] || '►';
};

export const getPriorityClass = (priority) => {
  const map = { High: 'priority-high', Normal: 'priority-med', Urgent: 'priority-red', Low: 'priority-low' };
  return map[priority] || 'priority-med';
};

export const formatTime = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};
