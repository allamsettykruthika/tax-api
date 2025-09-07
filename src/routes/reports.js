const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const reportController = require('../controllers/reportController');

router.get('/:id/pdf', auth, reportController.downloadPdf);

module.exports = router;
