import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner container">
        <p className="hero-stat">Global GDP running on Stripe: <span>1.6980174%</span></p>

        <h1 className="hero-headline">
          Financial infrastructure to grow{' '}
          <span className="hero-highlight">
            your revenue. Accept payments, offer financial services, and
            implement custom revenue models—from your first transaction to
            your billionth.
          </span>
        </h1>

        <div className="hero-actions">
          <button className="hero-cta-primary">Get started <span>›</span></button>
          <button className="hero-cta-secondary">
            <span className="google-icon">G</span> Sign up with Google
          </button>
        </div>
      </div>

      <div className="hero-gradient"></div>
    </section>
  )
}

export default Hero