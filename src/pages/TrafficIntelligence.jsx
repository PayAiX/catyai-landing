import CommerceShell from './home-commerce/CommerceShell';
import Hero from './traffic-intel/Hero';
import Readings from './traffic-intel/Readings';
import Split from './traffic-intel/Split';
import { FAQ } from './traffic-intel/data';
import { Faq, FinalCta } from './intel-shared/PageEnd';
import { crumbs } from './intel-shared/crumbs';
import { AUDIT_URL } from '../data/links';

// Pagina /traffic-intelligence (mandat Catalog & Traffic Intelligence + corecție senior, PR #150).
// Regula P0: rezultate, nu mecanisme. Fără promisiuni de trafic automat; analiza e separată de achiziție.
// Afirmațiile funcționale se validează cu CTO înainte de publicare.

const PATH = '/traffic-intelligence';
const URL = `https://catyai.io${PATH}`;
const TITLE = 'CatyAI Traffic Intelligence | Cererea există. Identifică oportunitățile care contează';
const DESCRIPTION = 'Mai puțin trafic inutil, mai multe oportunități comerciale relevante. CatyAI îți arată unde există cerere reală pentru produsele tale.';
const CRUMBS = crumbs('Traffic Intelligence', PATH);

export default function TrafficIntelligence() {
  return (
    <CommerceShell url={URL} title={TITLE} description={DESCRIPTION} seo={{ breadcrumbs: CRUMBS, faq: FAQ.map((f) => ({ question: f.q, answer: f.a })) }}>
      <Hero crumbs={CRUMBS} />
      <Readings />
      <Split />
      <Faq id="tr-faq" items={FAQ} />
      <FinalCta id="tr-cta" title="Află unde există cerere reală pentru produsele tale." text="Pornim de la catalogul și traficul tău actual și îți arătăm unde merită concentrat bugetul." cta="Descoperă oportunitățile comerciale" href={AUDIT_URL} />
    </CommerceShell>
  );
}
