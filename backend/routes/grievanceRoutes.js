const express = require('express');
const {
  createGrievance,
  getGrievances,
  getGrievance,
  updateGrievance,
  deleteGrievance,
  searchGrievances
} = require('../controllers/grievanceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Search route must come before /:id route
router.get('/search', protect, searchGrievances);

router.route('/')
  .get(protect, getGrievances)
  .post(protect, createGrievance);

router.route('/:id')
  .get(protect, getGrievance)
  .put(protect, updateGrievance)
  .delete(protect, deleteGrievance);

module.exports = router;
