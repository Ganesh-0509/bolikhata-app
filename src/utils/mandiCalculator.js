/**
 * APMC Mandi Calculator
 * Implements Bureau of Indian Standards (BIS IS-16186) compliant calculations
 */

// Bag weight standards (in kg)
export const BAG_WEIGHTS = {
  katta: 50,    // Standard 50kg bag
  bora: 100,    // Large 100kg bag
  crate: 20     // Small 20kg crate
};

// BIS IS-16186 Standard: Jute bag tare weight
export const BIS_TARE_WEIGHT_PER_BAG = 0.58; // kg

// MSP (Minimum Support Price) 2024-25 (in ₹ per quintal)
export const MSP_PRICES = {
  'desi chana': 5440,
  'kabuli chana': 5440,
  'wheat': 2275,
  'rice': 2300,
  'barley': 1850,
  'mustard': 5650
};

/**
 * Calculate complete transaction values
 * @param {object} data - Transaction data from parser
 * @returns {object} Calculated values with breakdown
 */
export function calculateTransaction(data) {
  const {
    bagCount,
    bagType = 'katta',
    katotiPerBag = 0,
    ratePerQuintal,
    cropVariety,
    cashAdvance = 0
  } = data;

  // Step 1: Calculate gross weight
  const bagWeightKg = BAG_WEIGHTS[bagType] || BAG_WEIGHTS.katta;
  const grossWeightKg = bagCount * bagWeightKg;

  // Step 2: Calculate tare weight (BIS standard)
  const tareWeightKg = bagCount * BIS_TARE_WEIGHT_PER_BAG;

  // Step 3: Calculate total katoti (moisture deduction)
  const totalKatotiKg = bagCount * katotiPerBag;

  // Step 4: Calculate net weight
  const netWeightKg = grossWeightKg - tareWeightKg - totalKatotiKg;

  // Step 5: Convert to quintals (1 quintal = 100 kg)
  const netWeightQuintals = netWeightKg / 100;

  // Step 6: Calculate gross value
  const grossValue = netWeightQuintals * ratePerQuintal;

  // Step 7: Calculate APMC cess (2% of gross value)
  const apmcCess = grossValue * 0.02;

  // Step 8: Calculate agent commission (dami - typically 1.5%)
  const agentCommission = grossValue * 0.015;

  // Step 9: Calculate net payable to farmer
  const netPayable = grossValue - apmcCess - agentCommission - cashAdvance;

  // Step 10: Validation checks
  const warnings = [];
  const errors = [];

  // Check if net weight is positive
  if (netWeightKg <= 0) {
    errors.push('Net weight is zero or negative - invalid transaction');
  }

  // Check for excessive katoti (fraud detection)
  if (katotiPerBag > 3) {
    warnings.push(`⚠️ FRAUD ALERT: Excessive katoti (${katotiPerBag}kg per bag exceeds 3kg limit)`);
  }

  // Check MSP violation
  const msp = MSP_PRICES[cropVariety.toLowerCase()] || 0;
  if (msp > 0 && ratePerQuintal < msp) {
    warnings.push(`⚠️ Below MSP: Rate ₹${ratePerQuintal} < MSP ₹${msp}/quintal`);
  }

  // Check net weight vs gross weight (should be less)
  if (netWeightKg > grossWeightKg) {
    errors.push('Physical impossibility: Net weight exceeds gross weight');
  }

  // Check if katoti percentage is too high
  const katotiPercentage = (totalKatotiKg / grossWeightKg) * 100;
  if (katotiPercentage > 10) {
    warnings.push(`⚠️ Katoti is ${katotiPercentage.toFixed(1)}% of gross weight (>10% suspicious)`);
  }

  return {
    success: errors.length === 0,
    errors,
    warnings,
    breakdown: {
      grossWeightKg: grossWeightKg.toFixed(2),
      tareWeightKg: tareWeightKg.toFixed(2),
      totalKatotiKg: totalKatotiKg.toFixed(2),
      netWeightKg: netWeightKg.toFixed(2),
      netWeightQuintals: netWeightQuintals.toFixed(3),
      grossValue: grossValue.toFixed(2),
      apmcCess: apmcCess.toFixed(2),
      agentCommission: agentCommission.toFixed(2),
      cashAdvance: cashAdvance.toFixed(2),
      netPayable: netPayable.toFixed(2),
      katotiPercentage: katotiPercentage.toFixed(2),
      ratePerQuintal: ratePerQuintal,
      msp: msp || 'N/A'
    }
  };
}

