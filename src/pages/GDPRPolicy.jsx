import LegalLayout from './legal/LegalLayout';
import doc from './legal/gdpr.content';

// Textul anterior (engleză, PayAi-X FZE) e în istoricul git; versiunea română e în legal/gdpr.content.js.
export default function GDPRPolicy() {
  return <LegalLayout doc={doc} path="/gdpr" />;
}
