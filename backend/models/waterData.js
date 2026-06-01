const mongoose = require('mongoose');

const waterDataSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  industryName: { type: String, required: true },
  companySize: { type: String, required: true },
  totalWaterConsumed: { type: Number, required: true },
  waterReused: { type: Number, required: true },
  wastewaterDischarge: { type: Number, required: true },
  reusePercentage: { type: Number },
  ctoLimit: { type: Number },
  ctoStatus: { type: String },
  riskLevel: { type: String },
  violations: [{ type: String }],
  aiPrediction: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('WaterData', waterDataSchema);