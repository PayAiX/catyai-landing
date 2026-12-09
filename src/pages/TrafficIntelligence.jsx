import CommerceShell from './home-commerce/CommerceShell';
import RelatedPages from './intel-shared/RelatedPages';
import Hero from './traffic-intel/Hero';
import Readings from './traffic-intel/Readings';
import Split from './traffic-intel/Split';
import { FAQ } from './traffic-intel/data';
import { Faq, FinalCta } from './intel-shared/PageEnd';
import { crumbs } from './intel-shared/crumbs';
import { serviceId, serviceNode, softwareNode } from '../seo/graph';
import { AUDIT_URL } from '../data/links';
import { useLocale } from '../i18n';

// Pagina /traffic-intelligence (română) și /en/traffic-intelligence (engleză), PR #150.
// Regula P0: rezultate, nu mecanisme. Fără promisiuni de trafic automat; analiza e separată de achiziție.
// Afirmațiile funcționale se validează cu CTO înainte de publicare.

const PATH = '/traffic-intelligence';

const META = {
  ro: {
    title: 'CatyAI Traffic Intelligence | Cererea există. Identifică oportunitățile care contează',
    description: 'Mai puțin trafic inutil, mai multe oportunități comerciale relevante. CatyAI îți arată unde există cerere reală pentru produsele tale.',
    cta: { title: 'Află unde există cerere reală pentru produsele tale.', text: 'Pornim de la catalogul și traficul tău actual și îți arătăm unde merită concentrat bugetul.', label: 'Descoperă oportunitățile comerciale' },
  },
  en: {
    title: 'CatyAI Traffic Intelligence | The demand is there. Find the opportunities that matter',
    description: 'Less wasted traffic, more relevant commercial opportunities. CatyAI shows you where there is real demand for your products.',
    cta: { title: 'Find out where there is real demand for your products.', text: 'We start from your current catalog and traffic and show you where your budget is worth focusing.', label: 'Discover commercial opportunities' },
  },
};

export default function TrafficIntelligence() {
  const locale = useLocale();
  const m = META[locale];
  const items = crumbs('Traffic Intelligence', PATH, locale);
  const faq = FAQ[locale];
  return (
    <CommerceShell title={m.title} description={m.description} seo={{ breadcrumbs: items, faq: faq.map((f) => ({ question: f.q, answer: f.a })), about: ({ url }) => serviceId(url), graph: ({ url, description }) => [serviceNode({ url, name: 'CatyAI Traffic Intelligence', description, locale }), softwareNode(locale)] }}>
      <Hero crumbs={items} />
      <Readings />
      <Split />
      <Faq id="tr-faq" items={faq} />
      <RelatedPages />
      <FinalCta id="tr-cta" title={m.cta.title} text={m.cta.text} cta={m.cta.label} href={AUDIT_URL} />
    </CommerceShell>
  );
}
