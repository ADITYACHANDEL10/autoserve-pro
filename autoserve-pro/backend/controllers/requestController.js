const ServiceRequest = require('../models/ServiceRequest');
const Notification = require('../models/Notification');

const getAll = async (req, res) => {
  try {
    const requests = await ServiceRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getOne = async (req, res) => {
  try {
    const request = await ServiceRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const request = await ServiceRequest.create(req.body);

    const notification = await Notification.create({
      message: `New request from ${request.customerName} — ${request.serviceType}`,
      type: 'request',
      relatedId: request._id,
    });

    req.io.to('dashboard').emit('request:new', request);
    req.io.to('dashboard').emit('notification:new', notification);

    res.status(201).json(request);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const request = await ServiceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!request) return res.status(404).json({ message: 'Request not found' });

    req.io.to('dashboard').emit('request:updated', request);
    res.json(request);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await ServiceRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!request) return res.status(404).json({ message: 'Request not found' });

    const notification = await Notification.create({
      message: `Request #${request._id.toString().slice(-6).toUpperCase()} status → ${status}`,
      type: status === 'Done' ? 'done' : 'update',
      relatedId: request._id,
    });

    req.io.to('dashboard').emit('request:updated', request);
    req.io.to('dashboard').emit('notification:new', notification);

    res.json(request);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await ServiceRequest.findByIdAndDelete(req.params.id);
    req.io.to('dashboard').emit('request:deleted', { id: req.params.id });
    res.json({ message: 'Request deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, getOne, create, update, updateStatus, remove };
