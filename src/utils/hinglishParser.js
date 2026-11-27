// Hindi-English Number Dictionary
const HINDI_NUMBERS = {
  // 0-10
  'shunya': 0, 'zero': 0,
  'ek': 1, 'one': 1,
  'do': 2, 'dho': 2, 'two': 2,
  'teen': 3, 'tin': 3, 'three': 3,
  'char': 4, 'chaar': 4, 'four': 4,
  'paanch': 5, 'panch': 5, 'five': 5,
  'chhah': 6, 'chhe': 6, 'six': 6,
  'saat': 7, 'saath': 7, 'seven': 7,
  'aath': 8, 'eight': 8,
  'nau': 9, 'nau': 9, 'nine': 9,
  'das': 10, 'ten': 10,

  // 11-20
  'gyarah': 11, 'eleven': 11,
  'barah': 12, 'twelve': 12,
  'terah': 13, 'thirteen': 13,
  'chaudah': 14, 'fourteen': 14,
  'pandrah': 15, 'fifteen': 15,
  'solah': 16, 'sixteen': 16,
  'satrah': 17, 'seventeen': 17,
  'aathara': 18, 'atharah': 18, 'eighteen': 18,
  'unnis': 19, 'nineteen': 19,
  'bees': 20, 'biss': 20, 'twenty': 20,

  // 21-40
  'ikkees': 21, 'ikees': 21,
  'baees': 22, 'bais': 22,
  'tees': 30, 'thirty': 30,
  'chalis': 40, 'chaalis': 40, 'forty': 40,
  'pachaas': 50, 'pachhas': 50, 'fifty': 50,
  'saath': 60, 'sixty': 60,
  'sattar': 70, 'seventy': 70,
  'assi': 80, 'eighty': 80,
  'nabbe': 90, 'ninety': 90,

  // 100s
  'sau': 100, 'sow': 100, 'hundred': 100,
  'do sau': 200, 'dho sau': 200,
  'teen sau': 300, 'tin sau': 300,
  'char sau': 400, 'chaar sau': 400,
  'paanch sau': 500, 'panch sau': 500,

  // Complex numbers
  'baawan sau': 5200, 'bavan sau': 5200,
  'baawan sau assi': 5280, 'bavan sau assi': 5280,
  'pachaas sau': 5000, 'pachhas sau': 5000,

  // Thousands
  'hazaar': 1000, 'hazar': 1000, 'thousand': 1000,

  // Special
  'dedh': 1.5, 'dedh': 1.5, 'sawa': 1.25, 'dhai': 2.5, 'adha': 0.5
};

/**
 * Parse Hindi/English/Punjabi mixed speech into transaction data
 * @param {string} text - Raw transcript from voice input
 * @returns {object} Parsed transaction object
 */
