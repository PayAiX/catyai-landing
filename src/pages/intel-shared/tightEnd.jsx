// Plus Jakarta Sans 800 are spațiu lateral mare la „.” și „,” (≈0,13em): în titlurile mari punctul
// final pare despărțit („bune .”). Punem doar ultimul semn într-un span cu kerning optic (.cc-end).
// Același rezultat în HTML-ul prerandat și la hidratare (funcție pură de text).
export function tightEnd(text) {
  if (typeof text !== 'string' || !/[.,]$/.test(text)) return text;
  return (
    <>
      {text.slice(0, -1)}
      <span className="cc-end">{text.slice(-1)}</span>
    </>
  );
}
