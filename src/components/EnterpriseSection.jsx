import { useState } from 'react'
import './EnterpriseSection.css'
import HertzImage from '../assets/images/Hertz.jpeg'
import InstacartImage from '../assets/images/Instacart.jpeg'
import URBNImage from '../assets/images/URBN.jpeg'
import kioskImage from '../assets/images/kiosk.jpg.jpeg'

const stories = [
  {
    id: 'Hertz',
    icon: 'H',
    bg: '#ffcc00',
    text: 'Hertz unifies commerce with Stripe.',
    image: HertzImage,
    metrics: [
      { value: '160', label: 'countries' },
      { value: '3x', label: 'faster checkout' },
    ],
    features: ['Payments', 'Radar', 'Connect'],
  },
  {
    id: 'URBN',
    icon: 'URBN',
    bg: '#111',
    text: 'URBN consolidates $5 billion in online and in-store revenue onto Stripe.',
    image: URBNImage,
    metrics: [
      { value: '$5B', label: 'revenue consolidated' },
      { value: '12', label: 'brands unified' },
    ],
    features: ['Payments', 'Terminal', 'Issuing'],
  },
  {
    id: 'Instacart',
    icon: '🥕',
    bg: '#fff',
    text: 'Instacart powers online grocery delivery with Stripe.',
    image: InstacartImage,
    metrics: [
      { value: '80K+', label: 'stores supported' },
      { value: '99.9%', label: 'payment success rate' },
    ],
    features: ['Payments', 'Connect', 'Radar'],
  },
  {
    id: 'lemonde',
    icon: 'M',
    bg: '#111',
    text: 'Le Monde improves local and international payments with Stripe.',
    image: kioskImage,
    metrics: [
      { value: '100%', label: 'of digital and print payments powered by Stripe' },
      { value: '<3mo', label: 'to implement and go live' },
    ],
    features: ['Payments', 'Stripe Sigma', 'Radar'],
    featured: true,
  },
]

const caseStats = [
  { label: '100%', text: 'of digital and print payments powered by Stripe' },
  { label: 'Less than 3 months', text: 'to implement and go live' },
  { label: 'Products used', text: 'Payments, Stripe Sigma, and Radar' },
]

const expertCards = [
  {
    icon: '⚙️',
    title: 'Professional services.',
    text: 'Get tailored guidance from Stripe on implementation, complex integrations, or major migrations.',
    linkText: 'View services',
  },
  {
    icon: '👥',
    title: 'Stripe-certified experts.',
    text: 'Work with a Stripe consulting partner that can integrate and deploy Stripe solutions on your behalf.',
    linkText: 'View partners',
  },
  {
    icon: '❓',
    title: 'Support plans.',
    text: 'Receive ongoing assistance and day-to-day support for technical questions with tiered plans based on your needs.',
    linkText: 'View plans',
  },
]

function EnterpriseSection() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section className="enterprise">
      <div className="enterprise__inner container">
        <h2 className="enterprise__headline">
          Powering businesses of all sizes.{' '}
          <span>Run your business on a reliable platform that adapts to your needs.</span>
        </h2>

        <div className="enterprise__grid">
          <div className="enterprise__pitch">
            <h3>Transform your enterprise with agile financial infrastructure</h3>
            <button className="enterprise__cta">Stripe for enterprises <span>›</span></button>
          </div>
          <p className="enterprise__stat">
            50% of Fortune 100 companies have used Stripe to grow their businesses—from expanding internationally to reimagining the customer experience.
          </p>
        </div>

        <div className="enterprise__accordion">
          {stories.map((story) => {
            const isOpen = openId === story.id

            return (
              <div className="accordion-item" key={story.id}>
                <button
                  className="accordion-row"
                  onClick={() => toggle(story.id)}
                  aria-expanded={isOpen}
                >
                  <span className="accordion-logo" style={{ background: story.bg }}>
                    {story.icon}
                  </span>
                  <span className="accordion-text">{story.text}</span>
                  <span className={`accordion-toggle ${isOpen ? 'is-open' : ''}`}>+</span>
                </button>

                <div
                  className="accordion-panel"
                  style={{ maxHeight: isOpen ? '700px' : '0px' }}
                >
                  <div className="accordion-content">
                    <a href="#" className="accordion-readmore">Read the story ›</a>

                    <img className="accordion-image" src={story.image} alt={story.text} />

                    <div className="accordion-details">
                      {story.metrics.map((m) => (
                        <div className="accordion-metric" key={m.label}>
                          <span className="accordion-metric-value">{m.value}</span>
                          <span className="accordion-metric-label">{m.label}</span>
                        </div>
                      ))}
                      <div className="accordion-features">
                        {story.features.map((f) => (
                          <span className="accordion-feature" key={f}>{f}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="enterprise__casestats">
          {caseStats.map((stat, i) => (
            <div className="enterprise__casestat" key={i}>
              <span className="enterprise__casestat-label">{stat.label}</span>{' '}
              <span className="enterprise__casestat-text">{stat.text}</span>
            </div>
          ))}
        </div>

        <div className="enterprise__experts">
          <h3 className="enterprise__experts-title">Realize value faster with dedicated experts</h3>
          <div className="enterprise__experts-grid">
            {expertCards.map((card, i) => (
              <div className="enterprise__expert-card" key={i}>
                <span className="enterprise__expert-icon">{card.icon}</span>
                <p className="enterprise__expert-text">
                  <strong>{card.title}</strong> {card.text}
                </p>
                <a href="#" className="enterprise__expert-link">{card.linkText} ›</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default EnterpriseSection