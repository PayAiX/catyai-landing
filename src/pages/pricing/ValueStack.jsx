import { pricingContent } from './pricingContent';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// „Mai mult decât un abonament”: cele șase componente CatyAI. Fiecare rând spune explicit ce e inclus
// contractual, ce e opțional și ce e doar capabilitate a platformei (fără promisiuni neconfirmate).

const COPY = {
  ro: {
    legend: 'Legendă',
    title: 'Mai mult decât un abonament. O infrastructură comercială administrată.',
    text: 'Șase componente lucrează împreună. Mai jos vezi, pentru fiecare, ce primești prin contract și ce rămâne capabilitate a platformei.',
  },
  en: {
    legend: 'Legend',
    title: 'More than a subscription. A managed commercial infrastructure.',
    text: 'Six components work together. Below, for each one, you can see what the contract includes and what remains a platform capability.',
  },
};

function Legend({ c, STATUS }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label={c.legend}>
      {Object.values(STATUS).map((s) => (
        <li key={s.label} className="flex items-center gap-2 text-[14px] text-white/75"><span className={`w-2 h-2 rounded-full ${s.dot}`} aria-hidden="true" />{s.label}</li>
      ))}
    </ul>
  );
}

export default function ValueStack() {
  const locale = useLocale();
  const c = COPY[locale];
  const { COMPONENTS, STATUS } = pricingContent(locale);
  return (
    <section aria-labelledby="pv-value" className="bg-[#0B1930] text-white">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Commercial Intelligence OS</p>
            <h2 id="pv-value" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white">{tightEnd(c.title)}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-white/70">{c.text}</p>
            <div className="mt-5"><Legend c={c} STATUS={STATUS} /></div>
          </div>
        </div>
        <ol className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-px overflow-hidden rounded-[28px] bg-white/10 ring-1 ring-white/10">
          {COMPONENTS.map((c, i) => (
            <li key={c.id} className="flex flex-col bg-[#0B1930] p-7 md:p-8">
              <span className="font-mono text-[13px] font-bold text-[#FF7900]">0{i + 1}</span>
              <h3 className="mt-3 text-[20px] font-bold !text-white">{c.name}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-white/65">{c.line}</p>
              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                {c.contract.map((row) => (
                  <li key={row.text} className="flex items-start gap-2.5 text-[15px] leading-snug text-white/90">
                    <span className={`mt-[7px] w-2 h-2 shrink-0 rounded-full ${STATUS[row.status].dot}`} aria-hidden="true" />
                    <span>{row.text}<span className="sr-only"> ({STATUS[row.status].label})</span></span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
