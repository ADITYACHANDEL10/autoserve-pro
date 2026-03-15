import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRequests, createRequest, updateRequestStatus, deleteRequest,
} from '../../store/slices/requestSlice';
import { fetchMechanics } from '../../store/slices/mechanicSlice';
import Modal from '../common/Modal';
import {
  getBadgeClass, getInitials, getAvColor,
  getPriorityClass, getPriorityIcon, STATUS_ORDER, formatTime,
} from '../../utils/helpers';
import './Requests.css';

const FILTERS = ['All', 'Pending', 'In Progress', 'Review', 'Done', 'Cancelled'];

const Requests = ({ showToast }) => {
  const dispatch = useDispatch();
  const { items: requests, loading } = useSelector((s) => s.requests);
  const { items: mechanics } = useSelector((s) => s.mechanics);

  const [filter, setFilter]       = useState('All');
  const [search, setSearch]       = useState('');
  const [showNew, setShowNew]     = useState(false);
  const [viewReq, setViewReq]     = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    customerName: '', phone: '', vehicle: '', regNumber: '',
    serviceType: '', priority: 'Normal', assignedMechanicName: '',
    estimatedCost: '', notes: '',
  });

  useEffect(() => {
    dispatch(fetchRequests());
    dispatch(fetchMechanics());
  }, [dispatch]);

  const filtered = requests.filter((r) => {
    const matchFilter = filter === 'All' || r.status === filter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      r.customerName?.toLowerCase().includes(q) ||
      r.serviceType?.toLowerCase().includes(q) ||
      r.vehicle?.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.customerName || !form.vehicle || !form.serviceType) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    setSubmitting(true);
    try {
      // customerId placeholder — real app would look up/create customer
      await dispatch(createRequest({ ...form, customerId: '000000000000000000000000', estimatedCost: Number(form.estimatedCost) || 0 })).unwrap();
      showToast(`Request created for ${form.customerName}`, 'success');
      setShowNew(false);
      setForm({ customerName: '', phone: '', vehicle: '', regNumber: '', serviceType: '', priority: 'Normal', assignedMechanicName: '', estimatedCost: '', notes: '' });
    } catch (err) {
      showToast(err || 'Failed to create request', 'error');
    }
    setSubmitting(false);
  };

  const handleAdvance = async (req) => {
    const idx = STATUS_ORDER.indexOf(req.status);
    if (idx < STATUS_ORDER.length - 1) {
      const newStatus = STATUS_ORDER[idx + 1];
      try {
        await dispatch(updateRequestStatus({ id: req._id, status: newStatus })).unwrap();
        showToast(`Status → ${newStatus}`, 'success');
        setViewReq(null);
      } catch { showToast('Failed to update status', 'error'); }
    }
  };

  const handleCancel = async (req) => {
    try {
      await dispatch(updateRequestStatus({ id: req._id, status: 'Cancelled' })).unwrap();
      showToast('Request cancelled', 'info');
      setViewReq(null);
    } catch { showToast('Failed to cancel', 'error'); }
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteRequest(id)).unwrap();
      showToast('Request deleted', 'info');
      setViewReq(null);
    } catch { showToast('Failed to delete', 'error'); }
  };

  return (
    <div className="requests-page">
      {/* Toolbar */}
      <div className="req-toolbar">
        <div className="filter-tabs">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilter(f)}
            >
              {f}
              {f !== 'All' && (
                <span className="filter-count">
                  {requests.filter((r) => r.status === f).length}
                </span>
              )}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="req-search">
            <input
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={() => setShowNew(true)}>
            + New Request
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            Service Requests
            <span className="req-count">{filtered.length}</span>
          </span>
          <div className="live-badge"><div className="live-dot" />Real-time</div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          {loading ? (
            <div className="loading-spinner"><div className="spinner" />Loading…</div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <div className="empty-text">No requests found</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Vehicle</th>
                  <th>Mechanic</th>
                  <th>Priority</th>
                  <th>Cost</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r._id}>
                    <td className="req-id">{r._id?.slice(-6).toUpperCase()}</td>
                    <td>
                      <div className="cell-with-av">
                        <div className={`av ${getAvColor(r.customerName)}`}>
                          {getInitials(r.customerName)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 500 }}>{r.customerName}</div>
                          <div className="text-muted text-xs">{r.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="service-cell">{r.serviceType}</td>
                    <td className="text-secondary text-sm">{r.vehicle}</td>
                    <td className="text-sm">{r.assignedMechanicName || 'Auto-assign'}</td>
                    <td>
                      <span className={`priority ${getPriorityClass(r.priority)}`}>
                        {getPriorityIcon(r.priority)} {r.priority}
                      </span>
                    </td>
                    <td className="cost-cell">
                      {r.estimatedCost ? `₹${r.estimatedCost.toLocaleString()}` : 'TBD'}
                    </td>
                    <td>
                      <span className={`badge ${getBadgeClass(r.status)}`}>{r.status}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => setViewReq(r)}>
                          View
                        </button>
                        {STATUS_ORDER.includes(r.status) && STATUS_ORDER.indexOf(r.status) < STATUS_ORDER.length - 1 && (
                          <button className="btn btn-ghost btn-sm" onClick={() => handleAdvance(r)}>
                            →
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* New Request Modal */}
      <Modal
        isOpen={showNew}
        onClose={() => setShowNew(false)}
        title="New Service Request"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setShowNew(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleCreate} disabled={submitting}>
              {submitting ? 'Creating…' : 'Create Request'}
            </button>
          </>
        }
      >
        <form onSubmit={handleCreate}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Customer Name *</label>
              <input className="form-input" value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                placeholder="Full name" />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX" />
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Vehicle *</label>
              <input className="form-input" value={form.vehicle}
                onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                placeholder="Honda City 2022" />
            </div>
            <div className="form-group">
              <label className="form-label">Reg. Number</label>
              <input className="form-input" value={form.regNumber}
                onChange={(e) => setForm({ ...form, regNumber: e.target.value })}
                placeholder="UP 78 AB 1234" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Service Type *</label>
            <select className="form-select" value={form.serviceType}
              onChange={(e) => setForm({ ...form, serviceType: e.target.value })}>
              <option value="">Select service…</option>
              {['Oil Change','Brake Inspection','AC Repair','Tyre Replacement','Full Service','Engine Diagnostic','Battery Replacement','Suspension Check','Wheel Alignment','Other'].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-select" value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {['Low','Normal','High','Urgent'].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Assign Mechanic</label>
              <select className="form-select" value={form.assignedMechanicName}
                onChange={(e) => setForm({ ...form, assignedMechanicName: e.target.value })}>
                <option value="">Auto-assign</option>
                {mechanics.filter(m => m.status !== 'Off').map(m => (
                  <option key={m._id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Estimated Cost (₹)</label>
              <input className="form-input" type="number" value={form.estimatedCost}
                onChange={(e) => setForm({ ...form, estimatedCost: e.target.value })}
                placeholder="2500" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-textarea" value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Describe the issue…" />
          </div>
        </form>
      </Modal>

      {/* View Request Modal */}
      {viewReq && (
        <Modal
          isOpen={!!viewReq}
          onClose={() => setViewReq(null)}
          title={`Request #${viewReq._id?.slice(-6).toUpperCase()} — ${viewReq.customerName}`}
          footer={
            <>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(viewReq._id)}>Delete</button>
              {viewReq.status !== 'Cancelled' && viewReq.status !== 'Done' && (
                <button className="btn btn-ghost btn-sm" onClick={() => handleCancel(viewReq)}>Cancel Request</button>
              )}
              {STATUS_ORDER.indexOf(viewReq.status) < STATUS_ORDER.length - 1 && (
                <button className="btn btn-primary" onClick={() => handleAdvance(viewReq)}>
                  Mark as {STATUS_ORDER[STATUS_ORDER.indexOf(viewReq.status) + 1]}
                </button>
              )}
            </>
          }
        >
          <div className="view-req-grid">
            {[
              ['Customer', viewReq.customerName],
              ['Phone', viewReq.phone || 'N/A'],
              ['Vehicle', viewReq.vehicle],
              ['Reg. Number', viewReq.regNumber || 'N/A'],
              ['Service', viewReq.serviceType],
              ['Mechanic', viewReq.assignedMechanicName || 'Auto-assign'],
              ['Priority', viewReq.priority],
              ['Est. Cost', viewReq.estimatedCost ? `₹${viewReq.estimatedCost.toLocaleString()}` : 'TBD'],
            ].map(([label, val]) => (
              <div key={label} className="view-req-field">
                <div className="form-label">{label}</div>
                <div className="view-req-val">{val}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <div className="form-label">Current Status</div>
            <div style={{ marginTop: 8 }}>
              <span className={`badge ${getBadgeClass(viewReq.status)}`} style={{ fontSize: 13, padding: '6px 14px' }}>
                {viewReq.status}
              </span>
            </div>
          </div>
          {viewReq.notes && (
            <div style={{ marginTop: 16 }}>
              <div className="form-label">Notes</div>
              <div className="view-req-notes">{viewReq.notes}</div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
};

export default Requests;
