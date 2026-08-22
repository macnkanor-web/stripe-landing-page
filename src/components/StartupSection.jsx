import { useState, useRef } from 'react'
import './StartupSection.css'
import lovableImage from '../assets/images/Lovable.jpeg'
import gammaImage from '../assets/images/Gamma.jpeg'
import runwayImage from '../assets/images/Runway.jpeg'
import supabaseImage from '../assets/images/Supabase.jpeg'
import linearImage from '../assets/images/Linear.jpeg'
import elevenlabsImage from '../assets/images/11ElevenLabs.jpeg'
import browserbaseImage from '../assets/images/Browserbase.jpeg'
import decagonImage from '../assets/images/Decagon.jpeg'

const cards = [
  {
    id: 'lovable',
    name: 'Lovable',
    image: lovableImage,
    caption: 'Lovable grows into a vibe-coding juggernaut with Stripe.',
    linkText: "Read Lovable's story",
  },
  {
    id: 'gamma',
    name: 'Gamma',
    image: gammaImage,
    caption: 'Gamma expands to $100M ARR and 70 million users with Stripe.',
    linkText: "Read Gamma's story",
  },
  {
    id: 'runway',
    name: 'runway',
    image: runwayImage,
    caption: 'Runway protects developer time with no-code solutions from Stripe.',
    linkText: "Read Runway's story",
  },
  {
    id: 'supabase',
    name: 'supabase',
    image: supabaseImage,
    caption: 'Supabase delivers its backend service to 150 countries with Stripe.',
    linkText: "Read Supabase's story",
  },
  {
    id: 'linear',
    name: 'Linear',
    image: linearImage,
    caption: 'Linear partners with Stripe to handle billing and payments.',
    linkText: "Read Linear's story",
  },
  {
    id: 'elevenlabs',
    name: '11ElevenLabs',
    image: elevenlabsImage,
    caption: 'ElevenLabs grows into a $3B AI audio leader with Stripe.',
    linkText: 'Watch the video',
  },
  {
    id: 'browserbase',
    name: 'Browserbase',
    image: browserbaseImage,
    caption: 'Browserbase offers usage-based billing for an AI agent browser with Stripe.',
    linkText: "Read Browserbase's story",
  },
  {
    id: 'decagon',
    name: 'Decagon',
    image: decagonImage,
    caption: 'Decagon decreases support costs by 65% with Stripe-integrated automation.',
    linkText: "Read Decagon's story",
  },
]

const CARD_WIDTH = 260
const CARD_GAP = 24

function StartupSection() {
  const [index, setIndex] = useState(0)
  const trackRef = useRef(null)

  const maxIndex = Math.max(0, cards.length - 4)

  const goPrev = () => setIndex((i) => Math.max(0, i - 1))
  const goNext = () => setIndex((i) => Math.min(maxIndex, i + 1))

  const offset = index * (CARD_WIDTH + CARD_GAP)

  return (
    <section className="startup">
      <div className="startup__inner container">
        <div className="startup__grid">
          <div className="startup__pitch">
            <h2>Build a foundation for your startup that enables faster growth</h2>
            <button className="startup__cta">Stripe for startups <span>›</span></button>
          </div>
          <p className="startup__stat">
            From stablecoin pioneers to 88% of the Forbes AI 50, Stripe helps startups build what's next on easy-to-integrate financial infrastructure.
          </p>
        </div>

        <div className="startup__nav">
          <button
            className="startup__arrow"
            onClick={goPrev}
            disabled={index === 0}
            aria-label="Previous"
          >
            ←
          </button>
          <button
            className="startup__arrow"
            onClick={goNext}
            disabled={index === maxIndex}
            aria-label="Next"
          >
            →
          </button>
        </div>

        <div className="startup__viewport">
          <div
            className="startup__track"
            ref={trackRef}
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {cards.map((card) => (
              <div className="startup-card" key={card.id}>
                <div className="startup-card__image-wrap">
                  <img className="startup-card__image" src={card.image} alt={card.name} />
                </div>
                <p className="startup-card__caption">{card.caption}</p>
                <a href="#" className="startup-card__link">{card.linkText} ›</a>
              </div>
            ))}
          </div>
        </div>

        <div className="startup__programs">
          <div className="startup-program startup-program--purple">
            <p className="startup-program__text">
              <strong>Stripe Startups program.</strong> Access financial benefits, a focused community, and expert resources to help you grow your business.
            </p>
            <a href="#" className="startup-program__link">Apply now ›</a>
          </div>
          <div className="startup-program startup-program--orange">
            <p className="startup-program__text">
              <strong>Stripe Atlas.</strong> Incorporate and get everything you need to fundraise, bank, and accept payments in two business days.
            </p>
            <a href="#" className="startup-program__link">Start your company ›</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StartupSection