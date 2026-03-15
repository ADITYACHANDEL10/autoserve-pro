const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    customerName: { type: String, required: true },
    phone: { type: String },
    vehicle: { type: String, required: true },
    regNumber: { type: String },
    serviceType: { type: String, required: true },
    priority: { type: String, enum: ['Low', 'Normal', 'High', 'Urgent'], default: 'Normal' },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Review', 'Done', 'Cancelled'],
      default: 'Pending',
    },
    assignedMechanic: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic' },
    assignedMechanicName: { type: String, default: 'Auto-assign' },
    estimatedCost: { type: Number, default: 0 },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
