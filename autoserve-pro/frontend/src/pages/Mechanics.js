import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMechanics, createMechanic, updateMechanic, deleteMechanic } from '../../store/slices/mechanicSlice';
import Modal from '../common/Modal';
import { getInitials, getAvColor } from '../../utils/helpers';
import './Mechanics.css';

const SPECS = ['Engine & Transmission','Electrical Systems','Brakes & Suspension','AC & HVAC','Tyres & Alignment','General Maintenance'];

const Mechanics = ({ showToast }) => {
  const dispatch = useDispatch();
  const { items: mechanics, loading } = useSelector((s) => s.mechanics);
  const [showNew, setShowNew]   = useState(false);
  const [editMech, setEditMech] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const emptyForm = { name: '', phone: '', specialization: SPECS[0], experience: '', certification: '', status: 'Free' };
  const [form, setForm] = useState(emptyForm);

  useEffect(() => { dispatch(fetchMechanics()); }, [dispatch]);

  const openEdit = (m) => { setEditMech(m); setForm({ name: m.name, phone: m.phone || '', specialization: m.specialization, experience: m.experience, certification: m.certification || '', status: m.status }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name) { showToast('Name is required', 'error'); return; }
    setSubmitting(true);
    try {
      if (editMech) {
        await dispatch(updateMechanic({ id: editMech._id, payload: { ...form, experience: Number(form.experience) } })).unwrap();
        showToast(`${form.name} updated`, 'success');
        setEditMech(null);
      } else {
        await dispatch(createMechanic({ ...form, experience: Number(form.experience) || 0 })).unwrap();
        showToast(`${form.name} added to team`, 'success');
        setShowNew(false);
      }
      setForm(emptyForm);
    } catch (err) { showToast(err || 'Failed', 'error'); }
    setSubmitting(false);
  };

  const handleDelete = async (id, name) => {
    try {
      await dispatch(deleteMechanic(id)).unwrap();
      showToast(`${name} removed`, 'info');
      setEditMech(null);
    } catch { showToast('Failed to remove', 'error'); }
  };

  const ModalForm = (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" />
        </div>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 XXXXX" />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Specialization *</label>
        <select className="form-select" value={form.specialization} onChange={e => setForm({...form, specialization: e.target.value})}>
          {SPECS.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Experience (years)</label>
          <input className="form-input" type="number" min="0" value={form.experience} onChange={e => setForm({...form, experience: e.target.value})} placeholder="3" />
        </div>
        <div className="form-group">
          <label className="form-label">Certification</label>
          <input className="form-input" value={form.certification} onChange={e => setForm({...form, certification: e.target.value})} placeholder="ASE Certified" />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Status</label>
        <select className="form-select" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
          {['Free','Busy','Off'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
    </form>
  );

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 20 }}>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          {mechanics.filter(m => m.status === 'Free').length} of {mechanics.length} mechanics available
        </div>
        <button className="btn btn-primary" onClick={() => { setForm(emptyForm); setShowNew(true); }}>
          + Add Mechanic
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner" />Loading…</div>
      ) : mechanics.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">👨‍🔧</div><div className="empty-text">No mechanics added yet</div></div>
      ) : (
        <div className="mech-grid">
          {mechanics.map((m, i) => (
            <div
              key={m._id}
              className={`mech-card ${m.status.toLowerCase()}`}
              onClick={() => openEdit(m)}
            >
              <div className={`av av-lg ${getAvColor(m.name)}`}>{getInitials(m.name)}</div>
              <div className="mech-name">{m.name}</div>
              <div className="mech-spec">{m.specialization}</div>
              <div style={{ marginBottom: 14 }}>
                <span className={`badge badge-${m.status.toLowerCase()}`}>{m.status}</span>
              </div>
              <div className="mech-stats">
                <div className="mech-stat"><strong>{m.activeJobs}</strong>Active</div>
                <div className="mech-stat"><strong>{m.rating}</strong>Rating</div>
                <div className="mech-stat"><strong>{m.completedJobs}</strong>Done</div>
              </div>
              <div style={{ marginTop: 12 }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--text-muted)', marginBottom:4 }}>
                  <span>{m.certification || 'Certified'}</span>
                  <span>{m.experience}y exp</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${m.status === 'Free' ? 'progress-green' : 'progress-amber'}`}
                    style={{ width: `${Math.min(100, (m.activeJobs || 0) * 33 + 20)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      <Modal isOpen={showNew} onClose={() => setShowNew(false)} title="Add Mechanic"
        footer={<>
          <button className="btn btn-ghost" onClick={() => setShowNew(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Adding…' : 'Add Mechanic'}
          </button>
        </>}
      >{ModalForm}</Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editMech} onClose={() => setEditMech(null)} title={`Edit — ${editMech?.name}`}
        footer={<>
          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(editMech._id, editMech.name)}>Remove</button>
          <button className="btn btn-ghost" onClick={() => setEditMech(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Saving…' : 'Save Changes'}
          </button>
        </>}
      >{ModalForm}</Modal>
    </div>
  );
};

export default Mechanics;
