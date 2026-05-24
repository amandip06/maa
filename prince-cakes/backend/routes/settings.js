const router = require('express').Router();
const { Settings } = require('../models');
const auth = require('../middleware/auth');

router.get('/:key', async (req, res) => {
  try {
    const setting = await Settings.findOne({ key: req.params.key });
    res.json({ success: true, data: setting?.value ?? null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:key', auth, async (req, res) => {
  try {
    const setting = await Settings.findOneAndUpdate(
      { key: req.params.key },
      { value: req.body.value },
      { upsert: true, new: true }
    );
    res.json({ success: true, data: setting });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
