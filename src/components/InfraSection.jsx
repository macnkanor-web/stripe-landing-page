import './InfraSection.css'

const platformLogos = [
  { name: 'react', bg: '#0f172a' },
  { name: 'squarespace', bg: '#ffffff' },
  { name: 'woocommerce', bg: '#7f54b3' },
  { name: 'shopify', bg: '#95bf47' },
  { name: 'hubspot', bg: '#ff7a59' },
  { name: 'wordpress', bg: '#21759b' },
  { name: 'wix', bg: '#ffffff' },
  { name: 'bigcommerce', bg: '#0f172a' },
  { name: 'webflow', bg: '#4353ff' },
  { name: 'framer', bg: '#0f172a' },
]

function ArchitectureDiagram() {
  return (
    <div className="arch-diagram">
      <svg className="arch-diagram__lines" viewBox="0 0 900 420" preserveAspectRatio="none">
        <path className="arch-line" d="M 180 50 V 90 H 330 V 110" fill="none" />
        <path className="arch-line" d="M 250 50 V 90 H 330 V 110" fill="none" />
        <path className="arch-line" d="M 610 50 V 90 H 560 V 110" fill="none" />
        <path className="arch-line" d="M 700 50 V 90 H 560 V 110" fill="none" />

        <path className="arch-line" d="M 330 140 V 190 H 400" fill="none" />
        <path className="arch-line" d="M 560 140 V 190 H 500" fill="none" />

        <path className="arch-line" d="M 220 210 H 300" fill="none" />
        <path className="arch-line" d="M 380 210 H 440" fill="none" />

        <path className="arch-line" d="M 550 210 H 610" fill="none" />
        <path className="arch-line" d="M 730 210 H 790" fill="none" />

        <path className="arch-line" d="M 450 230 V 260" fill="none" />

        <path className="arch-line" d="M 450 290 V 310 H 380 V 330" fill="none" />
        <path className="arch-line" d="M 450 290 V 310 H 420 V 330" fill="none" />
        <path className="arch-line" d="M 450 290 V 310 H 480 V 330" fill="none" />
        <path className="arch-line" d="M 450 290 V 310 H 520 V 330" fill="none" />
      </svg>

      <div className="arch-node arch-node--top" style={{ left: '20%', top: '4%' }}>ERP</div>
      <div className="arch-node arch-node--top" style={{ left: '28%', top: '4%' }}>CRM</div>
      <div className="arch-node arch-node--top" style={{ left: '38%', top: '4%' }}>Subscriptions</div>
      <div className="arch-node arch-node--top" style={{ left: '58%', top: '4%' }}>Legacy billing</div>
      <div className="arch-node arch-node--top" style={{ left: '75%', top: '4%' }}>Booking system</div>

      <div className="arch-node arch-node--mid" style={{ left: '32%', top: '27%' }}>SDK</div>
      <div className="arch-node arch-node--mid" style={{ left: '58%', top: '27%' }}>Event Destinations</div>

      <div className="arch-icon-cluster" style={{ left: '3%', top: '46%' }}>
        <span className="arch-icon arch-icon--blank" />
        <img className="arch-icon" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/plaid.svg" alt="" />
        <img className="arch-icon arch-icon--dark" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/notion.svg" alt="" />
        <span className="arch-icon arch-icon--blank" />
        <img className="arch-icon arch-icon--white-bg" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/sap.svg" alt="" />
        <img className="arch-icon arch-icon--red" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/adobe.svg" alt="" />
      </div>

      <div className="arch-node arch-node--mid" style={{ left: '32%', top: '48%' }}>App Marketplace ↗</div>
      <div className="arch-node arch-node--core" style={{ left: '48%', top: '48%' }}>stripe</div>
      <div className="arch-node arch-node--mid" style={{ left: '65%', top: '48%' }}>Data Pipeline</div>

      <div className="arch-icon-cluster arch-icon-cluster--single" style={{ left: '87%', top: '46%' }}>
        <img className="arch-icon" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/snowflake.svg" alt="" />
      </div>

      <div className="arch-node arch-node--mid" style={{ left: '48%', top: '68%' }}>Orchestration</div>

      <div className="arch-node arch-node--small" style={{ left: '40%', top: '87%' }}>PSP</div>
      <div className="arch-node arch-node--small" style={{ left: '45%', top: '87%' }}>PSP</div>
      <div className="arch-node arch-node--small" style={{ left: '50%', top: '87%' }}>PSP</div>
      <div className="arch-node arch-node--small" style={{ left: '55%', top: '87%' }}>PSP</div>
    </div>
  )
}

