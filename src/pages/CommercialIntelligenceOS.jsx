import CommerceShell from './home-commerce/CommerceShell';
import Hero from './ci-os/Hero';
import Architecture from './ci-os/Architecture';
import IntelligenceBento from './ci-os/IntelligenceBento';
import DecisionLoop from './ci-os/DecisionLoop';
import ProfitSignature from './ci-os/ProfitSignature';
import { Channels, CommandCenter, FinalCta } from './ci-os/ChannelsCommand';
import './ci-os/ci-os.css';

// Pagina /commercial-intelligence-os — pagina produsului strategic CatyAI (art direction enterprise, 08.12.2026).
// Conținut: ~/Downloads/CATYAI-COMMERCIAL-INTELLIGENCE-OS.md (specificația aprobată) — vezi ci-os/data.js.
// Reguli: fără cifre demonstrative prezentate ca rezultate reale, fără garanții de ROAS/profit,
// ce e în dezvoltare se marchează; disponibilitatea fiecărei funcții se confirmă cu KIMI CTO.

const TITLE = 'CatyAI Commercial Intelligence OS | Inteligență comercială AI';
const DESCRIPTION = 'Conectează produsele, intenția de cumpărare, publicitatea și profitul într-un sistem de inteligență comercială CatyAI.';

export default function CommercialIntelligenceOS() {
  return (
    <CommerceShell url="https://catyai.io/commercial-intelligence-os" title={TITLE} description={DESCRIPTION} footerCta={false}>
      <Hero />
      <Architecture />
      <IntelligenceBento />
      <DecisionLoop />
      <ProfitSignature />
      <Channels />
      <CommandCenter />
      <FinalCta />
    </CommerceShell>
  );
}
