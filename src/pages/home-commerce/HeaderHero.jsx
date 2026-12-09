import { HeroSpotlight } from './HeroSignature';

// Navigația principală e în SiteHeader (redesign P0, 9.12.2026); numele vechi rămâne pentru importuri.
export { SiteHeader as CommerceHeader } from './SiteHeader';

export function Hero() {
  return <HeroSpotlight />;
}

// Command Center (secțiunea platformei, mai jos în pagină).
export { default as PlatformShowcase } from './command-center/CommandCenter';
