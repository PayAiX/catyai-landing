// Datele paginii Profit Intelligence în limba cerută (i18n, 9.12.2026).
// Valorile numerice rămân cele din data.js; aici se traduc doar etichetele. Pentru `ro` se întorc
// exact exporturile din data.js, deci textul românesc nu se schimbă.
import {
  SCENARIO, WEEKS, WATERFALL, BELOW_CONTRIBUTION, VERDICT, CONFIDENCE, COST_BASIS, REASONS,
  CAPABILITIES, FAQ, PNL_ROWS, PNL_GAPS,
} from './data';

// Etichetele în engleză, în aceeași ordine ca listele din data.js.
const EN = {
  period: '30 days',
  weeks: ['W1', 'W2', 'W3', 'W4'],
  waterfall: [
    { label: 'Net revenue' },
    { label: 'Cost of goods sold (COGS)' },
    { label: 'Gross profit' },
    { label: 'Variable costs', note: 'shipping, payment fees, returns' },
    { label: 'Contribution before ads' },
    { label: 'Advertising spend' },
    { label: 'Contribution after ads' },
  ],
  below: ['Fixed costs', 'Net profit'],
  verdict: { ELIGIBLE: 'Eligible', PROVISIONAL: 'Provisionally eligible', HOLD: 'On hold', BLOCK: 'Blocked' },
  confidence: { HIGH: 'High', MEDIUM: 'Medium', LOW: 'Low', NONE: 'No data' },
  costBasis: { VERIFIED: 'verified', ESTIMATED: 'estimated', MISSING: 'missing' },
  reasons: {
    negative: 'Negative contribution before advertising',
    estimated: 'Cost estimated, not verified',
    missing: 'Purchase cost is missing',
    price: 'Price competitiveness not demonstrated',
  },
  capabilities: {
    product: {
      analyzes: 'Real products from your catalog, purchase-intent signals, demand and price competitiveness.',
      value: 'You know which products deserve attention and where your price is competitive, before spending budget.',
    },
    economics: {
      analyzes: 'Purchase cost and its provenance, the contribution of every order and the product combinations in the basket.',
      value: 'Every margin has a source and a confidence level. An unknown cost stays unknown, not zero.',
    },
    advertising: {
      analyzes: 'Advertising spend measured against contribution and the break-even point of each product.',
      value: 'Budget goes to the products that cover their costs, not to the ones with the highest volume.',
    },
    decision: {
      analyzes: 'Every recommendation, with its rationale and the person who approves it.',
      value: 'No budget change without a recorded rationale and an approval.',
    },
  },
  faq: [
    { q: 'What is the difference between ROAS and profit?', a: 'ROAS relates revenue to advertising spend. Profit also deducts the cost of goods, shipping, fees, returns and fixed costs. A ROAS above the product’s break-even point means positive contribution; below it, every sale costs money.' },
    { q: 'Does CatyAI guarantee a specific ROAS?', a: 'No. Results depend on demand, pricing, costs, competition and data quality.' },
    { q: 'What if I don’t have costs for every product?', a: 'Confirmed costs are kept distinct from declared, estimated and unknown ones.' },
    { q: 'What data is needed for an analysis?', a: 'Your product catalog, orders, purchase costs and campaign data. The analysis can start with incomplete data; metrics that depend on missing data are shown as unknown.' },
    { q: 'Does CatyAI change campaigns automatically?', a: 'Only within the limits of the available integrations and authorizations. A recommendation is not the same as execution.' },
    { q: 'Which channels are available?', a: 'Availability is confirmed for each merchant and each integration. We do not assume every platform is connected.' },
  ],
  pnl: ['Net revenue', 'COGS', 'Gross profit', 'Shipping', 'Payment fees', 'Returns', 'Marketplace fees', 'Contribution', 'Ads', 'Contribution after ads', 'Fixed costs', 'Net profit'],
  gaps: ['undeclared fixed costs', 'estimated return rate, not confirmed', 'estimated COGS for one or more SKUs'],
};

const map = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(k, v)]));

const RO_DATA = { SCENARIO, WEEKS, WATERFALL, BELOW_CONTRIBUTION, VERDICT, CONFIDENCE, COST_BASIS, REASONS, CAPABILITIES, FAQ, PNL_ROWS, PNL_GAPS };

const EN_DATA = {
  SCENARIO: { ...SCENARIO, period: EN.period },
  WEEKS: WEEKS.map((w, i) => ({ ...w, label: EN.weeks[i] })),
  WATERFALL: WATERFALL.map((r, i) => ({ ...r, ...EN.waterfall[i] })),
  BELOW_CONTRIBUTION: BELOW_CONTRIBUTION.map((r, i) => ({ ...r, label: EN.below[i] })),
  VERDICT: map(VERDICT, (k, v) => ({ ...v, label: EN.verdict[k] })),
  CONFIDENCE: map(CONFIDENCE, (k) => EN.confidence[k]),
  COST_BASIS: map(COST_BASIS, (k) => EN.costBasis[k]),
  REASONS: map(REASONS, (k) => EN.reasons[k]),
  CAPABILITIES: CAPABILITIES.map((c) => ({ ...c, ...EN.capabilities[c.id] })),
  FAQ: EN.faq,
  PNL_ROWS: PNL_ROWS.map((r, i) => ({ ...r, label: EN.pnl[i] })),
  PNL_GAPS: PNL_GAPS.map(([, n], i) => [EN.gaps[i], n]),
};

export const piData = (locale) => (locale === 'en' ? EN_DATA : RO_DATA);
