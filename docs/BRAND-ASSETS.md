# BRAND-ASSETS — logo-urile platformelor din ecosistemul CatyAI

Fișierele se află în `public/images/brands/<categorie>/`. Sunt găzduite local, fără hotlinking. Au culorile originale și nu au fost modificate (nici redesenate, nici generate cu AI).
Inventar făcut pe 9.12.2026 de CLAUDE LANDING (PR #150). Afișarea se face în `src/pages/home-commerce/brandEcosystem.js`.

**Tipuri de sursă:**
- **OFICIAL**: descărcat de pe site-ul sau din kitul de brand al titularului mărcii.
- **WIKIMEDIA**: reproducere publicată pe Wikimedia Commons. Licența de pe Commons privește fișierul SVG; marca rămâne a titularului. Trebuie înlocuit cu fișierul oficial atunci când îl obține ownerul.

Drepturi: toate mărcile aparțin titularilor. CatyAI le folosește ca să-și identifice parteneriatele, integrările și tehnologiile folosite, cu respectarea ghidurilor de brand. Pagina afișează mențiunea „Mărcile și logo-urile aparțin proprietarilor lor.”

| Categorie | Fișier | Sursă | Tip | Afișat pe site |
|---|---|---|---|---|
| ai | `ai/openai.svg` (wordmark negru) | https://cdn.openai.com/brand/openai-logos.zip (de pe openai.com/brand) | OFICIAL | Da: parteneriate |
| ai | `ai/openai-blossom.svg` (simbol negru) | același kit OpenAI | OFICIAL | Da: GPT, ChatGPT Ads |
| ai | `ai/anthropic.svg` | commons.wikimedia.org/wiki/File:Anthropic_logo.svg (Public domain pe Commons) | WIKIMEDIA | Da: parteneriate |
| ai | `ai/claude.svg` | commons.wikimedia.org/wiki/File:Claude_AI_logo.svg (Public domain pe Commons) | WIKIMEDIA | Da: tehnologii AI |
| advertising | `advertising/google-shopping.svg` (wordmark 2024) | commons.wikimedia.org/wiki/File:Google_Shopping_logo_(2024).svg (Public domain pe Commons; 9.484 B, descărcat 9.12.2026 cu aprobarea ownerului) | WIKIMEDIA | Da: banda din hero |
| commerce | `commerce/gomag.svg` | SVG-ul din antetul gomag.ro (9.12.2026), curățat: doar cele 8 trasee, culorile din pagină (#132E5D, #E42226) | OFICIAL (site) | Da: banda din hero, ecosistem |
| ai | `ai/gemini.svg` | commons.wikimedia.org/wiki/File:Google_Gemini_logo_2025.svg | WIKIMEDIA | Nu: Gemini nu apare în rutarea LLM a platformei |
| advertising | `advertising/google-ads.svg` | commons.wikimedia.org/wiki/File:Google_Ads_logo.svg | WIKIMEDIA | Da |
| advertising | `advertising/meta.svg` | commons.wikimedia.org/wiki/File:Meta_Platforms_Inc._logo.svg | WIKIMEDIA | Da (planificat) |
| advertising | `advertising/tiktok.svg` | commons.wikimedia.org/wiki/File:TikTok_logo.svg | WIKIMEDIA | Da (planificat) |
| advertising | `advertising/facebook.svg` (simbolul „f”, 2019) | commons.wikimedia.org/wiki/File:Facebook_f_logo_(2019).svg (Public domain pe Commons) | WIKIMEDIA | Da: Social Commerce |
| advertising | `advertising/instagram.svg` (glif 2016, gradient) | commons.wikimedia.org/wiki/File:Instagram_logo_2016.svg (Public domain pe Commons) | WIKIMEDIA | Da: Social Commerce |
| commerce | `commerce/shopify.svg` | https://shopify-assets.shopifycdn.com/static/brand-assets/shopify-primary-logo.zip (de pe shopify.com/brand-assets) | OFICIAL | Da (parțial) |
| commerce | `commerce/woocommerce.svg` (logo „Woo”) | https://woocommerce.com/wp-content/themes/woo/images/woo-logo.svg (de pe woocommerce.com/style-guide) | OFICIAL | Da (parțial) |
| marketplace | `marketplace/emag.svg` | logo-ul din antetul emag.ro (s13emagst.akamaized.net/layout/ro/images/logo//59/88362.svg) | OFICIAL (site) | Da |
| marketplace | `marketplace/trendyol.svg` | commons.wikimedia.org/wiki/File:Trendyol_logo.svg (trendyol.com refuză descărcarea automată, 403) | WIKIMEDIA | Da |
| finance | `finance/fgo-white.svg` (varianta albă) | logo-ul din antetul fgo.ro (/Assets/conta-cloud/imagini/fgo_logo_white.svg) | OFICIAL (site) | Nu: integrare neconfirmată în cod |
| infrastructure | `infrastructure/cloudflare.svg` | https://www.cloudflare.com/img/logo-cloudflare-dark.svg | OFICIAL | Nu (bibliotecă) |
| infrastructure | `infrastructure/aws.svg` | commons.wikimedia.org/wiki/File:Amazon_Web_Services_Logo.svg (Apache 2.0 pe Commons) | WIKIMEDIA | Nu (bibliotecă) |

## Lipsesc: necesită acțiunea ownerului
| Marcă | De ce lipsește | Unde se obține |
|---|---|---|
| Google CSS Partner (insignă) | Necesită autentificare în portalul CSS Partners | Portalul Google CSS Partners, contul CatyAI. Până atunci, pe site apare doar textul. |
| Google Partner | Certificare neconfirmată, deci nu se afișează | Google Partners, doar dacă statutul e valid |
| Google Merchant Center | Nu există un fișier public; Google Brand Resource Center cere aprobare | Google Brand Resource Center |
| SmartBill | Singurul SVG public e varianta aniversară „19 ani”; PNG-ul standard e blocat pentru descărcarea automată | Echipa SmartBill (kit de presă) |
| ChatGPT (wordmark) | Kitul public OpenAI conține logo-urile OpenAI (wordmark + Blossom), nu wordmark-ul ChatGPT | openai.com/brand |
| Insignele de partener Anthropic și OpenAI | Pachetul `OpenAI-Partnership-Templates-2025.zip` (descărcat pentru owner) conține șabloane PSB pentru comunicarea parteneriatelor; Anthropic nu publică un kit similar | Owner, din documentele de parteneriat |

## Note de utilizare

- Google: logo-urile Google Shopping și Google Ads apar în grupul „Platforme și tehnologii utilizate”, fără a sugera aprobare din partea Google; insigna Google CSS Partner rămâne text până la fișierul oficial și dreptul de utilizare.
- Google Merchant Center: nu există fișier pe Commons; rămâne text până la Google Brand Resource Center.

## Verificări de securitate
Toate SVG-urile au fost verificate pentru `<script>`, handleri `on*`, `javascript:` și referințe externe: nu există niciunul. Arhivele au fost despachetate într-un director izolat; în repo au intrat doar fișierele SVG enumerate mai sus.