/**
 * Format currency in Indian notation (lakhs, crores)
 * @param {number} amount - Amount in rupees
 * @returns {string} Formatted string
 */
export function formatIndianCurrency(amount) {
  const absAmount = Math.abs(amount);

  if (absAmount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (absAmount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  } else if (absAmount >= 1000) {
    return `₹${(amount / 1000).toFixed(2)} K`;
  } else {
    return `₹${amount.toFixed(2)}`;
  }
}

/**
 * Generate WhatsApp receipt text
 * @param {object} data - Transaction data
 * @param {object} calculations - Calculation results
 * @returns {string} WhatsApp-formatted receipt
 */
export function generateReceipt(data, calculations) {
  const { breakdown } = calculations;
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  return `
🧾 *BOLIKHATA RECEIPT*
━━━━━━━━━━━━━━━━━━━━━

📅 Date: ${timestamp}
🏷️ Lot: ${data.lotNumber}

👨‍🌾 *FARMER DETAILS*
Name: ${data.farmerName}
Crop: ${data.cropVariety}

📦 *WEIGHT DETAILS*
Bags: ${data.bagCount} ${data.bagType}
Gross: ${breakdown.grossWeightKg} kg
Tare: -${breakdown.tareWeightKg} kg (BIS)
Katoti: -${breakdown.totalKatotiKg} kg
*Net: ${breakdown.netWeightKg} kg (${breakdown.netWeightQuintals} qtl)*

💰 *PAYMENT DETAILS*
Rate: ₹${breakdown.ratePerQuintal}/qtl
Gross Value: ₹${Number(breakdown.grossValue).toLocaleString('en-IN')}
APMC Cess: -₹${Number(breakdown.apmcCess).toLocaleString('en-IN')}
Commission: -₹${Number(breakdown.agentCommission).toLocaleString('en-IN')}
${data.cashAdvance > 0 ? `Cash Advance: -₹${data.cashAdvance.toLocaleString('en-IN')}` : ''}

✅ *NET PAYABLE: ₹${Number(breakdown.netPayable).toLocaleString('en-IN')}*

🛒 Buyer: ${data.buyerName}

━━━━━━━━━━━━━━━━━━━━━
Powered by BoliKhata
Voice-First Mandi Accounting
  `.trim();
}

/**
 * Calculate running totals for multiple transactions
 * @param {array} transactions - Array of transactions
 * @returns {object} Aggregate statistics
 */
export function calculateAggregateStats(transactions) {
  if (!transactions || transactions.length === 0) {
    return {
      totalLots: 0,
      totalBags: 0,
      totalNetWeight: 0,
      totalGrossValue: 0,
      totalNetPayable: 0,
      avgRatePerQuintal: 0
    };
  }

  const totals = transactions.reduce((acc, tx) => {
    const calc = calculateTransaction(tx.data);
    if (calc.success) {
      acc.totalLots += 1;
      acc.totalBags += tx.data.bagCount;
      acc.totalNetWeight += parseFloat(calc.breakdown.netWeightKg);
      acc.totalGrossValue += parseFloat(calc.breakdown.grossValue);
      acc.totalNetPayable += parseFloat(calc.breakdown.netPayable);
      acc.rateSum += tx.data.ratePerQuintal;
    }
    return acc;
  }, {
    totalLots: 0,
    totalBags: 0,
    totalNetWeight: 0,
    totalGrossValue: 0,
    totalNetPayable: 0,
    rateSum: 0
  });

  return {
    ...totals,
    totalNetWeight: totals.totalNetWeight.toFixed(2),
    totalGrossValue: totals.totalGrossValue.toFixed(2),
    totalNetPayable: totals.totalNetPayable.toFixed(2),
    avgRatePerQuintal: transactions.length > 0 ? (totals.rateSum / transactions.length).toFixed(2) : 0
  };
}
