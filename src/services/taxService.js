// src/services/taxService.js
function calculateTax(income = 0, deductions = 0) {
  const gross = Number(income) || 0;
  const ded = Number(deductions) || 0;
  const taxable = Math.max(0, gross - ded);

  // Example slabs - change to your country/regime as needed
  const slabs = [
    { upto: 10000, rate: 0.00 },
    { upto: 50000, rate: 0.10 },
    { upto: 100000, rate: 0.20 },
    { upto: Infinity, rate: 0.30 },
  ];

  let remaining = taxable;
  let prevLimit = 0;
  let totalTax = 0;
  const breakdown = [];

  for (const slab of slabs) {
    const slabCap = slab.upto === Infinity ? Infinity : slab.upto;
    // amount falling into this slab
    const slabAmount = Math.max(0, Math.min(remaining, slabCap - prevLimit));
    const slabTax = slabAmount * slab.rate;

    if (slabAmount > 0) {
      breakdown.push({
        from: prevLimit + 1,
        to: slabCap === Infinity ? '∞' : slabCap,
        amount: Number(slabAmount.toFixed(2)),
        rate: slab.rate,
        tax: Number(slabTax.toFixed(2))
      });
      totalTax += slabTax;
      remaining -= slabAmount;
    }
    prevLimit = slabCap;
    if (remaining <= 0) break;
  }

  return {
    gross: Number(gross.toFixed(2)),
    deductions: Number(ded.toFixed(2)),
    taxable: Number(taxable.toFixed(2)),
    tax: Number(totalTax.toFixed(2)),
    breakdown
  };
}

module.exports = { calculateTax };
