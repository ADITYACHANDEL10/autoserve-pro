import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCustomers, createCustomer, deleteCustomer } from '../../store/slices/customerSlice';
import Modal from '../common/Modal';
import { getInitials, getAvColor, formatDate } from '../../utils/helpers';
import './Customers.css';

const Customers = ({ showToast }) => {
  const dispatch = useDispatch();
  const { items: customers, loading } = useSelector((s) => s.customers);
  const [showNew, setShowNew]   = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch]     = useState('');
  const [form, setForm]         = useState({ name: '', phone: '', email: '', vehicle: '', regNumber: '' });

  useEffect(() => { dispatch(fetchCustomers()); }, [dispatch]);

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return !q || c.name?.toLowerCase().includes(q) || c.phone?.includes(q) || c.vehicle?.toLowerCase().includes(q);
  });

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { showToast('Name and phone required', 'error'); return; }
    setSubmitting(true);
    try {
      await dispatch(createCustomer(form)).unwrap();
      showToast(`${form.name} added`, 'success');
      setShowNew(false);
      setForm({ name: '', phone: '', email: '', vehicle: '', regNumber: '' });
    } catch (err) { showToast(err || 'Failed', 'error'); }
    setSubmitting(false);
  };

  const handleDelete = async (id, name) => {
    try {
      await dispatch(deleteCustomer(id)).unwrap();
      showToast(`${name} removed`, 'info');
    } catch { showToast('Failed to remove', 'error'); }
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 20 }}>
        <div style={{ display:'flex', gap: 10 }}>
          <input
            className="form-input" style={{ width: 220, padding: '8px 14px' }}
            placeholder="Search customers…"
            value={search} onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}>
          + Add Customer
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner" />Loading…</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">👥</div><div className="empty-text">No customers found</div></div>
      ) : (
        <div className="customer-grid">
          {filtered.map((c, i) => (
            <div className="customer-card" key={c._id}>
              <div className="customer-card-top">
                <div className={`av av-lg ${getAvColor(c.name)}`}>{getInitials(c.name)}</div>
                <div>
                  <div className="customer-name">{c.name}</div>
                  <div className="customer-phone">{c.phone}</div>
                </div>
              </div>
              {c.email && <div className="customer-email">{c.email}</div>}
              {c.vehicle && <div className="customer-vehicle">🚗 {c.vehicle}</div>}
              {c.regNumber && <div className="customer-reg">{c.regNumber}</div>}
              <div className="customer-footer">
                <div className="customer-stat">
                  <span>Total visits</span>
                  <strong>{c.totalVisits}</strong>
                </div>
                <div className="customer-since">
                  Since {formatDate(c.createdAt)}
                </div>
              </div>
              <button
                className="btn btn-danger btn-sm"
                style={{ marginTop: 12, width: '100%', justifyContent: 'center' }}
                onClick={() => handleDelete(c._id, c.name)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showNew} onClose={() => setShowNew(false)} title="Add Customer"
        footer={<>
          <button className="btn btn-ghost" onClick={() => setShowNew(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleCreate} disabled={submitting}>
            {submitting ? 'Adding…' : 'Add Customer'}
          </button>
        </>}
      >
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" />
          </div>
          <div className="form-group">
            <label className="form-label">Phone *</label>
            <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 XXXXX" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="email@example.com" />
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Vehicle</label>
            <input className="form-input" value={form.vehicle} onChange={e => setForm({...form, vehicle: e.target.value})} placeholder="Honda City 2022" />
          </div>
          <div className="form-group">
            <label className="form-label">Reg. Number</label>
            <input className="form-input" value={form.regNumber} onChange={e => setForm({...form, regNumber: e.target.value})} placeholder="UP 78 AB 1234" />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Customers;
