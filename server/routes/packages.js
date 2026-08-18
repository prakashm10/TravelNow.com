const express = require('express');
const Package = require('../models/Package');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/packages
// @desc    Get all packages
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { city, category, season } = req.query;

    // Build filter
    let filter = { isAvailable: true };

    if (city) {
      filter.city = { $regex: city, $options: 'i' };
    }

    if (category) {
      filter.category = category;
    }

    if (season) {
      filter.season = season;
    }

    const packages = await Package.find(filter);

    res.status(200).json({
      success: true,
      count: packages.length,
      data: packages,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/packages/:id
// @desc    Get single package by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);

    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.status(200).json({
      success: true,
      data: pkg,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/packages
// @desc    Create a new package (Admin only)
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const pkg = await Package.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Package created successfully',
      data: pkg,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/packages/:id
// @desc    Update package
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let pkg = await Package.findById(req.params.id);

    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Package updated successfully',
      data: pkg,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/packages/:id
// @desc    Delete package
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);

    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Package deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
