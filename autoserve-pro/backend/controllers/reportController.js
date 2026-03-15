const ServiceRequest = require('../models/ServiceRequest');
const Mechanic = require('../models/Mechanic');
const Customer = require('../models/Customer');

const getSummary = async (req, res) => {
  try {
    const totalRequests = await ServiceRequest.countDocuments();
    const pending = await ServiceRequest.countDocuments({ status: 'Pending' });
    const inProgress = await ServiceRequest.countDocuments({ status: 'In Progress' });
    const completed = await ServiceRequest.countDocuments({ status: 'Done' });
    const totalMechanics = await Mechanic.countDocuments();
    const freeMechanics = await Mechanic.countDocuments({ status: 'Free' });
    const totalCustomers = await Customer.countDocuments();

    res.json({
      totalRequests,
      pending,
      inProgress,
      completed,
      totalMechanics,
      freeMechanics,
      totalCustomers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getSummary };
