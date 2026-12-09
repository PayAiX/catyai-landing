import CommerceShell from './home-commerce/CommerceShell';
import Hero from './ci-os/Hero';
import CommercialExperiences from './ci-os/CommercialExperiences';
import DecisionLoop from './ci-os/DecisionLoop';
import ProfitSignature from './ci-os/ProfitSignature';
import Ecosystem from './ci-os/Ecosystem';
import RelatedPages from './intel-shared/RelatedPages';
import { CommandCenter, FinalCta } from './ci-os/ChannelsCommand';
import { useLocale, useT } from '../i18n';
import { ID, softwareNode } from '../seo/graph';
import './ci-os/ci-os.css';

// Pagina /commercial-intelligence-os — pagina produsului strategic CatyAI (art direction enterprise, 08.12.2026).
// Reguli: rezultate, nu mecanisme; fără cifre demonstrative prezentate ca rezultate reale,
// fără garanții de ROAS/profit; ce e în dezvoltare se marchează.

const SEO_COPY = {
  ro: {
    title: 'CatyAI Commercial Intelligence OS | Inteligență comercială AI',
    description: 'Conectează produsele, intenția de cumpărare, publicitatea și profitul într-un sistem de inteligență comercială CatyAI.',
  },
  en: {
    title: 'CatyAI Commercial Intelligence OS | AI commercial intelligence',
    description: 'Connect your products, purchase intent, advertising and profit in a single CatyAI commercial intelligence system.',
  },
};

export default function CommercialIntelligenceOS() {
  const seo = useT(SEO_COPY);
  const locale = useLocale();
  const entities = { about: ID.os, graph: () => [softwareNode(locale)] };
  return (
    <CommerceShell url="https://catyai.io/commercial-intelligence-os/" title={seo.title} description={seo.description} seo={entities}>
      <Hero />
      <CommercialExperiences />
      <DecisionLoop />
      <ProfitSignature />
      <Ecosystem />
      <CommandCenter />
      <RelatedPages />
      <FinalCta />
    </CommerceShell>
  );
}
