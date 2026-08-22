import './CTASection.css'

const footerColumns = [
  {
    title: 'Products and pricing',
    links: ['Pricing', 'Atlas', 'Authorization Boost', 'Billing', 'Capital', 'Capital for platforms', 'Checkout', 'Climate', 'Connect', 'Crypto', 'Crypto Onramp', 'Data Pipeline', 'Elements', 'Financial Connections', 'Global Payouts', 'Identity', 'Invoicing', 'Issuing', 'Link', 'Managed Payments', 'Payment links', 'Payment methods', 'Payments', 'Radar', 'Revenue Recognition', 'Stripe Sigma', 'Subscriptions', 'Tax', 'Terminal', 'Treasury', 'Treasury for platforms', 'Usage-based billing'],
  },
  {
    title: 'Solutions',
    links: ['Enterprises', 'Startups', 'Agentic commerce', 'Crypto', 'Ecommerce', 'Embedded finance', 'Finance automation', 'Global businesses', 'In-app payments', 'Marketplaces', 'Money management', 'Platforms', 'SaaS', 'AI companies', 'Creator economy', 'Gaming', 'Hospitality, travel, and leisure', 'Insurance', 'Media and entertainment', 'Nonprofits', 'Professional services', 'Public sector', 'Retail'],
  },
  {
    title: 'Integrations and custom solutions',
    links: ['Stripe App Marketplace', 'Stripe Partner ecosystem', 'Professional services'],
    secondTitle: 'Resources',
    secondLinks: ['Product roadmap', 'Guides', 'Customer stories', 'Blog', 'Community', 'Sessions annual conference', 'Privacy and terms', 'Prohibited and restricted businesses', 'Licenses', 'Sitemap', 'Cookie settings', 'Your privacy choices', 'More resources'],
  },
  {
    title: 'Developers',
    links: ['Documentation', 'API reference', 'API status', 'API changelog', 'Libraries and SDKs', 'Stripe Projects', 'Developer blog'],
  },
  {
    title: 'Company',
    links: ['Careers', 'Newsroom', 'Stripe Press', 'Contact sales'],
    secondTitle: 'Support',
    secondLinks: ['Get support', 'Managed support plans', 'CA residents: +1 888 926 2289'],
    signIn: true,
  },
]

function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-section__inner container">
        <div className="cta-grid">
          <div className="cta-primary">
            <h2>Ready to get started?</h2>
            <p>Create an account instantly, or contact us to design a custom package for your business.</p>
            <div className="cta-primary__buttons">
              <button className="cta-btn cta-btn--primary">Start now <span>›</span></button>
              <button className="cta-btn cta-btn--ghost">Contact sales</button>
            </div>
          </div>

          <div className="cta-features">
            <div className="cta-feature">
              <span className="cta-feature__icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20.59 13.41L11 3.83V3H3v8h.83l9.58 9.59a2 2 0 002.83 0l4.35-4.35a2 2 0 000-2.83z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <circle cx="7" cy="7" r="1.5" fill="currentColor" />
                </svg>
              </span>
              <h3>See what you pay</h3>
              <p>Integrated per-transaction pricing with no hidden fees.</p>
              <a href="#" className="cta-feature__link">Pricing details <span className="arrow">›</span></a>
            </div>

            <div className="cta-feature">
              <span className="cta-feature__icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <path d="M8 9l3 3-3 3M13 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3>Start building</h3>
              <p>Get up and running with Stripe in as little as 10 minutes.</p>
              <a href="#" className="cta-feature__link">Integration options <span className="arrow">›</span></a>
            </div>
          </div>
        </div>

        <div className="mega-footer">
          {footerColumns.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>

              {col.secondTitle && (
                <>
                  <h4 className="footer-col__second-title">{col.secondTitle}</h4>
                  <ul>
                    {col.secondLinks.map((link) => (
                      <li key={link}><a href="#">{link}</a></li>
                    ))}
                  </ul>
                </>
              )}

              {col.signIn && (
                <a href="#" className="footer-col__signin">Sign in ›</a>
              )}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <button className="footer-lang">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            United States (English)
          </button>
          <p className="footer-copyright">© {new Date().getFullYear()} Stripe, LLC.</p>
        </div>
      </div>
    </section>
  )
}

export default CTASection