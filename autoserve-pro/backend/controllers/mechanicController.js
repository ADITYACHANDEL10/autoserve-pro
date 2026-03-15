const Mechanic = require('../models/Mechanic');

const getAll = async (req, res) => {
  try {
    const mechanics = await Mechanic.find().sort({ createdAt: -1 });
    res.json(mechanics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const mechanic = await Mechanic.create(req.body);
    req.io.to('dashboard').emit('mechanic:new', mechanic);
    res.status(201).json(mechanic);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const mechanic = await Mechanic.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!mechanic) return res.status(404).json({ message: 'Mechanic not found' });
    req.io.to('dashboard').emit('mechanic:status', mechanic);
    res.json(mechanic);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await Mechanic.findByIdAndDelete(req.params.id);
    res.json({ message: 'Mechanic removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, update, remove };
