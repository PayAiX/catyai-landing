// Text cu [legături](url) și **îngroșat**, fără HTML brut (folosit în paginile legale și în FAQ).

const LINK = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

// Text cu [legături](url) și **îngroșat**; fără HTML brut.
export default function Rich({ text }) {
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

