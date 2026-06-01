const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const axios = require('axios');
const WaterData = require('../models/waterData');

// Middleware - verify token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: '❌ No token provided!' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: '❌ Invalid token!' });
  }
};

// CTO Rules based on company size
const getCTORules = (companySize) => {
  const rules = {
    Small:  { waterLimit: 500,   minReuse: 20, dischargeLimit: 100 },
    Medium: { waterLimit: 2000,  minReuse: 30, dischargeLimit: 400 },
    Large:  { waterLimit: 10000, minReuse: 40, dischargeLimit: 1000 }
  };
  return rules[companySize];
};

// POST - Add water data
router.post('/add', verifyToken, async (req, res) => {
  try {
    const {
      industryName,
      companySize,
      totalWaterConsumed,
      waterReused,
      wastewaterDischarge
    } = req.body;

    // Get CTO rules
    const rules = getCTORules(companySize);

    // Calculate reuse percentage
    const reusePercentage = ((waterReused / totalWaterConsumed) * 100).toFixed(2);

    // Check violations
    const violations = [];
    if (totalWaterConsumed > rules.waterLimit)
      violations.push(`Water consumed ${totalWaterConsumed} KL exceeds limit of ${rules.waterLimit} KL`);
    if (reusePercentage < rules.minReuse)
      violations.push(`Reuse ${reusePercentage}% is below minimum ${rules.minReuse}%`);
    if (wastewaterDischarge > rules.dischargeLimit)
      violations.push(`Discharge ${wastewaterDischarge} KL exceeds limit of ${rules.dischargeLimit} KL`);

    // Determine risk level
    let riskLevel = 'SAFE';
    let ctoStatus = 'COMPLIANT';
    if (violations.length === 1) {
      riskLevel = 'WARNING';
      ctoStatus = 'WARNING';
    } else if (violations.length >= 2) {
      riskLevel = 'DANGER';
      ctoStatus = 'ILLEGAL';
    }

    // Call Real AI Model
    let aiPrediction = '';
    let aiSuggestion = '';
    try {
      const aiResponse = await axios.post('http://localhost:8000/predict', {
        companySize,
        totalWaterConsumed,
        waterReused,
        wastewaterDischarge
      });
      aiPrediction = aiResponse.data.aiMessage;
      aiSuggestion = aiResponse.data.suggestion;
      console.log('🤖 AI Prediction:', aiPrediction);
    } catch (aiError) {
      console.log('⚠️ AI Model not available');
      aiPrediction = riskLevel === 'SAFE'
        ? '✅ AI Analysis: Water usage pattern is healthy!'
        : riskLevel === 'WARNING'
        ? '⚠️ AI Analysis: Unusual water usage detected!'
        : '🚨 AI Analysis: Critical water misuse detected!';
    }

    const newData = new WaterData({
      userId: req.user.id,
      industryName,
      companySize,
      totalWaterConsumed,
      waterReused,
      wastewaterDischarge,
      reusePercentage,
      ctoLimit: rules.dischargeLimit,
      ctoStatus,
      riskLevel,
      violations,
      aiPrediction,
      aiSuggestion
    });

    await newData.save();

    res.status(201).json({
      message: '💧 Water data analyzed successfully!',
      reusePercentage: `${reusePercentage}%`,
      ctoStatus,
      riskLevel,
      violations,
      aiPrediction,
      aiSuggestion,
      rules
    });

  } catch (error) {
    console.log('❌ Error:', error.message);
    res.status(500).json({ message: '❌ Error saving data', error });
  }
});

// GET - Fetch own industry data
router.get('/mydata', verifyToken, async (req, res) => {
  try {
    const data = await WaterData.find({ userId: req.user.id }).sort({ date: -1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching data', error });
  }
});

// GET - Admin fetch all data
router.get('/all', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: '❌ Admin access only!' });
    }
    const data = await WaterData.find().sort({ date: -1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching data', error });
  }
});

module.exports = router;