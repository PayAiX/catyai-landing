import CommerceShell from './home-commerce/CommerceShell';
import Hero from './catalog-intel/Hero';
import BeforeAfter from './catalog-intel/BeforeAfter';
import Distribution from './catalog-intel/Distribution';
import Outcomes from './catalog-intel/Outcomes';
import { FAQ } from './catalog-intel/data';
import { Faq, FinalCta } from './intel-shared/PageEnd';
import { crumbs } from './intel-shared/crumbs';
import { AUDIT_URL } from '../data/links';

// Pagina /catalog-intelligence (mandat Catalog & Traffic Intelligence + corecție senior, PR #150).
// Regula P0: pagina vinde rezultatul, nu tehnologia. Afirmațiile funcționale se validează cu CTO înainte de publicare.

const PATH = '/catalog-intelligence';
const URL = `https://catyai.io${PATH}`;
const TITLE = 'CatyAI Catalog Intelligence | Catalogul tău, avantaj comercial';
const DESCRIPTION = 'Produse mai bine înțelese, mai ușor de descoperit și pregătite pentru distribuție comercială în magazin, Google Shopping, marketplace-uri și asistenți AI.';
const CRUMBS = crumbs('Catalog Intelligence', PATH);

export default function CatalogIntelligence() {
  return (
    <CommerceShell url={URL} title={TITLE} description={DESCRIPTION} seo={{ breadcrumbs: CRUMBS, faq: FAQ.map((f) => ({ question: f.q, answer: f.a })) }}>
      <Hero crumbs={CRUMBS} />
      <BeforeAfter />
      <Distribution />
      <Outcomes />
      <Faq id="cat-faq" items={FAQ} />
      <FinalCta id="cat-cta" title="Află ce împiedică produsele tale să fie găsite." text="Pornim de la catalogul tău actual: ce e complet, ce lipsește și ce merită corectat întâi." cta="Solicită analiza catalogului" href={AUDIT_URL} />
    </CommerceShell>
  );
}
