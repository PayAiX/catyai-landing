import { OUTCOMES } from './data';
import { WRAP } from '../profit-intel/format';
import { useLocale } from '../../i18n';

// Rezultatele, ca bandă tipografică (fără carduri).

const TITLE = { ro: 'Un catalog care lucrează pentru vânzare.', en: 'A catalog that works for the sale.' };

export default function Outcomes() {
  const locale = useLocale();
  return (
    <section aria-labelledby="cat-out" className="bg-[#0B1930] text-white py-14 md:py-20">
      <div className={WRAP}>
        <h2 id="cat-out" className="cc-display max-w-3xl text-[28px] md:text-[38px] font-extrabold tracking-tight leading-[1.08] !text-white">{TITLE[locale]}</h2>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8">
          {OUTCOMES[locale].map(([title, text], i) => (
            <li key={title} className="border-t-2 border-[#FF7900] pt-5">
              <p className="text-[12px] font-bold tabular-nums text-white/45">0{i + 1}</p>
              <h3 className="mt-1 text-[22px] font-extrabold tracking-tight !text-white">{title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
