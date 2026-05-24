// stats.js
const statsRouter = require('express').Router();
const { Stats } = require('../models');
const auth = require('../middleware/auth');

statsRouter.get('/', async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) stats = await Stats.create({});
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

statsRouter.put('/', auth, async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) stats = new Stats();
    Object.assign(stats, req.body);
    await stats.save();
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = statsRouter;
