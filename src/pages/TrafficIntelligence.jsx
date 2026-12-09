import CommerceShell from './home-commerce/CommerceShell';
import { Hero, Split, Outcomes } from './traffic-intel/Sections';
import Journey from './traffic-intel/Journey';
import { FAQ } from './traffic-intel/data';
import { Faq, FinalCta } from './intel-shared/PageEnd';
import { crumbs } from './intel-shared/crumbs';
import { AUDIT_URL } from '../data/links';

// Pagina /traffic-intelligence (mandat Catalog & Traffic Intelligence, PR #150).
// Regula P0: rezultate, nu mecanisme. Fără promisiuni de trafic automat; monitorizarea e separată de achiziție.
// Afirmațiile funcționale se validează cu CTO înainte de publicare.

const PATH = '/traffic-intelligence';
const URL = `https://catyai.io${PATH}`;
const TITLE = 'CatyAI Traffic Intelligence | Nu orice vizitator este un cumpărător';
const DESCRIPTION = 'Mai puțin trafic inutil, mai multe oportunități comerciale relevante. CatyAI separă vizitele de cererea reală pentru produsele tale.';
const CRUMBS = crumbs('Traffic Intelligence', PATH);

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: TITLE,
  description: DESCRIPTION,
  url: URL,
  inLanguage: 'ro',
  isPartOf: { '@type': 'WebSite', name: 'CatyAI', url: 'https://catyai.io/' },
  about: { '@type': 'Thing', name: 'Traffic Intelligence' },
  publisher: { '@type': 'Organization', name: 'CatyAI', url: 'https://catyai.io/' },
};

export default function TrafficIntelligence() {
  return (
    <CommerceShell url={URL} title={TITLE} description={DESCRIPTION} seo={{ breadcrumbs: CRUMBS, faq: FAQ.map((f) => ({ question: f.q, answer: f.a })), jsonLd: JSON_LD }}>
      <Hero crumbs={CRUMBS} />
      <Journey />
      <Split />
      <Outcomes />
      <Faq id="tr-faq" items={FAQ} />
      <FinalCta id="tr-cta" title="Descoperă unde există cerere reală pentru produsele tale." text="Pornim de la catalogul și traficul tău actual și îți arătăm unde merită concentrat bugetul." cta="Descoperă oportunitățile comerciale" href={AUDIT_URL} />
    </CommerceShell>
  );
}
