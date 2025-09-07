const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const taxController = require('../controllers/taxController');

router.post('/calculate', auth, [
  body('income').isNumeric(),
  body('deductions').optional().isNumeric()
], taxController.calculateAndOptionallySave);

module.exports = router;
