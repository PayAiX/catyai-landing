import { BRAND_MARKS } from './brandMarks';
import { useLocale } from '../../i18n';

// Marca unui canal: SVG oficial din Simple Icons (CC0), monocrom; altfel iconiță neutră de categorie.
export default function ChannelMark({ item, muted }) {
  const locale = useLocale();
  const color = muted ? '#94A3B8' : '#0B1930';
  if (item.mark) {
    return <svg viewBox="0 0 24 24" className={item.mark === 'woocommerce' ? 'w-11 h-11' : 'w-7 h-7'} fill={color} role="img" aria-label={locale === 'en' ? `${item.name} logo` : `Logo ${item.name}`}><path d={BRAND_MARKS[item.mark]} /></svg>;
  }
  const Icon = item.icon;
  return <Icon className="w-7 h-7" style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
}
