import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import FooterV9 from '../components/FooterV9'
import GlobalHeader from '../components/GlobalHeader'

const PROTOCOL_LAYERS = [
  {
    num: '01',
    title: 'Verified business data',
    desc: 'Your business details — services, prices, hours, contacts — are published in a format AI assistants read first and trust, so they describe you accurately.',
    detail: 'Accurate · Trusted · AI-readable',
  },
  {
    num: '02',
    title: 'One consistent profile',
    desc: 'Pricing, services, FAQs, team and hours are kept consistent everywhere, so every major AI assistant gets the same, correct picture of your business.',
    detail: 'Consistent · Cross-assistant',
  },
  {
    num: '03',
    title: 'Proof it comes from you',
    desc: 'Your information is tied to your verified domain, so AI engines and partners can trust that it really comes from your business.',
    detail: 'Verified ownership',
  },
  {
    num: '04',
    title: 'Easy for AI to discover',
    desc: 'Your business identity is easy for GPT, Gemini, Claude, Perplexity and other AI assistants to find and cite — and stays current as you make changes.',
    detail: 'Discoverable · Always current',
  },
]

const METRICS = [
  { value: '9', label: 'AI Crawlers Supported' },
  { value: '<15m', label: 'Update Time' },
  { value: '24/7', label: 'Always Current' },
  { value: '99.97%', label: 'Uptime SLA' },
]

const ENDPOINTS = [
  {
    label: 'GEO Gateway',
    url: '/geo-gateway',
    desc: 'Be found and cited by AI assistants',
  },
  {
    label: 'Platform',
    url: '/platform',
    desc: 'Visible, verified and protected in AI',
  },
]

