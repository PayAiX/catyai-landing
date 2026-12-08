import { Sparkles, ShoppingBag, Scale, MessagesSquare } from 'lucide-react';
import { topicLabel } from './blogData';

// Copertă de articol: imaginea proprie, dacă există; altfel o copertă tipografică în identitatea CatyAI
// (fără fotografii stoc). Varianta e stabilă per articol, derivată din slug.

const ICONS = { agentic: Sparkles, ecommerce: ShoppingBag, comparatii: Scale, asistenti: MessagesSquare };
const TONES = [
  ['#0B1930', '#FF7900'],
  ['#071222', '#FF9A3D'],
  ['#13284A', '#FF7900'],
];

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export default function BlogCover({ article, className = '', priority = false }) {
  if (article.cover) {
    return (
      <img src={article.cover} alt="" width="1200" height="675" loading={priority ? 'eager' : 'lazy'} decoding="async" className={`w-full h-full object-cover ${className}`} />
    );
  }
  const h = hash(article.slug);
  const [bg, accent] = TONES[h % TONES.length];
  const Icon = ICONS[article.topic] ?? Sparkles;
  const cx = 60 + (h % 30);
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`} style={{ background: bg }} aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`g${h}`} cx={`${cx}%`} cy="0%" r="80%"><stop offset="0" stopColor={accent} stopOpacity="0.45" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
          <pattern id={`p${h}`} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#fff" strokeOpacity="0.05" strokeWidth="0.4" /></pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#p${h})`} />
        <rect width="160" height="90" fill={`url(#g${h})`} />
        <circle cx={120 - (h % 40)} cy={70} r={28 + (h % 12)} fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="0.6" />
        <circle cx={120 - (h % 40)} cy={70} r={16 + (h % 8)} fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="0.6" />
      </svg>
      <div className="absolute inset-0 flex flex-col justify-between p-[7%]">
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-white/10 text-white"><Icon className="w-5 h-5" strokeWidth={1.75} /></span>
        <span className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: accent }}>{topicLabel(article.topic)}</span>
      </div>
    </div>
  );
}
