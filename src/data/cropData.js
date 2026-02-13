// src/data/cropData.js

// ======================
// Land Units Conversion
// ======================
export const units = {
  acre: 1,
  hectare: 2.47105,     // 1 hectare ≈ 2.471 acres
  bigha: 0.625,         // Common North/Central India (1 bigha ≈ 0.625 acre)
  decimal: 0.01         // 100 decimal = 1 acre
};

// ======================
// Crop Data (Seed + Fertilizer Recommendations)
// ======================
export const crops = [
  {
    name: 'Wheat',
    seedRate: 45, // kg/acre (average 40-50)
    fertilizers: { urea: 84, dap: 52, mop: 27 }, // kg/acre approx
    calendar: {
      sowing: 'October - December',
      firstIrrigation: '21 days after sowing',
      fertilizerSchedule: 'Basal: All DAP + MOP + half Urea; Top dress: Remaining Urea at 21 & 45 DAS',
      harvest: 'February - April'
    }
  },
  {
    name: 'Rice',
    seedRate: 9, // kg/acre transplanted
    fertilizers: { urea: 95, dap: 52, mop: 40 },
    calendar: {
      sowing: 'June - July (nursery)',
      firstIrrigation: 'After transplanting',
      fertilizerSchedule: 'Basal: All DAP + MOP + 1/3 Urea; Top: 1/3 at tillering, 1/3 at panicle',
      harvest: 'October - November'
    }
  },
  {
    name: 'Maize',
    seedRate: 8,
    fertilizers: { urea: 95, dap: 52, mop: 40 },
    calendar: {
      sowing: 'June - July',
      firstIrrigation: '10-15 DAS',
      fertilizerSchedule: 'Basal: DAP + MOP + 1/3 Urea; Top: at knee-high & tasseling',
      harvest: 'September - December'
    }
  },
  {
    name: 'Mustard',
    seedRate: 2,
    fertilizers: { urea: 70, dap: 35, mop: 17 },
    calendar: {
      sowing: 'October - November',
      firstIrrigation: '20-25 DAS',
      fertilizerSchedule: 'Basal: DAP + MOP + half Urea; Top: at 30-40 DAS',
      harvest: 'February - March'
    }
  },
  {
    name: 'Gram',
    seedRate: 26,
    fertilizers: { urea: 9, dap: 44, mop: 17 },
    calendar: {
      sowing: 'October - December',
      firstIrrigation: 'If dry, at 30 DAS',
      fertilizerSchedule: 'Mostly basal (low N needed)',
      harvest: 'February - April'
    }
  }
];

// ======================
// Fertilizer Types & Info (for FertilizerInfo component)
// ======================
export const fertilizerTypes = [
  {
    name: 'Urea',
    nutrient: 'Nitrogen (N) - 46%',
    type: 'Nitrogenous',
    waterSoluble: 'Yes (fully)',
    uses: 'पत्तियाँ और तना तेजी से बढ़ाने के लिए। सभी फसलों में सबसे ज्यादा इस्तेमाल।',
    bestForCrops: ['Wheat', 'Rice', 'Maize', 'Mustard'],
    application: 'Top dressing (बुवाई के बाद 2-3 बार)',
    notes: 'नीम कोटेड Urea इस्तेमाल करें – नुकसान कम, फायदा ज्यादा।'
  },
  {
    name: 'DAP (Diammonium Phosphate)',
    nutrient: 'N 18% + P 46%',
    type: 'Phosphatic + Nitrogen',
    waterSoluble: 'Partial (आंशिक)',
    uses: 'जड़ें मजबूत करने और शुरुआती विकास के लिए। बुवाई के समय जरूरी।',
    bestForCrops: ['Wheat', 'Rice', 'Maize', 'Gram', 'Mustard'],
    application: 'Basal (बुवाई के समय मिट्टी में मिलाएं)',
    notes: 'फास्फोरस की कमी वाली मिट्टी में बहुत फायदेमंद।'
  },
  {
    name: 'MOP (Muriate of Potash)',
    nutrient: 'Potash (K) - 60%',
    type: 'Potassic',
    waterSoluble: 'Yes (fully)',
    uses: 'दाना भरने, फसल की चमक, रोग प्रतिरोध और पानी संतुलन के लिए।',
    bestForCrops: ['Wheat', 'Rice', 'Maize', 'Mustard'],
    application: 'Basal + Top dressing',
    notes: 'क्लोराइड वाली मिट्टी में SOP बेहतर।'
  },
  {
    name: '19:19:19',
    nutrient: 'N 19% + P 19% + K 19%',
    type: 'Water Soluble Complex',
    waterSoluble: 'Yes (100%)',
    uses: 'सभी स्टेज में बैलेंस्ड ग्रोथ – पत्ती, फूल, फल सबके लिए।',
    bestForCrops: ['Vegetables', 'Fruits', 'Rice', 'Wheat', 'Maize'],
    application: 'Drip irrigation या Foliar spray',
    notes: 'ड्रिप में बहुत पॉपुलर – पानी बचाता है।'
  },
  {
    name: '12:61:0 (MAP)',
    nutrient: 'N 12% + P 61%',
    type: 'Water Soluble',
    waterSoluble: 'Yes (100%)',
    uses: 'जड़ विकास और शुरुआती ग्रोथ के लिए।',
    bestForCrops: ['Rice', 'Maize', 'Vegetables'],
    application: 'Drip / Spray',
    notes: 'फास्फोरस ज्यादा चाहिए तो इस्तेमाल करें।'
  },
  {
    name: '00:52:34 (MKP)',
    nutrient: 'P 52% + K 34%',
    type: 'Water Soluble',
    waterSoluble: 'Yes (100%)',
    uses: 'फूल-फल भरने और क्वालिटी बढ़ाने के लिए।',
    bestForCrops: ['Fruits', 'Vegetables', 'Mustard'],
    application: 'Foliar spray at flowering/fruiting',
    notes: 'दाने की चमक और वजन बढ़ाता है।'
  },
  {
    name: '13:00:45',
    nutrient: 'N 13% + K 45%',
    type: 'Water Soluble',
    waterSoluble: 'Yes (100%)',
    uses: 'फल-दाने की क्वालिटी और रंग के लिए।',
    bestForCrops: ['Fruits', 'Vegetables', 'Maize'],
    application: 'Drip / Spray',
    notes: 'फसल की maturity तेज करता है।'
  },
  {
    name: 'Zinc Sulphate',
    nutrient: 'Zinc (Zn) - 21%',
    type: 'Micronutrient',
    waterSoluble: 'Yes',
    uses: 'पत्तियों में पीला पड़ना ठीक करने के लिए।',
    bestForCrops: ['Rice', 'Wheat', 'Maize'],
    application: 'Seed treatment या Foliar spray',
    notes: 'Satna में गेहूं-धान में बहुत आम कमी।'
  }
];