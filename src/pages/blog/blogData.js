import syncedArticles from '../../data/blogArticles.json';

// Articolele vin din blogArticles.json (sincronizat de scripts/sync-blog-articles.mjs; conținutul nu se
// modifică aici). Aici doar normalizăm afișarea: dată și timp de citire în română, teme pentru filtre.

const MONTHS = { January: 0, February: 1, March: 2, April: 3, May: 4, June: 5, July: 6, August: 7, September: 8, October: 9, November: 10, December: 11 };

function parseDate(s) {
  const m = /^([A-Za-z]+) (\d{1,2}), (\d{4})$/.exec(s || '');
  if (!m || !(m[1] in MONTHS)) return null;
  return new Date(Date.UTC(+m[3], MONTHS[m[1]], +m[2]));
}

// Teme de citire (filtre); categoriile brute din feed sunt prea fragmentate pentru navigare.
export const TOPICS = [
  { id: 'agentic', label: 'Comerț agentic & GEO', match: ['GEO', 'AI Architecture', 'Technical', 'Security'] },
  { id: 'ecommerce', label: 'E-commerce', match: ['E-commerce', 'Conversion', 'Nișă', 'Shopify', 'WooCommerce', 'WordPress'] },
  { id: 'comparatii', label: 'Comparații și ghiduri', match: ['Comparație', 'Ghid'] },
  { id: 'asistenti', label: 'Asistenți și relația cu clienții', match: ['AI Chatbot', 'Chatbot', 'Customer Support', 'Customer Service', 'WhatsApp', 'Lead Generation'] },
];

// Coperțile PNG mari (1,7–1,9 MB) au variantă WebP generată în /public/images; o folosim pe aceea.
const WEBP_COVERS = new Set([
  '/images/checklist-agentic-commerce-magazin-online.png', '/images/ucp-acp-ap2-protocoale-agentice.png',
  '/images/mcp-explicat-magazin-online.png', '/images/seo-vs-geo-agentic-commerce.png',
  '/images/is-ai-blind-to-your-business.png', '/images/chatgpt-ads-manager-nap.png',
]);
const coverOf = (img) => {
  if (!img?.startsWith('/')) return null;
  return WEBP_COVERS.has(img) ? img.replace(/\.png$/, '.webp') : img;
};

const topicOf = (category) => TOPICS.find((t) => t.match.includes(category))?.id ?? 'ecommerce';

export const blogArticles = syncedArticles.map((a) => {
  const d = parseDate(a.date);
  const minutes = parseInt(a.readTime, 10);
  return {
    ...a,
    topic: topicOf(a.category),
    dateIso: d ? d.toISOString().slice(0, 10) : null,
    dateLabel: d ? d.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : a.date,
    readLabel: Number.isFinite(minutes) ? `${minutes} min de citit` : a.readTime,
    // Doar imaginile proprii (din /public); fotografiile stoc externe sunt înlocuite de coperta tipografică.
    cover: coverOf(a.image),
  };
});

export const topicLabel = (id) => TOPICS.find((t) => t.id === id)?.label ?? '';
