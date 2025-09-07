const db = require('../db');
const PDFDocument = require('pdfkit');

exports.downloadPdf = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { rows } = await db.query('SELECT * FROM tax_reports WHERE id=$1 AND user_id=$2', [id, req.user.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Report not found' });

    const report = rows[0];
    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=tax_report_${id}.pdf`);

    doc.pipe(res);
    doc.fontSize(20).text('Tax Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Name: ${req.user.name}`);
    doc.text(`Email: ${req.user.email}`);
    doc.text(`Generated: ${new Date(report.created_at).toLocaleString()}`);
    doc.moveDown();
    doc.text(`Income: ${report.income}`);
    doc.text(`Deductions: ${report.deductions}`);
    doc.text(`Total Tax: ${report.tax}`);
    doc.moveDown();
    doc.text('Breakdown:');
    const breakdown = report.details || [];
    breakdown.forEach((b, i) => {
      doc.text(`${i+1}. ${b.from} - ${b.to}: ${b.amount} @ ${b.rate*100}% => Tax: ${b.tax}`);
    });
    doc.end();
  } catch (err) {
    next(err);
  }
};
