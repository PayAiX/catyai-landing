import { Fragment } from 'react';
import { Scale, Mail, Building2, AlertTriangle } from 'lucide-react';
import CommerceShell from '../home-commerce/CommerceShell';
import { COMPANY, LEGAL_REVIEW_PENDING, LEGAL_PAGES } from './company';

// Șablonul comun al paginilor legale (Confidențialitate, Termeni, GDPR): antet, date operator,
// cuprins fix pe desktop, secțiuni numerotate. Conținutul vine din *.content.js (blocuri simple).

const LINK = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

// Text cu [legături](url) și **îngroșat**; fără HTML brut.
export function Rich({ text }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      const ext = /^https?:/.test(href);
      out.push(<a key={m.index} href={href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})} className="font-semibold text-[#0B1930] underline decoration-[#FF7900]/60 underline-offset-4 hover:decoration-[#FF7900]">{m[1]}</a>);
    } else {
      out.push(<strong key={m.index} className="font-semibold text-[#0B1930]">{m[3]}</strong>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function Block({ b }) {
  if (b.h) return <h3 className="mt-8 mb-3 text-[19px] font-bold !text-[#0B1930]">{b.h}</h3>;
  if (b.ul) {
    return (
      <ul className="my-4 space-y-2.5">
        {b.ul.map((li) => <li key={li} className="relative pl-6 text-[16.5px] leading-relaxed text-[#334155] before:absolute before:left-1 before:top-[0.7em] before:w-2 before:h-2 before:rounded-full before:bg-[#FF7900]"><Rich text={li} /></li>)}
      </ul>
    );
  }
  if (b.note) return <p className="my-5 rounded-2xl bg-[#F5F7FA] border-l-4 border-[#0B1930] px-5 py-4 text-[15.5px] leading-relaxed text-[#334155]"><Rich text={b.note} /></p>;
  if (b.table) {
    return (
      <div className="my-5 overflow-x-auto rounded-2xl border border-[#E2E8F0]">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-[#F5F7FA]"><tr>{b.table.head.map((h) => <th key={h} className="px-4 py-3 font-semibold text-[#0B1930]">{h}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r) => <tr key={r.join('|')} className="border-t border-[#E2E8F0]">{r.map((c, i) => <td key={i} className="px-4 py-3 align-top text-[#334155]"><Rich text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return <p className="my-4 text-[16.5px] leading-[1.75] text-[#334155]"><Rich text={b.p} /></p>;
}

function CompanyCard() {
  return (
    <aside className="rounded-[24px] border border-[#E2E8F0] bg-white p-6">
      <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748B]"><Building2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />Operatorul</p>
      <p className="mt-3 text-[16px] font-bold text-[#0B1930]">{COMPANY.name}</p>
      <dl className="mt-2 space-y-1 text-[14px] text-[#475569]">
        <div><dt className="inline">CUI: </dt><dd className="inline">{COMPANY.cui}</dd></div>
        <div><dt className="inline">Nr. Reg. Com.: </dt><dd className="inline">{COMPANY.regCom}</dd></div>
        <div><dt className="sr-only">Sediu</dt><dd>{COMPANY.address}</dd></div>
      </dl>
      <p className="mt-4 flex items-center gap-2 text-[14px]"><Mail className="w-4 h-4 text-[#FF7900]" strokeWidth={1.75} aria-hidden="true" /><a href={`mailto:${COMPANY.privacyEmail}`} className="font-semibold text-[#0B1930] hover:underline underline-offset-4">{COMPANY.privacyEmail}</a></p>
    </aside>
  );
}

function OtherDocs({ current }) {
  return (
    <nav aria-label="Documente legale" className="rounded-[24px] bg-[#F5F7FA] p-6">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748B] mb-3">Documente legale</p>
      <ul className="space-y-1.5">
        {LEGAL_PAGES.map((p) => (
          <li key={p.href}>
            {p.href === current
              ? <span aria-current="page" className="block rounded-xl bg-white px-3 py-2 text-[14.5px] font-bold text-[#0B1930] shadow-sm">{p.label}</span>
              : <a href={p.href} className="block rounded-xl px-3 py-2 text-[14.5px] text-[#475569] hover:bg-white hover:text-[#0B1930]">{p.label}</a>}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function LegalLayout({ doc, path }) {
  const url = `https://catyai.io${path}`;
  return (
    <CommerceShell url={url} title={`${doc.title} · CatyAI`} description={doc.summary}>
      <header className="bg-[#071222] text-white">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 pt-32 pb-16 md:pt-40 md:pb-20">
          <p className="flex items-center gap-2 text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5"><Scale className="w-4 h-4" strokeWidth={2} aria-hidden="true" />Legal</p>
          <h1 className="cc-display text-[40px] md:text-[56px] font-extrabold tracking-tight leading-[1.05] !text-white max-w-4xl">{doc.title}</h1>
          <p className="mt-5 max-w-3xl text-[17px] md:text-[18px] leading-relaxed text-white/70">{doc.summary}</p>
          <p className="mt-6 text-[14px] text-white/50">{doc.dates}</p>
        </div>
      </header>
      {LEGAL_REVIEW_PENDING && (
        <div className="bg-[#FFF7ED] border-b border-[#FED7AA]">
          <p className="mx-auto max-w-[1280px] px-5 md:px-8 py-3.5 flex items-start gap-2.5 text-[14px] leading-snug text-[#9A3412]"><AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />Versiunea în limba română este în curs de revizuire juridică. Pentru întrebări, scrie-ne la {COMPANY.legalEmail}.</p>
        </div>
      )}
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-14 md:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="lg:sticky lg:top-28 space-y-6">
            <nav aria-label="Cuprins" className="rounded-[24px] border border-[#E2E8F0] p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748B] mb-3">Cuprins</p>
              <ol className="space-y-1 max-h-[50vh] overflow-y-auto pr-1">
                {doc.sections.map((s, i) => (
                  <li key={s.id}><a href={`#${s.id}`} className="flex gap-2 rounded-lg px-2 py-1.5 text-[14px] leading-snug text-[#475569] hover:bg-[#F5F7FA] hover:text-[#0B1930]"><span className="tabular-nums text-[#94A3B8]">{i + 1}.</span>{s.title}</a></li>
                ))}
              </ol>
            </nav>
            <div className="hidden lg:block"><CompanyCard /></div>
          </div>
        </aside>
        <article className="lg:col-span-8 xl:col-span-7 min-w-0">
          {doc.intro?.map((b, i) => <Block key={`intro-${i}`} b={b} />)}
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 pt-10 first:pt-2 border-t border-[#EEF2F6] first:border-0 mt-10 first:mt-4">
              <h2 className="cc-display text-[26px] md:text-[30px] font-extrabold tracking-tight leading-tight !text-[#0B1930]"><span className="text-[#FF7900] mr-2 tabular-nums">{i + 1}.</span>{s.title}</h2>
              {s.blocks.map((b, j) => <Fragment key={j}><Block b={b} /></Fragment>)}
            </section>
          ))}
          <div className="mt-14 lg:hidden"><CompanyCard /></div>
        </article>
        <div className="lg:col-span-12 xl:col-span-2 xl:pt-2"><OtherDocs current={path} /></div>
      </div>
    </CommerceShell>
  );
}
