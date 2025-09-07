const { validationResult } = require('express-validator');
const { calculateTax } = require('../services/taxService');
const db = require('../db');

exports.calculateAndOptionallySave = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { income, deductions, save } = req.body; // save: boolean to store report
    const result = calculateTax(income, deductions);

    if (save) {
      const { rows } = await db.query(
        'INSERT INTO tax_reports (user_id, income, deductions, tax, details) VALUES ($1,$2,$3,$4,$5) RETURNING id, created_at',
        [req.user.id, result.gross, result.deductions, result.tax, JSON.stringify(result.breakdown)]
      );
      result.reportId = rows[0].id;
      result.createdAt = rows[0].created_at;
    }

    res.json(result);
  } catch (err) {
    next(err);
  }
};
