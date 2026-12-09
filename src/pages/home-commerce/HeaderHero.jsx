import { HeroShelf, HeroSpotlight } from './HeroSignature';
import HeroShowcase from './HeroShowcase';

// Navigația principală e în SiteHeader (redesign P0, 9.12.2026); numele vechi rămâne pentru importuri.
export { SiteHeader as CommerceHeader } from './SiteHeader';

// HERO „Signature” (9.12.2026): două variante până la alegerea ownerului.
// A (implicit) = „Raftul comercial”; B = „Produsul în lumină”, vizibilă cu ?hero=b.
// După alegere rămâne o singură variantă și parametrul dispare.
const variantFromUrl = () => (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('hero') === 'b' ? 'b' : 'a');

export function Hero() {
  return variantFromUrl() === 'b' ? <HeroSpotlight /> : <HeroShelf />;
}

// Platforma (fosta vitrină din hero) în secțiunea ei, mai jos în pagină.
export function PlatformShowcase() {
  return (
    <section aria-labelledby="platform-showcase" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="max-w-[760px] mb-10 md:mb-12">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">Admin Command Center</p>
          <h2 id="platform-showcase" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Toată economia comercială, într-un singur loc.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#475569]">Produse, profit, publicitate și decizii, cu dovezile fiecărei recomandări și aprobarea ta înainte de execuție.</p>
        </div>
        <HeroShowcase />
      </div>
    </section>
  );
}
