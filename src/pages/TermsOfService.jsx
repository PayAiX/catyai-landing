import LegalLayout from './legal/LegalLayout';
import doc from './legal/terms.content';

// Textul anterior (engleză, PayAi-X FZE) e în istoricul git; versiunea română e în legal/terms.content.js.
export default function TermsOfService() {
  return <LegalLayout doc={doc} path="/terms" />;
}
