import { Truck, PackageCheck, AlertTriangle, Sparkles, Search, Store, ShoppingCart, ChevronRight, Heart, Send, RotateCcw } from 'lucide-react';
import { PROBLEM, PROBLEM_EN } from './content';
import { DemoBadge, ChannelMark } from './ui';
import { DEMO_PRODUCT, DEMO_PRODUCT_EN } from './demo';
import { useT } from '../../i18n';

const COPY = {
  ro: {
    problem: PROBLEM, product: DEMO_PRODUCT, cur: 'lei', photo: 'fotografie de produs',
    shopping: { label: 'Rezultat de cumpărături', query: 'parfum ambră 100 ml', issue: 'Prețul din anunț (269 lei) diferă de site (249 lei), iar codul GTIN lipsește: produsul riscă respingerea.', filters: ['Sub 300 lei', 'Unisex', 'Livrare gratuită'], sponsored: 'Sponsorizat', delivery: 'Livrare gratuită · În stoc' },
    market: { label: 'Pagină de produs', crumbs: ['Frumusețe', 'Parfumuri', 'Unisex'], issue: 'Stocul afișat e cel de ieri: 12 bucăți. În magazin mai sunt 3, deci comenzile peste stoc se anulează.', code: 'Cod produs', stock: 'În stoc: 12 bucăți', delivery: 'Livrare estimată: mâine', seller: 'Vândut și livrat de', cart: 'Adaugă în coș' },
    ai: { label: 'Recomandare în conversație', chat: 'Conversație nouă', issue: 'Descrierea nu spune concentrația și notele: asistentul nu le poate confirma și recomandă cu rezerve.', question: 'Caut un parfum cald, de seară, sub 300 de lei. Ce îmi recomanzi?', answerA: 'O variantă potrivită pentru seară este', answerB: ', cu note de ambră. Nu am găsit concentrația în descrierea magazinului.', view: 'Vezi în magazin', ask: 'Întreabă orice' },
    note: 'Produs, magazin și prețuri fictive. Ecranele reproduc tipul de afișare din fiecare canal, nu capturi reale; numele platformelor sunt folosite doar ca referință și nu sugerează un parteneriat.',
  },
  en: {
    problem: PROBLEM_EN, product: DEMO_PRODUCT_EN, cur: 'RON', photo: 'product photo',
    shopping: { label: 'Shopping result', query: 'amber perfume 100 ml', issue: 'The ad price (269 RON) differs from the site (249 RON) and the GTIN is missing: the product risks disapproval.', filters: ['Under 300 RON', 'Unisex', 'Free delivery'], sponsored: 'Sponsored', delivery: 'Free delivery · In stock' },
    market: { label: 'Product page', crumbs: ['Beauty', 'Fragrances', 'Unisex'], issue: 'The stock shown is yesterday’s: 12 units. The store has only 3 left, so orders above stock get cancelled.', code: 'Product code', stock: 'In stock: 12 units', delivery: 'Estimated delivery: tomorrow', seller: 'Sold and shipped by', cart: 'Add to cart' },
    ai: { label: 'Recommendation in a conversation', chat: 'New chat', issue: 'The description doesn’t state the concentration or the notes: the assistant can’t confirm them and recommends with reservations.', question: 'I’m looking for a warm evening fragrance under 300 RON. What would you recommend?', answerA: 'A good choice for the evening is', answerB: ', with amber notes. I couldn’t find the concentration in the store’s description.', view: 'View in store', ask: 'Ask anything' },
    note: 'Fictional product, store and prices. The screens reproduce each channel’s display format, not real screenshots; platform names are used for reference only and do not imply a partnership.',
  },
};

// „Același produs, trei versiuni diferite”: trei ecrane construite în HTML/CSS cu același produs
// demonstrativ. Structura urmează tipul de afișare din fiecare canal, fără elemente grafice ale
// platformelor (logo-urile necesită acordul titularilor). Diferențele față de site sunt marcate sub ecran.

function Issue({ children }) {
  return (
    <p className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--cc-orange-soft)] px-3.5 py-3 text-[13px] font-semibold text-[#8a3b12]">
      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />{children}
    </p>
  );
}

