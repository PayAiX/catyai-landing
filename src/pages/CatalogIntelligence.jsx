import CommerceShell from './home-commerce/CommerceShell';
import { Hero, Outcomes, Channels } from './catalog-intel/Sections';
import BeforeAfter from './catalog-intel/BeforeAfter';
import { FAQ } from './catalog-intel/data';
import { Faq, FinalCta } from './intel-shared/PageEnd';
import { crumbs } from './intel-shared/crumbs';
import { AUDIT_URL } from '../data/links';

// Pagina /catalog-intelligence (mandat Catalog & Traffic Intelligence, PR #150).
// Regula P0: pagina vinde rezultatul, nu tehnologia. Afirmațiile funcționale se validează cu CTO înainte de publicare.

const PATH = '/catalog-intelligence';
const URL = `https://catyai.io${PATH}`;
const TITLE = 'CatyAI Catalog Intelligence | Produse înțelese, descoperite și cumpărate';
const DESCRIPTION = 'CatyAI transformă catalogul de produse într-o sursă clară și coerentă pentru cumpărători, Google Shopping, marketplace-uri și asistenții AI.';
const CRUMBS = crumbs('Catalog Intelligence', PATH);

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: TITLE,
  description: DESCRIPTION,
  url: URL,
  inLanguage: 'ro',
  isPartOf: { '@type': 'WebSite', name: 'CatyAI', url: 'https://catyai.io/' },
  about: { '@type': 'Thing', name: 'Catalog Intelligence' },
  publisher: { '@type': 'Organization', name: 'CatyAI', url: 'https://catyai.io/' },
};

export default function CatalogIntelligence() {
  return (
    <CommerceShell url={URL} title={TITLE} description={DESCRIPTION} seo={{ breadcrumbs: CRUMBS, faq: FAQ.map((f) => ({ question: f.q, answer: f.a })), jsonLd: JSON_LD }}>
      <Hero crumbs={CRUMBS} />
      <BeforeAfter />
      <Outcomes />
      <Channels />
      <Faq id="cat-faq" items={FAQ} />
      <FinalCta id="cat-cta" title="Află ce împiedică produsele tale să fie găsite." text="Pornim de la catalogul tău actual: ce e complet, ce lipsește și ce merită corectat întâi." cta="Solicită analiza catalogului" href={AUDIT_URL} />
    </CommerceShell>
  );
}
