import { pricingContent } from './pricingContent';
import { localOffer } from '../../data/commercialOffer';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// „Ce presupune implementarea CatyAI?” — pentru ce se plătește setup-ul. Sumele vin din grila oficială.

const COPY = {
  ro: {
    kicker: 'Investiția inițială', title: 'Ce presupune implementarea CatyAI?',
    text: (due) => `Setup-ul se plătește o singură dată, ${due}, și pregătește catalogul și canalele înainte de prima lună de abonament.`,
  },
  en: {
    kicker: 'Initial investment', title: 'What does implementing CatyAI involve?',
    text: (due) => `Setup is paid once, ${due}, and prepares your catalog and channels before the first month of the subscription.`,
  },
};

export default function Implementation() {
  const locale = useLocale();
  const c = COPY[locale];
  const { PLANS, CONTRACT } = localOffer(locale);
  const { IMPLEMENTATION } = pricingContent(locale);
  return (
    <section aria-labelledby="pv-setup" className="bg-[#F5F7FA] py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-5">{c.kicker}</p>
          <h2 id="pv-setup" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.08] !text-[#0B1930]">{tightEnd(c.title)}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#475569]">{c.text(CONTRACT.setupDue)}</p>
          <dl className="mt-8 divide-y divide-[#E2E8F0] rounded-2xl bg-white ring-1 ring-[#E2E8F0]">
            {PLANS.map((p) => (
              <div key={p.id} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                <dt className="text-[15px] font-semibold text-[#0B1930]">{p.name} <span className="font-normal text-[#4E5A6D]">· {p.sizeShort}</span></dt>
                <dd className="text-[16px] font-extrabold tabular-nums text-[#0B1930]">{p.setupLabel}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-4 content-start">
          {IMPLEMENTATION.map((s) => (
            <li key={s.n} className="rounded-2xl bg-white ring-1 ring-[#E2E8F0] p-6 md:p-7 last:sm:col-span-2">
              <span className="font-mono text-[13px] font-bold text-[#C2410C]">{s.n}</span>
              <h3 className="mt-2 text-[19px] font-bold !text-[#0B1930]">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-[#475569]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
