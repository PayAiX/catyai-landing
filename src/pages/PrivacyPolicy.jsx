import LegalLayout from './legal/LegalLayout';
import doc from './legal/privacy.content';

// Textul anterior (engleză, PayAi-X FZE) e în istoricul git; versiunea română e în legal/privacy.content.js.
export default function PrivacyPolicy() {
  return <LegalLayout doc={doc} path="/privacy" />;
}
