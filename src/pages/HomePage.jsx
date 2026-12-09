import CommerceShell from './home-commerce/CommerceShell';
import { Hero, PlatformShowcase } from './home-commerce/HeaderHero';
import TrustBar from './home-commerce/TrustBar';
import { Problem } from './home-commerce/ProductCards';
import ManagedService from './home-commerce/ManagedService';
import TechEcosystem from './home-commerce/TechEcosystem';
import SocialCommerce from './home-commerce/SocialCommerce';
import { Services } from './home-commerce/Ecosystem';
import { Steps } from './home-commerce/ProcessCircuit';
import { Proof } from './home-commerce/CaseStudies';
import { Pricing } from './home-commerce/PricingV2';
import { OsTeaser } from './home-commerce/OsSignature';
import { Faq, FinalCta } from './home-commerce/BusinessFaq';
import { Team } from './home-commerce/ShopTeam';
import { Shop, AuditCta } from './home-commerce/MarketplaceShowcase';
import { useLocale, useT } from '../i18n';
import { FAQ_GROUPS_BY_LOCALE } from './home-commerce/faqData';
import { ID, personNodes, softwareNode } from '../seo/graph';

// Pagina principală CatyAI Commerce (rebranding 08.12.2026, fundal alb/crem, logo nou).
// Ordinea secțiunilor urmează brieful „ajustări” și răspunsul din 26.11.2026 (secțiunea 5);
// secțiunea OsTeaser leagă serviciul de platforma Commercial Intelligence OS.
// Versiunea anterioară (întunecată, RO/EN) e în istoricul git.

const SEO = {
  ro: {
    title: 'CatyAI Commerce — catalog corect în Google Shopping, pe marketplace-uri și în AI',
    description:
      'Pentru magazine online cu sute sau mii de produse. Punem ordine în informațiile despre produse, corectăm ce le limitează vizibilitatea și arătăm care merită promovate mai mult, cu tehnologia CatyAI Commercial Intelligence OS.',
  },
  en: {
    title: 'CatyAI Commerce — an accurate catalog in Google Shopping, on marketplaces and in AI',
    description:
      'For online stores with hundreds or thousands of products. We bring order to your product data, fix what limits its visibility and show which products deserve more promotion, powered by CatyAI Commercial Intelligence OS.',
  },
};

export default function HomePage() {
  const seo = useT(SEO);
  const locale = useLocale();
  const faq = (FAQ_GROUPS_BY_LOCALE[locale] ?? FAQ_GROUPS_BY_LOCALE.ro).flatMap((g) => g.items).map((f) => ({ question: f.q, answer: f.a }));
  const entities = { about: ID.org, faq, graph: () => [softwareNode(locale), ...personNodes(locale)] };
  return (
    <CommerceShell title={seo.title} description={seo.description} seo={entities}>
      <Hero />
      <TrustBar />
      <Problem />
      <ManagedService />
      <PlatformShowcase />
      <TechEcosystem />
      <Services />
      <SocialCommerce />
      <OsTeaser />
      <Shop />
      <AuditCta />
      <Steps />
      <Proof />
      <Pricing />
      <Team />
      <Faq />
      <FinalCta />
    </CommerceShell>
  );
}