function Screen({ channel, label, bar, children, issue }) {
  return (
    <article className="cc-reveal flex flex-col">
      <div className="flex items-baseline justify-between mb-3 px-1">
        <ChannelMark id={channel} className="text-[15px] text-[var(--cc-navy)]" />
        <span className="text-[12px] text-[var(--cc-ink-mute)]">{label}</span>
      </div>
      <div className="flex-1 flex flex-col rounded-[20px] border border-[var(--cc-line)] bg-white overflow-hidden shadow-[0_30px_60px_-42px_rgba(11,35,66,0.65)]">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[var(--cc-line)] bg-[#f7f5f1]">
          <span className="flex gap-1" aria-hidden="true"><i className="w-2 h-2 rounded-full bg-[#e2d8ca]" /><i className="w-2 h-2 rounded-full bg-[#e2d8ca]" /><i className="w-2 h-2 rounded-full bg-[#e2d8ca]" /></span>
          {bar}
        </div>
        {children}
      </div>
      <Issue>{issue}</Issue>
    </article>
  );
}

function ProductShot({ className = '' }) {
  const { product: P, photo } = useT(COPY);
  return (
    <div className={`rounded-xl bg-[#f3f1ed] overflow-hidden ${className}`}>
      <img src={P.photo} alt={`${P.title}, ${photo}`} width="600" height="600" loading="lazy" className="w-full h-full object-cover" />
    </div>
  );
}

/* 1. Rezultat de cumpărături: căutare, filtre, cardul produsului. */
function ShoppingCard() {
  const { product: P, cur, shopping: t } = useT(COPY);
  return (
    <Screen
      channel="google" label={t.label}
      bar={<span className="flex-1 flex items-center gap-2 rounded-full bg-white border border-[var(--cc-line)] px-3 py-1 text-[12px] text-[var(--cc-ink-soft)]"><Search className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />{t.query}</span>}
      issue={t.issue}
    >
      <div className="px-4 pt-3 flex flex-wrap gap-2 text-[11px] font-semibold" aria-hidden="true">
        {t.filters.map((f, i) => <span key={f} className={`rounded-full border px-2.5 py-1 ${i === 0 ? 'border-[var(--cc-navy)] text-[var(--cc-navy)]' : 'border-[var(--cc-line)] text-[var(--cc-ink-soft)]'}`}>{f}</span>)}
      </div>
      <div className="p-4">
        <div className="rounded-2xl border border-[var(--cc-line)] p-3">
          <ProductShot className="aspect-square" />
          <p className="mt-3 text-[10px] font-bold uppercase tracking-wide text-[var(--cc-ink-mute)]">{t.sponsored}</p>
          <p className="mt-0.5 text-[14px] leading-snug font-semibold line-clamp-2">{P.title}</p>
          <p className="mt-1.5 text-[17px] font-extrabold">269,00 {cur}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[var(--cc-ink-soft)]"><span className="w-4 h-4 rounded-full bg-[var(--cc-navy)] text-white text-[9px] font-bold grid place-items-center" aria-hidden="true">M</span>{P.merchant}</p>
          <p className="mt-1 text-[12px] text-[var(--cc-ok)] font-semibold">{t.delivery}</p>
        </div>
      </div>
    </Screen>
  );
}

/* 2. Pagină de produs pe marketplace: galerie, preț, stoc, coș, vânzător. */
function MarketplaceCard() {
  const { product: P, cur, market: t } = useT(COPY);
  return (
    <Screen
      channel="emag" label={t.label}
      bar={<span className="flex items-center gap-1 text-[11px] text-[var(--cc-ink-mute)]">{t.crumbs[0]} <ChevronRight className="w-3 h-3" aria-hidden="true" /> {t.crumbs[1]} <ChevronRight className="w-3 h-3" aria-hidden="true" /> {t.crumbs[2]}</span>}
      issue={t.issue}
    >
      <div className="p-4">
        <div className="grid grid-cols-[1fr_44px] gap-2">
          <ProductShot className="aspect-[4/3.4]" />
          <div className="flex flex-col gap-2" aria-hidden="true">
            {P.gallery.map((src, n) => <img key={src} src={src} alt="" width="300" height="300" loading="lazy" className={`w-11 h-11 rounded-lg object-cover bg-[#f3f1ed] ${n === 0 ? 'ring-2 ring-[var(--cc-navy)]' : 'opacity-60'}`} />)}
          </div>
        </div>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-wide text-[var(--cc-ink-mute)]">{P.brand}</p>
        <p className="text-[14px] font-semibold leading-snug">{P.title}</p>
        <p className="mt-0.5 text-[11px] text-[var(--cc-ink-mute)]">{t.code}: AL-AD-100</p>
        <div className="mt-3 flex items-end gap-2">
          <p className="text-[22px] font-extrabold leading-none">249<sup className="text-[11px] align-top">,00</sup> <span className="text-[13px]">{cur}</span></p>
          <p className="text-[12px] text-[var(--cc-ink-mute)] line-through mb-0.5">299,00 {cur}</p>
          <span className="mb-0.5 rounded-md bg-[#c2410c] px-1.5 py-0.5 text-[10px] font-bold text-white">-17%</span>
        </div>
        <ul className="mt-3 space-y-1.5 text-[12px]">
          <li className="flex items-center gap-2 font-semibold text-[var(--cc-ok)]"><PackageCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />{t.stock}</li>
          <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-[var(--cc-navy-2)]" strokeWidth={1.75} aria-hidden="true" />{t.delivery}</li>
          <li className="flex items-center gap-2 text-[var(--cc-ink-soft)]"><Store className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />{t.seller} {P.merchant}</li>
        </ul>
        <div className="mt-4 flex gap-2" aria-hidden="true">
          <span className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[var(--cc-navy)] py-2.5 text-[13px] font-bold text-white"><ShoppingCart className="w-4 h-4" strokeWidth={1.75} />{t.cart}</span>
          <span className="grid place-items-center w-10 rounded-xl border border-[var(--cc-line)]"><Heart className="w-4 h-4 text-[var(--cc-ink-soft)]" strokeWidth={1.75} /></span>
        </div>
      </div>
    </Screen>
  );
}

/* 3. Conversație cu un asistent AI: întrebare, răspuns, cardul produsului recomandat. */
function AiCard() {
  const { product: P, cur, ai: t } = useT(COPY);
  return (
    <Screen
      channel="chatgpt" label={t.label}
      bar={<span className="text-[12px] font-semibold text-[var(--cc-ink-soft)]">{t.chat}</span>}
      issue={t.issue}
    >
      <div className="p-4 flex flex-col gap-3 flex-1">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#f0ede8] px-3.5 py-2.5 text-[13.5px]">{t.question}</p>
        <div className="flex gap-2.5">
          <span className="w-7 h-7 shrink-0 rounded-full bg-[var(--cc-navy)] grid place-items-center" aria-hidden="true"><Sparkles className="w-3.5 h-3.5 text-white" strokeWidth={1.75} /></span>
          <div className="min-w-0 text-[13.5px] leading-relaxed">
            <p>{t.answerA} <strong>{P.brand} {P.model}</strong>{t.answerB}</p>
            <div className="mt-3 rounded-2xl border border-[var(--cc-line)] overflow-hidden">
              <div className="flex gap-3 p-2.5">
                <ProductShot className="w-20 h-20 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold leading-snug line-clamp-2">{P.brand} {P.model}, 100 ml</p>
                  <p className="mt-1 text-[14px] font-extrabold">249 {cur}</p>
                  <p className="text-[11.5px] text-[var(--cc-ink-mute)]">{P.merchant}</p>
                </div>
              </div>
              <p className="border-t border-[var(--cc-line)] px-3 py-2 text-[12px] font-bold text-[var(--cc-navy)] flex items-center justify-between">{t.view} <ChevronRight className="w-4 h-4" aria-hidden="true" /></p>
            </div>
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-full border border-[var(--cc-line)] px-3.5 py-2 text-[12px] text-[var(--cc-ink-mute)]" aria-hidden="true">
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} /><span className="flex-1">{t.ask}</span><Send className="w-3.5 h-3.5" strokeWidth={1.75} />
        </div>
      </div>
    </Screen>
  );
}

export function Problem() {
  const { problem, note } = useT(COPY);
  return (
    <section className="cc-section cc-cream" aria-labelledby="cc-problem">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4">{problem.kicker}</p>
          <h2 id="cc-problem" className="cc-h2 mb-5">{problem.title}</h2>
          <p className="cc-lead">{problem.body}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <ShoppingCard />
          <MarketplaceCard />
          <AiCard />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <DemoBadge />
          <p className="text-xs text-[var(--cc-ink-mute)]">{note}</p>
        </div>
      </div>
    </section>
  );
}
