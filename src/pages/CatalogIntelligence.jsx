import CommerceShell from './home-commerce/CommerceShell';
import RelatedPages from './intel-shared/RelatedPages';
import Hero from './catalog-intel/Hero';
import BeforeAfter from './catalog-intel/BeforeAfter';
import Distribution from './catalog-intel/Distribution';
import Outcomes from './catalog-intel/Outcomes';
import { FAQ } from './catalog-intel/data';
import { Faq, FinalCta } from './intel-shared/PageEnd';
import { crumbs } from './intel-shared/crumbs';
import { serviceId, serviceNode, softwareNode } from '../seo/graph';
import { AUDIT_URL } from '../data/links';
import { useLocale } from '../i18n';

// Pagina /catalog-intelligence (română) și /en/catalog-intelligence (engleză), PR #150.
// Regula P0: pagina vinde rezultatul, nu tehnologia. Afirmațiile funcționale se validează cu CTO înainte de publicare.

const PATH = '/catalog-intelligence';

const META = {
  ro: {
    title: 'CatyAI Catalog Intelligence | Catalogul tău, avantaj comercial',
    description: 'Produse mai bine înțelese, mai ușor de descoperit și pregătite pentru distribuție comercială în magazin, Google Shopping, marketplace-uri și asistenți AI.',
    cta: { title: 'Află ce împiedică produsele tale să fie găsite.', text: 'Pornim de la catalogul tău actual: ce e complet, ce lipsește și ce merită corectat întâi.', label: 'Solicită analiza catalogului' },
  },
  en: {
    title: 'CatyAI Catalog Intelligence | Your catalog as a commercial advantage',
    description: 'Products that are better understood, easier to discover and ready for commercial distribution in your store, Google Shopping, marketplaces and AI assistants.',
    cta: { title: 'Find out what keeps your products from being found.', text: 'We start from your current catalog: what is complete, what is missing and what is worth fixing first.', label: 'Request a catalog analysis' },
  },
};

export default function CatalogIntelligence() {
  const locale = useLocale();
  const m = META[locale];
  const items = crumbs('Catalog Intelligence', PATH, locale);
  const faq = FAQ[locale];
  return (
    <CommerceShell title={m.title} description={m.description} seo={{ breadcrumbs: items, faq: faq.map((f) => ({ question: f.q, answer: f.a })), about: ({ url }) => serviceId(url), graph: ({ url, description }) => [serviceNode({ url, name: 'CatyAI Catalog Intelligence', description, locale }), softwareNode(locale)] }}>
      <Hero crumbs={items} />
      <BeforeAfter />
      <Distribution />
      <Outcomes />
      <Faq id="cat-faq" items={faq} />
      <RelatedPages />
      <FinalCta id="cat-cta" title={m.cta.title} text={m.cta.text} cta={m.cta.label} href={AUDIT_URL} />
    </CommerceShell>
  );
}