export function parseTransaction(text) {
  if (!text || typeof text !== 'string') {
    return {
      success: false,
      error: 'Invalid input text',
      confidence: 0
    };
  }

  const lowerText = text.toLowerCase().trim();
  let confidence = 100;

  try {
    // Extract lot number
    const lotMatch = lowerText.match(/lot\s*(\d+)|लॉट\s*(\d+)/i);
    const lotNumber = lotMatch ? parseInt(lotMatch[1] || lotMatch[2]) : null;
    if (!lotNumber) confidence -= 10;

    // Extract farmer name
    const farmerMatch = lowerText.match(/(?:farmer|किसान|kisaan)\s+([a-z\s]+?)(?:,|desi|chana|wheat|गेहूं)/i);
    let farmerName = farmerMatch ? farmerMatch[1].trim() : null;

    // Alternative: name after lot number
    if (!farmerName) {
      const nameMatch = lowerText.match(/(?:lot\s*\d+[,\s]+)([a-z\s]+?)(?:,|desi|chana|wheat|गेहूं)/i);
      farmerName = nameMatch ? nameMatch[1].trim() : 'Unknown';
      if (farmerName === 'Unknown') confidence -= 10;
    }

    // Extract crop variety
    const cropPatterns = [
      /desi chana|desi gram|देसी चना/i,
      /kabuli chana|kabuli gram|काबुली चना/i,
      /wheat|गेहूं|gehun/i,
      /rice|चावल|chawal/i,
      /barley|जौ|jau/i,
      /mustard|सरसों|sarson/i
    ];

    let cropVariety = null;
    for (const pattern of cropPatterns) {
      const match = lowerText.match(pattern);
      if (match) {
        cropVariety = match[0];
        break;
      }
    }
    if (!cropVariety) {
      cropVariety = 'Desi Chana'; // default
      confidence -= 10;
    }

    // Extract bag count
    let bagCount = null;
    for (const [word, num] of Object.entries(HINDI_NUMBERS)) {
      const pattern = new RegExp(`${word}\\s*(?:katta|bags?|बोरी)`, 'i');
      if (pattern.test(lowerText)) {
        bagCount = num;
        break;
      }
    }

    // Fallback to digit
    if (!bagCount) {
      const bagMatch = lowerText.match(/(\d+)\s*(?:katta|bags?|बोरी)/i);
      bagCount = bagMatch ? parseInt(bagMatch[1]) : 40; // default
      if (!bagMatch) confidence -= 10;
    }

    // Extract bag type
    let bagType = 'katta'; // 50kg default
    if (/bora|बोरा|100/.test(lowerText)) bagType = 'bora';
    if (/crate|क्रेट|20/.test(lowerText)) bagType = 'crate';

    // Extract katoti (moisture deduction per bag)
    let katotiPerBag = 0;
    for (const [word, num] of Object.entries(HINDI_NUMBERS)) {
      const pattern = new RegExp(`${word}\\s*(?:kilo|kg)\\s*(?:katoti|कटौती|deduction)`, 'i');
      if (pattern.test(lowerText)) {
        katotiPerBag = num;
        break;
      }
    }

    // Fallback
    if (katotiPerBag === 0) {
      const katotiMatch = lowerText.match(/(\d+(?:\.\d+)?)\s*(?:kilo|kg)?\s*(?:katoti|कटौती)/i);
      katotiPerBag = katotiMatch ? parseFloat(katotiMatch[1]) : 0;
    }

    // Extract rate per quintal
    let ratePerQuintal = null;

    // Try complex Hindi numbers first (e.g., "baawan sau assi")
    for (const [phrase, num] of Object.entries(HINDI_NUMBERS)) {
      if (phrase.includes(' ') && lowerText.includes(phrase)) {
        ratePerQuintal = num;
        break;
      }
    }

    // Fallback to digit
    if (!ratePerQuintal) {
      const rateMatch = lowerText.match(/(?:rate|bhav|भाव|final|price)\s*(?:है)?\s*(\d+)/i);
      ratePerQuintal = rateMatch ? parseInt(rateMatch[1]) : 5280; // default MSP for chana
      if (!rateMatch) confidence -= 15;
    }

    // Extract buyer name
    const buyerMatch = lowerText.match(/(?:buyer|खरीदार|kharidaar)\s+([a-z\s]+?)(?:\.|$|,)/i);
    let buyerName = buyerMatch ? buyerMatch[1].trim() : 'Unknown Buyer';
    if (buyerName === 'Unknown Buyer') confidence -= 10;

    // Extract cash advance (optional)
    const cashMatch = lowerText.match(/(?:cash|advance|अग्रिम)\s*(\d+)/i);
    const cashAdvance = cashMatch ? parseInt(cashMatch[1]) : 0;

    return {
      success: true,
      confidence: Math.max(0, confidence),
      data: {
        lotNumber,
        farmerName,
        cropVariety,
        bagCount,
        bagType,
        katotiPerBag,
        ratePerQuintal,
        buyerName,
        cashAdvance,
        timestamp: new Date().toISOString()
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      confidence: 0
    };
  }
}

/**
 * Validate parsed transaction data
 * @param {object} data - Parsed transaction data
 * @returns {object} Validation result with warnings
 */
export function validateTransaction(data) {
  const warnings = [];
  const errors = [];

  // Validate bag count
  if (data.bagCount < 1) errors.push('Bag count must be at least 1');
  if (data.bagCount > 200) warnings.push('Very high bag count (>200)');

  // Validate katoti
  if (data.katotiPerBag < 0) errors.push('Katoti cannot be negative');
  if (data.katotiPerBag > 3) warnings.push('Excessive katoti (>3kg per bag) - possible fraud');
  if (data.katotiPerBag > 5) errors.push('Katoti exceeds physical limits (>5kg per bag)');

  // Validate rate
  if (data.ratePerQuintal < 0) errors.push('Rate cannot be negative');
  if (data.ratePerQuintal < 4000 && data.cropVariety.includes('chana')) {
    warnings.push('Rate below MSP for Chana (₹5440/quintal 2024-25)');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Example preset transactions for demo mode
 */
export const PRESET_TRANSACTIONS = [
  {
    text: "Lot 34, Rameshwar Singh, desi chana, chalis katta, do kilo katoti, baawan sau assi, buyer Mahadev Traders",
    expected: {
      lotNumber: 34,
      farmerName: "Rameshwar Singh",
      cropVariety: "desi chana",
      bagCount: 40,
      bagType: "katta",
      katotiPerBag: 2,
      ratePerQuintal: 5280,
      buyerName: "Mahadev Traders"
    }
  },
  {
    text: "Lot 15, Suresh Kumar, wheat, tees katta, dedh kilo katoti, char hazaar paanch sau, buyer Singh Brothers",
    expected: {
      lotNumber: 15,
      farmerName: "Suresh Kumar",
      cropVariety: "wheat",
      bagCount: 30,
      bagType: "katta",
      katotiPerBag: 1.5,
      ratePerQuintal: 4500,
      buyerName: "Singh Brothers"
    }
  },
  {
    text: "Lot 8, Harjit Singh, kabuli chana, bees katta, teen kilo katoti, pachaas sau, buyer Kumar Trading",
    expected: {
      lotNumber: 8,
      farmerName: "Harjit Singh",
      cropVariety: "kabuli chana",
      bagCount: 20,
      bagType: "katta",
      katotiPerBag: 3,
      ratePerQuintal: 5000,
      buyerName: "Kumar Trading"
    }
  }
];