export default function ProtocolPage() {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('catyai_lang') : null
    return saved ? saved : 'en'
  })
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    localStorage.setItem('catyai_lang', lang)
  }, [lang])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <SEO
        title="Verified Business Data for AI — CatyAI"
        description="CatyAI keeps your business data verified, consistent and easy for GPT, Gemini, Claude and Perplexity to find and cite."
        canonical="https://catyai.io/protocol"
      />
      <style>{`
        .np-page { background: #010A1F; color: #f1f5f9; font-family: 'Inter', sans-serif; }

        /* Hero */
        .np-hero {
          min-height: 92vh;
          background: #010A1F;
          display: flex;
          align-items: center;
          padding: 7rem 1.5rem 5rem;
          position: relative;
          overflow: hidden;
        }
        .np-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 50% at 60% 10%, rgba(200,161,101,0.13) 0%, transparent 65%),
            radial-gradient(ellipse 40% 40% at 10% 80%, rgba(99,102,241,0.09) 0%, transparent 60%);
          pointer-events: none;
        }
        .np-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
          width: 100%;
          position: relative;
          z-index: 1;
        }

        /* Badges */
        .np-badge-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.8rem; }
        .np-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(200,161,101,0.1);
          border: 1px solid rgba(200,161,101,0.28);
          color: #C8A165;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.10em;
          text-transform: uppercase;
          padding: 0.35rem 0.85rem;
          border-radius: 100px;
        }
        .np-badge-anthropic {
          background: rgba(99,102,241,0.1);
          border: 1px solid rgba(99,102,241,0.28);
          color: #818cf8;
        }

        .np-hero-title {
          font-weight: 800;
          font-size: clamp(2.6rem, 5.5vw, 5rem);
          line-height: 1.06;
          letter-spacing: -0.03em;
          color: #f1f5f9;
          margin-bottom: 1.5rem;
        }
        .np-hero-title span { color: #C8A165; }
        .np-hero-sub {
          font-size: clamp(1rem, 1.4vw, 1.15rem);
          color: #94a3b8;
          line-height: 1.75;
          max-width: 520px;
          margin-bottom: 2.5rem;
          font-weight: 300;
        }
        .np-cta-row { display: flex; gap: 1rem; flex-wrap: wrap; }
        .np-cta-primary {
          background: #C8A165;
          color: #010A1F;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 0.85rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.2s;
        }
        .np-cta-primary:hover { background: #D4B57A; }
        .np-cta-secondary {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.18);
          color: #f1f5f9;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.85rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .np-cta-secondary:hover { border-color: #C8A165; background: rgba(200,161,101,0.06); }

        /* Visual */
        .np-visual {
          position: relative;
          height: 460px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          gap: 1.5rem;
          padding: 2rem;
        }
        .np-visual::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 60% at 50% 40%, rgba(200,161,101,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .np-node-ring {
          width: 100px;
          height: 100px;
          border: 2px solid rgba(200,161,101,0.5);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          animation: np-pulse 3s ease-in-out infinite;
          flex-shrink: 0;
          z-index: 1;
        }
        .np-node-ring::before {
          content: '';
          position: absolute;
          inset: -12px;
          border: 1px solid rgba(200,161,101,0.2);
          border-radius: 50%;
          animation: np-pulse 3s ease-in-out infinite 0.5s;
        }
        .np-node-ring::after {
          content: '';
          position: absolute;
          inset: -24px;
          border: 1px solid rgba(200,161,101,0.1);
          border-radius: 50%;
          animation: np-pulse 3s ease-in-out infinite 1s;
        }
        @keyframes np-pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        .np-node-icon { font-size: 2rem; line-height: 1; }
        .np-endpoint-pills {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          z-index: 1;
          width: 100%;
        }
        .np-endpoint-pill {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          padding: 0.55rem 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .np-endpoint-pill:hover {
          border-color: rgba(200,161,101,0.35);
          background: rgba(200,161,101,0.05);
        }
        .np-endpoint-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #22c55e;
          flex-shrink: 0;
          box-shadow: 0 0 6px rgba(34,197,94,0.6);
        }
        .np-endpoint-label {
          font-family: monospace;
          font-size: 0.72rem;
          color: #C8A165;
          letter-spacing: 0.04em;
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .np-endpoint-arrow {
          font-size: 0.65rem;
          color: #475569;
        }

        /* Metrics */
        .np-metrics {
          background: #030D26;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 3rem 1.5rem;
        }
        .np-metrics-inner {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          text-align: center;
        }
        .np-metric-val {
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 800;
          color: #C8A165;
          letter-spacing: -0.02em;
          line-height: 1;
          margin-bottom: 0.5rem;
        }
        .np-metric-label {
          font-size: 0.8rem;
          color: #64748b;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        /* Sections */
        .np-section { background: #010A1F; padding: 7rem 1.5rem; }
        .np-section-alt { background: #030D26; padding: 7rem 1.5rem; }
        .np-container { max-width: 1200px; margin: 0 auto; }
        .np-section-label {
          font-family: monospace;
          font-size: 0.72rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #C8A165;
          margin-bottom: 1rem;
        }
        .np-section-title {
          font-weight: 800;
          font-size: clamp(2rem, 3.5vw, 3rem);
          letter-spacing: -0.025em;
          line-height: 1.1;
          color: #f1f5f9;
          margin-bottom: 1.2rem;
        }
        .np-section-sub {
          font-size: 1.05rem;
          color: #94a3b8;
          line-height: 1.7;
          max-width: 560px;
          font-weight: 300;
          margin-bottom: 4rem;
        }

        /* Protocol layers */
        .np-steps { display: flex; flex-direction: column; gap: 2px; }
        .np-step {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 2.5rem;
          align-items: start;
          padding: 2.5rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: background 0.2s;
        }
        .np-step:last-child { border-bottom: none; }
        .np-step-num {
          font-family: monospace;
          font-size: 3rem;
          font-weight: 800;
          color: rgba(200,161,101,0.18);
          line-height: 1;
          padding-top: 4px;
          transition: color 0.2s;
        }
        .np-step:hover .np-step-num { color: rgba(200,161,101,0.5); }
        .np-step-title {
          font-weight: 700;
          font-size: 1.25rem;
          color: #f1f5f9;
          margin-bottom: 0.6rem;
        }
        .np-step-desc {
          font-size: 0.97rem;
          color: #94a3b8;
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 0.8rem;
        }
        .np-step-detail {
          font-family: monospace;
          font-size: 0.72rem;
          color: #C8A165;
          letter-spacing: 0.08em;
          opacity: 0.8;
        }

        /* Well-known section */
        .np-wk-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        .np-wk-title {
          font-weight: 800;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          letter-spacing: -0.025em;
          color: #f1f5f9;
          margin-bottom: 1rem;
        }
        .np-wk-sub {
          font-size: 0.97rem;
          color: #94a3b8;
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 2rem;
        }
        .np-feature-list {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .np-feature-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: #cbd5e1;
        }
        .np-feature-list li::before {
          content: '✓';
          color: #C8A165;
          font-weight: 700;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .np-endpoint-cards { display: flex; flex-direction: column; gap: 1rem; }
        .np-endpoint-card {
          background: #020C1B;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 1.5rem;
          text-decoration: none;
          transition: border-color 0.2s;
          display: block;
        }
        .np-endpoint-card:hover { border-color: rgba(200,161,101,0.4); }
        .np-endpoint-card-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.6rem;
        }
        .np-endpoint-card-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px rgba(34,197,94,0.5);
          flex-shrink: 0;
        }
        .np-endpoint-card-path {
          font-family: monospace;
          font-size: 0.8rem;
          color: #C8A165;
          letter-spacing: 0.04em;
        }
        .np-endpoint-card-desc {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.5;
        }

        /* API code block */
        .np-code-block {
          background: #020C1B;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          overflow: hidden;
        }
        .np-code-header {
          background: rgba(255,255,255,0.04);
          padding: 0.75rem 1.2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .np-code-dot { width: 10px; height: 10px; border-radius: 50%; }
        .np-code-title {
          font-family: monospace;
          font-size: 0.72rem;
          color: #475569;
          margin-left: 0.5rem;
          letter-spacing: 0.08em;
        }
        .np-code-body {
          padding: 1.5rem 1.4rem;
          font-family: 'Courier New', monospace;
          font-size: 0.78rem;
          line-height: 1.8;
          color: #94a3b8;
          white-space: pre;
          overflow-x: auto;
        }

        /* CTA */
        .np-cta-section {
          background: linear-gradient(135deg, #030D26 0%, #010A1F 100%);
          border-top: 1px solid rgba(200,161,101,0.15);
          padding: 7rem 1.5rem;
          text-align: center;
        }
        .np-cta-title {
          font-weight: 800;
          font-size: clamp(2rem, 4vw, 3.2rem);
          letter-spacing: -0.025em;
          color: #f1f5f9;
          margin-bottom: 1rem;
        }
        .np-cta-sub {
          font-size: 1.1rem;
          color: #94a3b8;
          font-weight: 300;
          margin-bottom: 2.5rem;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.7;
        }
        .np-cta-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

        /* Responsive */
        @media (max-width: 900px) {
          .np-hero-inner { grid-template-columns: 1fr; gap: 3rem; }
          .np-visual { height: auto; min-height: 320px; }
          .np-metrics-inner { grid-template-columns: repeat(2, 1fr); }
          .np-wk-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .np-step { grid-template-columns: 60px 1fr; gap: 1.5rem; }
        }
        @media (max-width: 480px) {
          .np-metrics-inner { grid-template-columns: 1fr 1fr; }
          .np-step { grid-template-columns: 1fr; gap: 0.5rem; }
          .np-step-num { font-size: 2rem; }
        }
      `}</style>

      <div className="np-page">
        <GlobalHeader lang={lang} setLang={setLang} scrolled={scrolled} />

        {/* Hero */}
        <section className="np-hero">
          <div className="np-hero-inner">
            <div>
              <div className="np-badge-row">
                <span className="np-badge">⬡ Verified business data</span>
              </div>
              <h1 className="np-hero-title">
                Your business,<br />
                <span>verified for AI.</span>
              </h1>
              <p className="np-hero-sub">
                CatyAI turns your business data into verified, AI-ready information that GPT, Gemini, Claude and Perplexity can find, trust and cite.
              </p>
              <div className="np-cta-row">
                <a href="https://app.catyai.io/register" className="np-cta-primary">Get verified</a>
                <Link to="/platform" className="np-cta-secondary">View the Platform →</Link>
              </div>
            </div>

            <div className="np-visual">
              <div className="np-node-ring">
                <span className="np-node-icon">⬡</span>
              </div>
              <div className="np-endpoint-pills">
                {ENDPOINTS.map((ep) => (
                  <a
                    key={ep.url}
                    href={ep.url}
                    className="np-endpoint-pill"
                  >
                    <span className="np-endpoint-dot" />
                    <span className="np-endpoint-label">{ep.label}</span>
                    <span className="np-endpoint-arrow">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <div className="np-metrics">
          <div className="np-metrics-inner">
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="np-metric-val">{m.value}</div>
                <div className="np-metric-label">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Protocol Layers */}
        <section className="np-section">
          <div className="np-container">
            <div className="np-section-label">What you get</div>
            <h2 className="np-section-title">Four ways AI<br />gets you right</h2>
            <p className="np-section-sub">
              Your business data becomes verifiable, well-organised and continuously up to date across every major AI assistant.
            </p>
            <div className="np-steps">
              {PROTOCOL_LAYERS.map((s) => (
                <div className="np-step" key={s.num}>
                  <div className="np-step-num">{s.num}</div>
                  <div>
                    <div className="np-step-title">{s.title}</div>
                    <div className="np-step-desc">{s.desc}</div>
                    <div className="np-step-detail">{s.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore */}
        <section className="np-section-alt">
          <div className="np-container">
            <div className="np-wk-grid">
              <div>
                <div className="np-section-label">Explore</div>
                <h2 className="np-wk-title">See it<br />in action.</h2>
                <p className="np-wk-sub">
                  Learn how CatyAI makes your business visible, verified and protected in AI answers before you get started.
                </p>
                <ul className="np-feature-list">
                  <li>Accurate business details in AI answers</li>
                  <li>Information tied to your verified domain</li>
                  <li>Updates reach AI assistants quickly</li>
                  <li>No technical work required on your side</li>
                </ul>
              </div>
              <div className="np-endpoint-cards">
                {ENDPOINTS.map((ep) => (
                  <a
                    key={ep.url}
                    href={ep.url}
                    className="np-endpoint-card"
                  >
                    <div className="np-endpoint-card-header">
                      <span className="np-endpoint-card-dot" />
                      <span className="np-endpoint-card-path">{ep.label}</span>
                    </div>
                    <div className="np-endpoint-card-desc">{ep.desc}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="np-cta-section">
          <div className="np-section-label" style={{ marginBottom: '1.2rem' }}>Get Started</div>
          <h2 className="np-cta-title">Your business,<br />native to every AI.</h2>
          <p className="np-cta-sub">
            Join 3,000+ businesses already verified with CatyAI. 14-day free trial, no credit card required.
          </p>
          <div className="np-cta-btns">
            <a href="https://app.catyai.io/register" className="np-cta-primary">Start Free Trial</a>
            <Link to="/contact" className="np-cta-secondary">Talk to Sales →</Link>
          </div>
        </section>

        <FooterV9 lang={lang} />
      </div>
    </>
  )
}
