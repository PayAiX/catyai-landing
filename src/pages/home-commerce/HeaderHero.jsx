import { ArrowRight } from 'lucide-react';
import { HERO } from './content';
import HeroShowcase from './HeroShowcase';
import BrandStrip from './BrandStrip';
import { AUDIT_URL } from '../../data/links';

// Navigația principală e în SiteHeader (redesign P0, 9.12.2026); numele vechi rămâne pentru importuri.
export { SiteHeader as CommerceHeader } from './SiteHeader';

// Hero (PREMIUM HERO RECONSTRUCTION, 9.12.2026): mesaj centrat pe alb, apoi vitrina platformei pe Navy
// și banda de credibilitate. Fără fotografie, fără preț, fără carduri flotante.
export function Hero() {
  return (
    <section className="bg-white" aria-labelledby="cc-hero-title">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="mx-auto max-w-[1240px] text-center">
          <p className="text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase text-[#C2410C] mb-4">{HERO.kicker}</p>
          <h1 id="cc-hero-title" className="cc-display text-[38px] sm:text-[48px] lg:text-[60px] xl:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-[#0B1930] text-balance">{HERO.title}</h1>
          <p className="mt-5 text-[18px] md:text-[21px] font-bold text-[#0B1930]">{HERO.pillars}</p>
          <p className="mx-auto mt-3 max-w-[760px] text-[17px] md:text-[19px] leading-relaxed text-[#475569] text-pretty">{HERO.subtitle}</p>
          <div className="mt-7 flex flex-col sm:flex-row sm:justify-center gap-3">
            <a href={AUDIT_URL} className="cc-btn cc-btn-primary !shadow-none justify-center">
              {HERO.ctaPrimary} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" />
            </a>
            <a href={HERO.secondaryHref} className="cc-btn cc-btn-ghost justify-center">{HERO.ctaSecondary}</a>
          </div>
        </div>
        <div className="mt-10 md:mt-12">
          <HeroShowcase />
        </div>
        <BrandStrip />
      </div>
    </section>
  );
}
