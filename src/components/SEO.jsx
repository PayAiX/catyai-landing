import { Helmet } from 'react-helmet-async';
import { ID, inLanguage, legacyNodes, organizationNode, pageId, plainText, websiteNode } from '../seo/graph';
import { canonicalUrl } from '../i18n';

// Metadate + un singur graf JSON-LD per pagină (Organization și WebSite cu @id stabil, WebPage,
// BreadcrumbList, FAQPage și entitățile proprii paginii). Fără meta keywords și fără ratinguri.

// Imaginea de partajare (1200×630): logo CatyAI + mesajul comercial; nume nou ca să nu fie servită din cache-ul vechi.
const OG_ALT = {
  ro: 'CatyAI — Commercial Intelligence OS. Inteligență comercială. Decizii mai bune. Creștere profitabilă.',
  en: 'CatyAI — Commercial Intelligence OS. Commercial intelligence. Better decisions. Profitable growth.',
};

const defaultMeta = {
  title: 'CatyAI — Commercial Intelligence OS pentru magazine online',
  description: 'CatyAI pune ordine în catalogul de produse, îl distribuie în Google Shopping, pe marketplace-uri și în asistenții AI și arată ce produse și campanii aduc profit.',
  image: 'https://catyai.io/catyai-og-20261209-v2.png',
  url: 'https://catyai.io/',
};

const ref = (id) => ({ '@id': id });

function articleNode({ article, title, seo, url }) {
  const isBrand = !article.author || article.author === 'CatyAI';
  const author = article.authorPerson
    ? ref(article.authorPerson)
    : isBrand ? ref(ID.org) : { '@type': article.authorType || 'Person', name: article.author };
  return {
    '@type': article.type || 'Article',
    '@id': `${url}#article`,
    headline: title,
    description: seo.description,
    image: seo.image,
    author,
    publisher: ref(ID.org),
    datePublished: article.publishedTime,
    dateModified: article.modifiedTime || article.publishedTime,
    mainEntityOfPage: ref(pageId(url)),
    isPartOf: ref(pageId(url)),
    ...(article.tags?.length ? { keywords: article.tags.join(', ') } : {}),
  };
}

function legacyServiceNode(service, url) {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    description: service.description,
    provider: ref(ID.org),
    areaServed: { '@type': 'Country', name: 'Romania' },
    ...(service.price && { offers: { '@type': 'Offer', price: service.price, priceCurrency: 'EUR' } }),
    ...(service.features && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: service.name,
        itemListElement: service.features.map((f) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f } })),
      },
    }),
  };
}

function legacyProductNode(product, url) {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${url}#software`,
    name: product.name,
    description: product.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url,
    publisher: ref(ID.org),
    ...(product.price && { offers: { '@type': 'Offer', price: product.price, priceCurrency: 'EUR' } }),
  };
}

export default function SEO({
  title,
  description,
  image,
  url,
  canonical = null, // alias vechi pentru `url` (paginile legacy trimit canonical=)
  type = 'website',
  article = null,
  breadcrumbs = null,
  faq = null,
  service = null,  // { name, description, price, features }
  product = null,  // { name, description, price }
  jsonLd = null,   // obiect JSON-LD arbitrar al paginii (pagini vechi)
  graph = [],      // noduri suplimentare pentru graful paginii (@id stabile, vezi src/seo/graph.js)
  about = null,    // @id-ul entității principale a paginii
  pageType = 'WebPage',
  lang = 'en',     // limba paginii → <html lang>
  alternates = null // { en: url, ro: url } → perechi hreflang (x-default = en)
}) {
  // Unele pagini au deja „| CatyAI” în titlu; nu îl dublăm.
  const titleHasBrand = title && /catyai/i.test(title);
  const seo = {
    title: title ? (titleHasBrand ? title : `${title} | CatyAI`) : defaultMeta.title,
    description: description || defaultMeta.description,
    image: image || defaultMeta.image,
    url: canonicalUrl(url || canonical || defaultMeta.url),
  };
  const pageUrl = seo.url;

  const breadcrumbNode = breadcrumbs ? {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: canonicalUrl(item.url) })),
  } : null;

  // Doar întrebările afișate efectiv pe pagină.
  const faqNode = faq?.length ? {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    isPartOf: ref(pageId(pageUrl)),
    inLanguage: inLanguage(lang),
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: plainText(item.question),
      acceptedAnswer: { '@type': 'Answer', text: plainText(item.answer) },
    })),
  } : null;

  const webPageNode = {
    '@type': pageType,
    '@id': pageId(pageUrl),
    url: pageUrl,
    name: seo.title,
    description: seo.description,
    inLanguage: inLanguage(lang),
    isPartOf: ref(ID.website),
    publisher: ref(ID.org),
    primaryImageOfPage: { '@type': 'ImageObject', url: seo.image },
    ...(about ? { about: ref(about) } : {}),
    ...(breadcrumbNode ? { breadcrumb: ref(breadcrumbNode['@id']) } : {}),
  };

  const nodes = [
    organizationNode(),
    websiteNode(),
    webPageNode,
    breadcrumbNode,
    faqNode,
    article ? articleNode({ article, title: seo.title, seo, url: pageUrl }) : null,
    service ? legacyServiceNode(service, pageUrl) : null,
    product ? legacyProductNode(product, pageUrl) : null,
    ...graph,
    ...legacyNodes(jsonLd),
  ].filter(Boolean);

  const structuredData = { '@context': 'https://schema.org', '@graph': nodes };

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={seo.url} />
      {alternates && Object.entries(alternates).map(([hl, href]) => (
        <link key={hl} rel="alternate" hrefLang={hl} href={canonicalUrl(href)} />
      ))}
      {alternates?.en && <link rel="alternate" hrefLang="x-default" href={canonicalUrl(alternates.en)} />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:image:secure_url" content={seo.image} />
      {seo.image === defaultMeta.image && <meta property="og:image:type" content="image/png" />}
      {seo.image === defaultMeta.image && <meta property="og:image:width" content="1200" />}
      {seo.image === defaultMeta.image && <meta property="og:image:height" content="630" />}
      <meta property="og:image:alt" content={seo.image === defaultMeta.image ? (OG_ALT[lang] ?? OG_ALT.en) : seo.title} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:site_name" content="CatyAI" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      <meta name="twitter:image:alt" content={seo.image === defaultMeta.image ? (OG_ALT[lang] ?? OG_ALT.en) : seo.title} />

      {article && (
        <>
          <meta property="article:published_time" content={article.publishedTime} />
          {article.modifiedTime && <meta property="article:modified_time" content={article.modifiedTime} />}
          <meta property="article:author" content={article.author || 'CatyAI'} />
          {article.tags?.map((tag, i) => (
            <meta key={i} property="article:tag" content={tag} />
          ))}
        </>
      )}

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}
