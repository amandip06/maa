const router = require('express').Router();
const { Review } = require('../models');
const auth = require('../middleware/auth');

// GET approved reviews (public)
router.get('/', async (req, res) => {
  try {
    const { limit, all } = req.query;
    const filter = { isApproved: true };
    let query = Review.find(filter).sort({ createdAt: -1 });
    if (!all && limit) query = query.limit(parseInt(limit));
    const reviews = await query;
    const total = await Review.countDocuments(filter);
    res.json({ success: true, data: reviews, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET all reviews (admin)
router.get('/admin/all', auth, async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST submit review (public)
router.post('/', async (req, res) => {
  try {
    const { customerName, rating, message } = req.body;
    if (!customerName || !rating || !message)
      return res.status(400).json({ success: false, message: 'All fields required' });
    const review = await Review.create({ customerName, rating, message });
    res.status(201).json({ success: true, data: review, message: 'Review submitted for moderation' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update review (admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE review (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
