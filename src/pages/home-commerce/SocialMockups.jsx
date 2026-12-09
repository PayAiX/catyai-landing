import {
  Bookmark, ChevronRight, Globe, Heart, MessageCircle, MoreHorizontal, Music2, Plus, Search, Send, Share2,
  ShoppingBag, ThumbsUp,
} from 'lucide-react';
import { useT } from '../../i18n';

// Reconstituiri ale interfețelor Facebook, Instagram și TikTok (anatomia formatelor publicitare), NU capturi
// din producție. Produsele: fotografii originale din catalogul GoTrendy.ro (partener), afișate nemodificate
// (object-contain); prețurile sunt din feedul public la 8.12.2026. Fără contoare de like-uri sau rezultate.

const GT = (n) => `/brand/img/cases/gt-${n}.webp`;
// Pagina și contul fictive + textele interfețelor, pe limbă (i18n, 9.12.2026). Prețurile rămân aceleași (lei → RON).
const COPY = {
  ro: {
    page: 'Magazinul tău', handle: 'magazinul.tau', site: 'magazinultau.ro', cur: 'lei', sponsored: 'Sponsorizat', buy: 'Cumpără acum',
    fb: { text: 'Furla Preziosa, apă de parfum 100 ml. Acum la 244,00 lei.', alt: 'Apă de parfum Furla Preziosa 100 ml, cu cutia, fotografie originală GoTrendy.ro', actions: ['Îmi place', 'Comentează', 'Distribuie'] },
    ig: { alt: 'Colier Emma & Chloé Havana, fotografie originală GoTrendy.ro', tag: 'Colier Havana', caption: 'Colier Havana, de la Emma & Chloé.' },
    tt: { alt: 'Ruj CTZN Code Red Kirmizi, fotografie originală GoTrendy.ro', tabs: ['Urmărite', 'Pentru tine'], name: 'Ruj CTZN Code Red Kirmizi', view: 'Vezi', sound: 'Sunet original' },
  },
  en: {
    page: 'Your Store', handle: 'your.store', site: 'yourstore.com', cur: 'RON', sponsored: 'Sponsored', buy: 'Shop now',
    fb: { text: 'Furla Preziosa, eau de parfum 100 ml. Now 244,00 RON.', alt: 'Furla Preziosa eau de parfum 100 ml with box, original GoTrendy.ro photo', actions: ['Like', 'Comment', 'Share'] },
    ig: { alt: 'Emma & Chloé Havana necklace, original GoTrendy.ro photo', tag: 'Havana necklace', caption: 'The Havana necklace, by Emma & Chloé.' },
    tt: { alt: 'CTZN Code Red Kirmizi lipstick, original GoTrendy.ro photo', tabs: ['Following', 'For You'], name: 'CTZN Code Red Kirmizi lipstick', view: 'View', sound: 'Original sound' },
  },
};

function Product({ name, alt, className = '' }) {
  return <img src={GT(name)} alt={alt} width="600" height="600" loading="lazy" className={`object-contain mix-blend-multiply ${className}`} />;
}

