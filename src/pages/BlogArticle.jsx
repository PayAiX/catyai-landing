import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import BlogCover from './blog/BlogCover';
import { blogArticles, topicLabel } from './blog/blogData';
import articleContent from '../data/articleContent.json';
import { AUDIT_URL } from '../data/links';

// Pagina de articol. Conținutul HTML vine din articleContent.json (sursă proprie, sincronizată de
// scripts/sync-blog-articles.mjs) și e randat ca până acum; aici se schimbă doar prezentarea.

function Related({ items }) {
  if (!items.length) return null;
  return (
    <section className="py-16 md:py-20 bg-[#F5F7FA]" aria-labelledby="cc-related">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <h2 id="cc-related" className="cc-display text-[28px] md:text-[36px] font-extrabold tracking-tight !text-[#0B1930] mb-8">Citește și</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((a) => (
            <Link key={a.slug} to={`/blog/${a.slug}/`} className="group flex flex-col rounded-[24px] bg-white border border-[#E2E8F0] overflow-hidden hover:shadow-[0_30px_60px_-36px_rgba(11,25,48,0.5)] transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF7900]">
              <div className="aspect-[16/9] overflow-hidden"><BlogCover article={a} /></div>
              <div className="p-6">
                <p className="text-[13px] font-semibold text-[#B45309]">{topicLabel(a.topic)}</p>
                <h3 className="mt-2 text-[18px] font-bold leading-snug !text-[#0B1930] line-clamp-3">{a.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BlogArticle() {
  const { slug } = useParams();
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return <Navigate to="/blog/" replace />;

  const content = articleContent[slug];
  const html = content?.content;
  const sameTopic = blogArticles.filter((a) => a.slug !== slug && a.topic === article.topic);
  const related = (sameTopic.length >= 3 ? sameTopic : blogArticles.filter((a) => a.slug !== slug)).slice(0, 3);
  const url = `https://catyai.io/blog/${slug}`;

  return (
    <CommerceShell
      url={url}
      title={`${article.title} · Blog CatyAI`}
      description={content?.metaDescription || article.excerpt}
      seo={{
        image: article.cover ? `https://catyai.io${article.cover}` : 'https://catyai.io/catyai-og-20261209.png',
        type: 'article',
        article: { type: 'BlogPosting', publishedTime: article.dateIso || article.date, modifiedTime: article.dateModified, author: 'CatyAI', tags: article.keywords },
        breadcrumbs: [
          { name: 'Acasă', url: 'https://catyai.io/' },
          { name: 'Blog', url: 'https://catyai.io/blog/' },
          { name: article.title, url },
        ],
      }}
    >
      {/* Articolul e descris o singură dată (BlogPosting, din SEO); schema veche Article din conținut nu se mai repetă. */}
      {content?.schema && content.schema['@type'] !== 'Article' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(content.schema) }} />}
      {content?.faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(content.faqSchema) }} />}

      <header className="bg-[#F5F7FA]">
        <div className="mx-auto max-w-[920px] px-5 md:px-8 pt-32 md:pt-40 pb-10">
          <Link to="/blog/" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#475569] hover:text-[#0B1930]"><ArrowLeft className="w-4 h-4" aria-hidden="true" />Toate articolele</Link>
          <p className="mt-8 text-[13px] font-bold uppercase tracking-[0.16em] text-[#FF7900]">{topicLabel(article.topic)}</p>
          <h1 className="mt-4 cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.08] !text-[#0B1930]">{article.title}</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-[#475569]">{article.excerpt}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#64748B]">
            <span className="font-semibold text-[#0B1930]">CatyAI</span>
            <time dateTime={article.dateIso ?? undefined}>{article.dateLabel}</time>
            <span className="inline-flex items-center gap-1"><Clock3 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />{article.readLabel}</span>
          </p>
        </div>
        <div className="mx-auto max-w-[1120px] px-5 md:px-8">
          <div className="aspect-[21/9] rounded-[28px] overflow-hidden translate-y-10 shadow-[0_40px_80px_-50px_rgba(11,25,48,0.6)]"><BlogCover article={article} priority /></div>
        </div>
      </header>

      <div className="bg-white pt-24 pb-16">
        {html
          ? <article className="cc-prose mx-auto max-w-[760px] px-5 md:px-8" dangerouslySetInnerHTML={{ __html: html }} />
          : <p className="mx-auto max-w-[760px] px-5 md:px-8 text-[17px] text-[#64748B]">Conținutul acestui articol nu este încă disponibil. <Link to="/blog/" className="font-semibold text-[#0B1930] underline underline-offset-4">Vezi celelalte articole</Link>.</p>}
      </div>

      <section className="bg-white pb-20">
        <div className="mx-auto max-w-[1120px] px-5 md:px-8">
          <div className="rounded-[32px] bg-[#0B1930] p-8 md:p-12 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <h2 className="cc-display text-[26px] md:text-[34px] font-extrabold tracking-tight leading-tight !text-white">Vrei să vezi cum arată catalogul tău pentru Google și pentru asistenții AI?</h2>
              <p className="mt-3 text-[16.5px] leading-relaxed text-white/70">Solicită o analiză a catalogului: îți arătăm ce produse pierd vizibilitate și de ce.</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <a href={AUDIT_URL} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-6 py-3.5 text-[15px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Solicită analiza <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <Related items={related} />
    </CommerceShell>
  );
}
