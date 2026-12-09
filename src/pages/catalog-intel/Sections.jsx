import { ArrowRight, BookOpenCheck, Search, Layers, ShoppingCart, Store, Globe, ShoppingBag, Bot } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { OUTCOMES, CHANNELS } from './data';
import { Kicker } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';
import { Breadcrumbs } from '../intel-shared/PageEnd';
import { AUDIT_URL } from '../../data/links';

// Hero, rezultate și canale pentru /catalog-intelligence. Doar beneficii.

const HERO_STACK = ['gerda', 'tissot', 'hermes'];

export function Hero({ crumbs }) {
  return (
    <section aria-labelledby="cat-hero" className="relative overflow-hidden bg-[#0B1930] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 w-[640px] h-[640px] rounded-full bg-[#1D3B6E] blur-3xl opacity-60" aria-hidden="true" />
      <div className={`${WRAP} relative pt-8 pb-20 md:pb-28`}>
        <Breadcrumbs items={crumbs} dark />
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 items-center">
          <div>
            <Kicker dark>Catalog Intelligence</Kicker>
            <h1 id="cat-hero" className="cc-display text-[38px] md:text-[54px] font-extrabold tracking-tight leading-[1.04] !text-white">Produsele tale nu trebuie doar listate. Trebuie înțelese, descoperite și cumpărate.</h1>
            <p className="mt-6 max-w-[40rem] text-[18px] leading-relaxed text-white/70">CatyAI transformă catalogul într-o sursă de date clară și coerentă, pe care cumpărătorii, Google, marketplace-urile și asistenții AI o pot înțelege.</p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită analiza catalogului <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href="#inainte-dupa" className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-[16px] font-bold text-white hover:bg-white/10 transition-colors">Vezi înainte și după</a>
            </div>
          </div>
          <ul className="relative h-[320px] md:h-[380px]" aria-hidden="true">
            {HERO_STACK.map((id, i) => {
              const p = PRODUCTS[id];
              return (
                <li key={id} className="absolute rounded-[22px] bg-white p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
                  style={{ width: '50%', left: `${i * 25}%`, top: `${[12, 0, 24][i]}%`, transform: `rotate(${[-5, 2, 6][i]}deg)`, zIndex: [2, 1, 3][i] }}>
                  <img src={p.img} srcSet={p.srcSet} sizes="240px" alt="" width="640" height="640" className="w-full aspect-square object-contain mix-blend-multiply" />
                  <p className="mt-2 text-[13px] font-bold text-[#0B1930] truncate">{p.brand}</p>
                  <p className="text-[12px] text-[#64748B] truncate">{p.category} · {p.price}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

const OUTCOME_ICONS = { understood: BookOpenCheck, found: Search, consistent: Layers, bought: ShoppingCart };
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

export function Outcomes() {
  return (
    <section aria-labelledby="cat-out" className="bg-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="max-w-3xl mb-12">
          <Kicker>Ce câștigi</Kicker>
          <h2 id="cat-out" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Un catalog care lucrează pentru vânzare, nu doar pentru listare.</h2>
        </div>
        <ul className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-5">
          {OUTCOMES.map((o, i) => {
            const Icon = OUTCOME_ICONS[o.id];
            const accent = i === 0;
            return (
              <li key={o.id} className={`${SPANS[i]} cc-reveal rounded-[22px] p-7 md:p-9 ${accent ? 'bg-[#0B1930] text-white' : 'bg-[#F5F7FA] ring-1 ring-[#E2E8F0]'}`}>
                <span className={`grid place-items-center w-11 h-11 rounded-xl ${accent ? 'bg-[#FF7900]/15 text-[#FF7900]' : 'bg-white text-[#C2410C] ring-1 ring-[#E2E8F0]'}`}><Icon className="w-5 h-5" aria-hidden="true" /></span>
                <h3 className={`mt-6 text-[24px] font-extrabold tracking-tight ${accent ? '!text-white' : 'text-[#0B1930]'}`}>{o.title}</h3>
                <p className={`mt-3 text-[16px] leading-relaxed ${accent ? 'text-white/70' : 'text-[#475569]'}`}>{o.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const CHANNEL_ICONS = [Store, ShoppingBag, Globe, Bot];

export function Channels() {
  return (
    <section aria-labelledby="cat-ch" className="bg-[#F5F7FA] py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start`}>
        <div>
          <Kicker>O singură sursă, toate canalele</Kicker>
          <h2 id="cat-ch" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Corectezi o dată. Se vede peste tot.</h2>
          <p className="mt-5 text-[16.5px] leading-relaxed text-[#475569]">Nu mai întreții versiuni diferite ale aceluiași produs. Canalele disponibile se confirmă pentru fiecare magazin.</p>
          <p className="mt-6 text-[15px]"><a href="/commercial-intelligence-os" className="font-bold text-[#C2410C] hover:underline">Vezi Commercial Intelligence OS →</a></p>
        </div>
        <ul className="grid sm:grid-cols-2 gap-4">
          {CHANNELS.map(([name, text], i) => {
            const Icon = CHANNEL_ICONS[i];
            return (
              <li key={name} className="rounded-[18px] bg-white ring-1 ring-[#E2E8F0] p-6">
                <Icon className="w-6 h-6 text-[#0B1930]" aria-hidden="true" />
                <h3 className="mt-4 text-[18px] font-bold text-[#0B1930]">{name}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#475569]">{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