function AnimatedWave() {
  const lines = Array.from({ length: 24 })

  return (
    <div className="wave-graphic">
      <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="wave-graphic__svg">
        <defs>
          <linearGradient id="waveGrad1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="45%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <radialGradient id="waveGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="400" cy="150" rx="260" ry="90" fill="url(#waveGlow)" />

        {lines.map((_, i) => {
          const offset = i * 5
          return (
            <path
              key={i}
              className="wave-graphic__path"
              style={{ animationDelay: `${i * 0.12}s` }}
              d={`M 0 ${150 + offset - 60} Q 200 ${60 + offset - 60} 400 ${150 + offset - 60} T 800 ${150 + offset - 60}`}
              stroke="url(#waveGrad1)"
              strokeWidth="1"
              fill="none"
              opacity={0.9 - i * 0.03}
            />
          )
        })}
      </svg>
    </div>
  )
}

function InfraSection() {
  return (
    <section className="infra">
      <div className="infra__inner container">

        <div className="infra__block">
          <h2 className="infra__headline">
            Reliable, extensible infrastructure for every stack.{' '}
            <span>Adapt Stripe to your business needs with flexible integration options.</span>
          </h2>
          <div className="infra__actions">
            <button className="infra__btn infra__btn--primary">View developer docs <span>›</span></button>
            <button className="infra__btn infra__btn--ghost">View Stripe's GitHub</button>
          </div>
        </div>

        <div className="infra__block">
          <h3 className="infra__subheadline">
            Connect to existing systems.{' '}
            <span>Orchestrate payments across multiple processors, build custom workflows, and connect to third parties using APIs, partner apps, or prebuilt integrations.</span>
          </h3>
          <ArchitectureDiagram />
        </div>

        <div className="infra__block">
          <h3 className="infra__subheadline">
            Scale with confidence.{' '}
            <span>Handle thousands of transactions per second with consistent speed and reliability, even during peak traffic periods.</span>
          </h3>
          <AnimatedWave />
          <div className="infra__stats">
            <div className="infra-stat">
              <p className="infra-stat__value infra-stat__value--gradient">500M+</p>
              <p className="infra-stat__label">API requests per day</p>
            </div>
            <div className="infra-stat">
              <p className="infra-stat__value">10K+</p>
              <p className="infra-stat__label">API requests per second</p>
            </div>
            <div className="infra-stat">
              <p className="infra-stat__value">150K+</p>
              <p className="infra-stat__label">transactions per minute</p>
            </div>
          </div>
        </div>

        <div className="infra__block">
          <h3 className="infra__subheadline">
            Choose an integration path.{' '}
            <span>With AI-powered support, rich documentation, and built-in debugging tools, you can quickly get started with the best option for your business.</span>
          </h3>
          <div className="infra__cards">
            <div className="infra-card">
              <div className="infra-card__media infra-card__media--chat">
                <div className="chat-bubble chat-bubble--in">Hi, I'm looking for a simple day cream with SPF?</div>
                <div className="chat-bubble chat-bubble--out">Sure, in that case, I'd recommend our pure glow cream!</div>
                <a              
                  href="#"
                  className="chat-bubble chat-bubble--link"
                  onClick={(e) => e.preventDefault()}
                >
                  https://buystripe.com/test_e4k3da41L
                </a>

                <div className="pay-card">
                  <p className="pay-card__name">Pure glow cream</p>
                  <p className="pay-card__price">$19.99</p>
                  <div className="pay-card__qr" />
                  <p className="pay-card__scan">Scan to pay</p>
                </div>
              </div>
              <p className="infra-card__text">
                <strong>Don't code?</strong> Set up billing, take in-person payments, or share a payment link—right from the Stripe Dashboard, no code required.
              </p>
              <a href="#" className="infra-card__link">Explore no-code ›</a>
            </div>

            <div className="infra-card">
              <div className="infra-card__media infra-card__media--logos">
                {platformLogos.map((logo) => (
                  <div className="logo-tile" style={{ background: logo.bg }} key={logo.name}>
                    <img
                      src={`https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/${logo.name}.svg`}
                      alt={logo.name}
                      className="logo-tile__img"
                    />
                  </div>
                ))}
              </div>
              <p className="infra-card__text">
                <strong>Use a pre-integrated platform.</strong> Browse our directory of platforms that integrate Stripe with website-building tools.
              </p>
              <a href="#" className="infra-card__link">See directory ›</a>
            </div>

            <div className="infra-card">
              <div className="infra-card__media infra-card__media--code">
                <pre>
{`const stripe = require('stripe')(
  'sk_test_abc123'
);
await stripe.
  accountLinks
  accounts
  applePayDomains
  applicationFees
  balances

$ node server.js && stripe listen
> Ready! Waiting for requests...`}
                </pre>
              </div>
              <p className="infra-card__text">
                <strong>Build your own integration.</strong> Use our SDKs, APIs, MCP server, and AI developer tools to build and maintain your own integration with Stripe.
              </p>
              <a href="#" className="infra-card__link">Get started ›</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default InfraSection