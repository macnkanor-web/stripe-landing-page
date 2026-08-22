import './PlatformSection.css'

const guides = [
  {
    icon: '▷',
    title: 'Get to market faster.',
    text: 'Launch and scale payments products with lower operational overhead using embedded components and no-code tools.',
  },
  {
    icon: '↗',
    title: 'Grow new lines of revenue.',
    text: 'Monetize platform transactions—including payments, card interchange, and financing fees.',
  },
  {
    icon: '🛡',
    title: 'Manage platform risk.',
    text: 'Stay ahead of global regulations with tools for compliance, credit risk, fraud prevention, and account security.',
  },
]

const logos = ['mindbody', 'JOBBER', 'substack', 'lightspeed']

function PlatformSection() {
  return (
    <section className="platform">
      <div className="platform__inner container">
        <div className="platform__grid">
          <div className="platform__pitch">
            <h2>Make your SaaS platform a complete financial operating system</h2>
            <button className="platform__cta">Stripe for platforms <span>›</span></button>
          </div>
          <p className="platform__stat">
            From the Fortune 100 to the Forbes Cloud 100, vertical SaaS platforms use Stripe to expand their product offerings with embedded payments and financial services.
          </p>
        </div>

        <div className="platform__diagram">
          <div className="diagram-browser">
            <div className="diagram-browser__bar">
              <span className="diagram-browser__dot" />
              <span className="diagram-browser__dot" />
              <span className="diagram-browser__dot" />
              <span className="diagram-browser__url">dashboard.zenflow.com</span>
            </div>
            <div className="diagram-browser__body">
              <div className="diagram-sidebar">
                <p className="diagram-sidebar__brand">Zenflow</p>
                <p className="diagram-sidebar__item">Home</p>
                <p className="diagram-sidebar__item diagram-sidebar__item--active">Payments</p>
                <p className="diagram-sidebar__item">Reporting</p>
                <p className="diagram-sidebar__item">Settings</p>
              </div>
              <div className="diagram-main">
                <p className="diagram-main__hello">Hello, Daybreak Yoga</p>
                <div className="diagram-block diagram-block--wide" />
                <div className="diagram-block-row">
                  <div className="diagram-block" />
                  <div className="diagram-block" />
                </div>
                <div className="diagram-block diagram-block--wide" />
              </div>
            </div>
          </div>

          <div className="diagram-card diagram-card--banner">
            <p className="diagram-card__title">Notification banner</p>
            <p className="diagram-card__text">Show a banner listing required actions for risk and onboarding.</p>
            <code className="diagram-card__code">stripeConnectInstance.create('notification-banner');</code>
          </div>

          <div className="diagram-card diagram-card--payouts">
            <p className="diagram-card__text">a connected account to initiate payouts.</p>
            <code className="diagram-card__code">('payouts');</code>
          </div>

          <div className="diagram-card diagram-card--payments">
            <p className="diagram-card__title">Payments</p>
            <p className="diagram-card__text">Show a list of payments with export, refund, and dispute capabilities.</p>
            <code className="diagram-card__code">stripeConnectInstance.create('payments');</code>
          </div>

          <div className="diagram-card diagram-card--capital">
            <p className="diagram-card__title">Capital financing promotion</p>
            <p className="diagram-card__text">Show a connected account's financing offer and allow them to apply.</p>
            <code className="diagram-card__code">stripeConnectInstance.create('capital-financing-promotion');</code>
          </div>
        </div>

        <div className="platform__guides">
          {guides.map((g) => (
            <div className="platform-guide" key={g.title}>
              <span className="platform-guide__icon">{g.icon}</span>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <a href="#" className="platform-guide__link">Read the guide ›</a>
            </div>
          ))}
        </div>

        <div className="platform__testimonial">
          <div className="platform-testimonial__avatar" />
          <blockquote>
            "With Stripe, we have a global technology partner to help our customers—from Canadian yoga studios to British boxing classes—keep growing and evolving in a new wellness world."
          </blockquote>
          <p className="platform-testimonial__attribution">
            <strong>Kurtis Moyer,</strong> Lead Product Manager of Payments, Mindbody
          </p>
          <a href="#" className="platform-testimonial__link">Read the story ›</a>
        </div>

        <div className="platform__logos">
          {logos.map((logo) => (
            <span className="platform-logo" key={logo}>{logo}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PlatformSection