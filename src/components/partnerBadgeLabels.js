/**
 * Etichetele badge-urilor de lângă ofertă/CTA — O SINGURĂ sursă pentru catyai.io.
 *
 * Reguli:
 * - FĂRĂ logo-uri, FĂRĂ „powered by / recommended by / certified by".
 * - OpenAI și Anthropic NU se prezintă ca parteneri oficiali — doar ca
 *   tehnologii utilizate.
 * - Poziție: LÂNGĂ ofertă/CTA, nu în footer.
 */
export function partnerBadges(locale = 'en') {
  return locale === 'ro'
    ? [
        'Comparison Shopping Service aprobat de Google',
        'Tehnologii utilizate: Claude (Anthropic), OpenAI',
      ]
    : [
        'Google-approved Comparison Shopping Service',
        'Technologies we use: Claude (Anthropic), OpenAI',
      ]
}