export function FacebookAd() {
  const c = useT(COPY);
  const PAGE = c.page;
  return (
    <div className="w-full rounded-[18px] bg-white ring-1 ring-black/10 overflow-hidden text-[#050505] text-left">
      <div className="flex items-center gap-2.5 px-3.5 pt-3">
        <span className="grid place-items-center w-9 h-9 rounded-full bg-[#0B1930] text-[13px] font-bold text-white" aria-hidden="true">M</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[14px] font-semibold">{PAGE}</span>
          <span className="flex items-center gap-1 text-[12px] text-[#65676B]">{c.sponsored} · <Globe className="w-3 h-3" aria-hidden="true" /></span>
        </span>
        <MoreHorizontal className="w-5 h-5 text-[#65676B]" aria-hidden="true" />
      </div>
      <p className="px-3.5 pt-2.5 pb-3 text-[14px] leading-snug">{c.fb.text}</p>
      <div className="aspect-square bg-[#F2EEEA] grid place-items-center">
        <Product name="furla" alt={c.fb.alt} className="w-[78%] h-[78%]" />
      </div>
      <div className="flex items-center gap-3 bg-[#F0F2F5] px-3.5 py-2.5">
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[11.5px] uppercase text-[#65676B]">{c.site}</span>
          <span className="block truncate text-[15px] font-semibold">Furla Preziosa EDP 100 ml</span>
          <span className="block text-[13px] text-[#65676B]">244,00 {c.cur} <span className="line-through">350,90 {c.cur}</span></span>
        </span>
        <span className="shrink-0 rounded-md bg-[#E4E6EB] px-3 py-2 text-[14px] font-semibold">{c.buy}</span>
      </div>
      <div className="grid grid-cols-3 border-t border-[#E4E6EB] text-[13.5px] font-semibold text-[#65676B]" aria-hidden="true">
        <span className="flex items-center justify-center gap-1.5 py-2.5"><ThumbsUp className="w-4 h-4" />{c.fb.actions[0]}</span>
        <span className="flex items-center justify-center gap-1.5 py-2.5"><MessageCircle className="w-4 h-4" />{c.fb.actions[1]}</span>
        <span className="flex items-center justify-center gap-1.5 py-2.5"><Share2 className="w-4 h-4" />{c.fb.actions[2]}</span>
      </div>
    </div>
  );
}

export function InstagramPost() {
  const c = useT(COPY);
  const HANDLE = c.handle;
  return (
    <div className="w-full rounded-[18px] bg-white ring-1 ring-black/10 overflow-hidden text-[#000] text-left">
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <span className="grid place-items-center w-8 h-8 rounded-full bg-[linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)] p-[2px]" aria-hidden="true"><span className="grid place-items-center w-full h-full rounded-full bg-[#0B1930] text-[11px] font-bold text-white ring-2 ring-white">M</span></span>
        <span className="min-w-0 flex-1 leading-tight"><span className="block text-[13.5px] font-semibold">{HANDLE}</span><span className="block text-[11.5px] text-[#737373]">{c.sponsored}</span></span>
        <MoreHorizontal className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="relative aspect-[4/5] bg-[#EEF1F4] grid place-items-center">
        <Product name="colier" alt={c.ig.alt} className="w-[82%] h-[82%]" />
        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[11.5px] font-semibold text-white">1/3</span>
        <span className="absolute left-4 bottom-4 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 text-[12px] font-semibold shadow-sm">
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />{c.ig.tag} · 67,70 {c.cur}
        </span>
      </div>
      <div className="flex items-center justify-between border-b border-[#EFEFEF] px-3 py-2.5 text-[13.5px] font-semibold text-[#0095F6]">{c.buy}<ChevronRight className="w-4 h-4" aria-hidden="true" /></div>
      <div className="flex items-center gap-3.5 px-3 pt-2.5" aria-hidden="true">
        <Heart className="w-[22px] h-[22px]" /><MessageCircle className="w-[22px] h-[22px]" /><Send className="w-[22px] h-[22px]" />
        <span className="flex flex-1 justify-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#0095F6]" /><span className="w-1.5 h-1.5 rounded-full bg-[#C7C7C7]" /><span className="w-1.5 h-1.5 rounded-full bg-[#C7C7C7]" /></span>
        <Bookmark className="w-[22px] h-[22px]" />
      </div>
      <p className="px-3 pt-2 pb-3.5 text-[13.5px] leading-snug"><span className="font-semibold">{HANDLE}</span> {c.ig.caption}</p>
    </div>
  );
}

export function TikTokVideo() {
  const c = useT(COPY);
  const HANDLE = c.handle;
  return (
    <div className="relative w-full aspect-[9/16] rounded-[18px] overflow-hidden bg-black text-white text-left ring-1 ring-black/10">
      <img src={GT('ruj')} alt={c.tt.alt} width="600" height="600" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0)_22%,rgba(0,0,0,0)_55%,rgba(0,0,0,0.65)_100%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-3 flex items-center justify-center gap-4 text-[13px] font-semibold" aria-hidden="true">
        <span className="text-white/70">{c.tt.tabs[0]}</span><span className="border-b-2 border-white pb-0.5">{c.tt.tabs[1]}</span>
        <Search className="absolute right-3 w-4 h-4" />
      </div>
      <div className="absolute right-2.5 bottom-24 flex flex-col items-center gap-4 [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.55))]" aria-hidden="true">
        <span className="relative grid place-items-center w-9 h-9 rounded-full bg-[#0B1930] text-[12px] font-bold ring-2 ring-white">M<Plus className="absolute -bottom-2 w-4 h-4 rounded-full bg-[#FE2C55] p-0.5" strokeWidth={3} /></span>
        <Heart className="w-7 h-7 fill-white" /><MessageCircle className="w-7 h-7 fill-white" /><Bookmark className="w-7 h-7 fill-white" /><Share2 className="w-7 h-7" />
      </div>
      <div className="absolute inset-x-3 bottom-3 space-y-2">
        <p className="text-[13.5px] font-semibold">@{HANDLE}</p>
        <p className="text-[12.5px] leading-snug text-white/90">{c.tt.name}.</p>
        <div className="flex items-center gap-2 rounded-md bg-white/95 p-1.5 pr-2 text-[#161823]">
          <span className="w-9 h-9 shrink-0 rounded bg-white grid place-items-center"><Product name="ruj" alt="" className="w-full h-full" /></span>
          <span className="min-w-0 flex-1 leading-tight"><span className="block truncate text-[12px] font-semibold">{c.tt.name}</span><span className="block text-[12px] font-bold text-[#FE2C55]">60,48 {c.cur}</span></span>
          <span className="shrink-0 rounded bg-[#FE2C55] px-2 py-1 text-[11px] font-bold text-white">{c.tt.view}</span>
        </div>
        <p className="flex items-center gap-1.5 text-[11.5px] text-white/80"><Music2 className="w-3.5 h-3.5" aria-hidden="true" />{c.tt.sound} · {HANDLE}</p>
      </div>
    </div>
  );
}
