const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String },
    specialization: { type: String, required: true },
    experience: { type: Number, default: 0 },
    certification: { type: String },
    status: { type: String, enum: ['Free', 'Busy', 'Off'], default: 'Free' },
    rating: { type: Number, default: 4.5 },
    completedJobs: { type: Number, default: 0 },
    activeJobs: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Mechanic', mechanicSchema);
