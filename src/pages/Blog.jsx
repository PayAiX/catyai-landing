import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, Clock3 } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import BlogCover from './blog/BlogCover';
import { blogArticles as ARTICLES, TOPICS, topicLabel } from './blog/blogData';
import { tightEnd } from './intel-shared/tightEnd';

const PAGE = 12;

function Meta({ a, light }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] ${light ? 'text-white/60' : 'text-[#64748B]'}`}>
      <span className={`font-semibold ${light ? 'text-[#FF9A3D]' : 'text-[#B45309]'}`}>{topicLabel(a.topic)}</span>
      <time dateTime={a.dateIso ?? undefined}>{a.dateLabel}</time>
      <span className="inline-flex items-center gap-1"><Clock3 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />{a.readLabel}</span>
    </p>
  );
}

function Featured({ a }) {
  return (
    <Link to={`/blog/${a.slug}/`} className="group grid lg:grid-cols-12 rounded-[32px] bg-[#0B1930] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900]">
      <div className="lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
        <BlogCover article={a} priority className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FF7900] mb-4">Articol recomandat</p>
        <h2 className="cc-display text-[28px] md:text-[36px] font-extrabold tracking-tight leading-[1.12] !text-white">{tightEnd(a.title)}</h2>
        <p className="mt-4 text-[16.5px] leading-relaxed text-white/70 line-clamp-3">{a.excerpt}</p>
        <div className="mt-6"><Meta a={a} light /></div>
        <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-white">Citește articolul <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

function Card({ a }) {
  return (
    <Link to={`/blog/${a.slug}/`} className="group flex flex-col rounded-[24px] bg-white border border-[#E2E8F0] overflow-hidden hover:border-[#0B1930]/25 hover:shadow-[0_30px_60px_-36px_rgba(11,25,48,0.5)] transition-[box-shadow,border-color] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900]">
      <div className="aspect-[16/9] overflow-hidden"><BlogCover article={a} className="transition-transform duration-700 group-hover:scale-[1.04]" /></div>
      <div className="flex-1 flex flex-col p-6">
        <Meta a={a} />
        <h3 className="mt-3 text-[19px] font-bold leading-snug !text-[#0B1930] line-clamp-3">{a.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#64748B] line-clamp-2">{a.excerpt}</p>
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0B1930]">Citește <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const topic = params.get('tema') || '';
  const q = params.get('q') || '';
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ARTICLES.filter((a) => (!topic || a.topic === topic)
      && (!needle || `${a.title} ${a.excerpt}`.toLowerCase().includes(needle)));
  }, [topic, q]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
    setShown(PAGE);
  };

  const filtered = Boolean(topic || q);
  const [first, ...rest] = list;
  const grid = filtered ? list : rest;

  return (
    <CommerceShell url="https://catyai.io/blog/" title="Blog CatyAI · Comerț agentic, GEO și e-commerce" description="Ghiduri și analize despre comerțul asistat de AI, vizibilitatea produselor în Google Shopping și în asistenții AI, marketplace-uri și profitabilitatea magazinelor online.">
      <header className="bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 pt-32 pb-14 md:pt-40 md:pb-16 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Blog CatyAI</p>
            <h1 className="cc-display text-[40px] md:text-[56px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">Idei practice pentru comerțul online de azi.</h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] md:text-[18px] leading-relaxed text-[#475569]">Comerț agentic, vizibilitate în Google și în asistenții AI, marketplace-uri și profitabilitate. {ARTICLES.length} articole.</p>
          </div>
        </div>
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 pb-8 flex flex-col md:flex-row md:items-center gap-4">
          <div role="group" aria-label="Filtrează după temă" className="flex flex-wrap gap-2">
            {[{ id: '', label: 'Toate' }, ...TOPICS].map((t) => (
              <button key={t.id || 'all'} type="button" aria-pressed={topic === t.id} onClick={() => setParam('tema', t.id)} className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF7900] ${topic === t.id ? 'bg-[#0B1930] text-white' : 'bg-white text-[#334155] border border-[#E2E8F0] hover:border-[#0B1930]/30'}`}>{t.label}</button>
            ))}
          </div>
          <label className="md:ml-auto flex items-center gap-2 rounded-full bg-white border border-[#E2E8F0] px-4 py-2.5 md:w-[320px] focus-within:border-[#0B1930]">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">Caută în articole</span>
            <input type="search" value={q} onChange={(e) => setParam('q', e.target.value)} placeholder="Caută în articole" className="w-full bg-transparent text-[15px] text-[#0B1930] placeholder:text-[#94A3B8] outline-none" />
          </label>
        </div>
      </header>

      <section className="py-14 md:py-20 bg-white" aria-label="Articole">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          {!list.length && <p className="py-20 text-center text-[17px] text-[#64748B]">Niciun articol nu se potrivește. Încearcă altă temă sau alt cuvânt.</p>}
          {!filtered && first && <div className="mb-12"><Featured a={first} /></div>}
          {filtered && list.length > 0 && <p className="mb-6 text-[15px] text-[#64748B]">{list.length} {list.length === 1 ? 'articol' : 'articole'}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {grid.slice(0, shown).map((a) => <Card key={a.slug} a={a} />)}
          </div>
          {grid.length > shown && (
            <div className="mt-12 text-center">
              <button type="button" onClick={() => setShown((n) => n + PAGE)} className="rounded-full border border-[#0B1930] px-7 py-3.5 text-[15px] font-bold text-[#0B1930] hover:bg-[#0B1930] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900]">Vezi mai multe articole ({grid.length - shown})</button>
            </div>
          )}
        </div>
      </section>
    </CommerceShell>
  );
}
