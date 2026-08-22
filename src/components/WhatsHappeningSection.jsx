import { useState, useRef } from 'react'
import './WhatsHappeningSection.css'
import agenticImage from '../assets/images/agentic-commerce.jpeg'
import annualLetterImage from '../assets/images/annualLetter.jpeg'
import appBuildingImage from '../assets/images/appBuilding-pics.jpeg'
import cheekyPintImage from '../assets/images/cheekypint.jpeg'
import clothSelectionImage from '../assets/images/clothselection.jpeg'
import cryptoComImage from '../assets/images/crypto.com.jpeg'
import paymentScreenImage from '../assets/images/paymentscreen.jpeg'
import tidemarkImage from '../assets/images/tidemark.jpeg'
import lightingManImage from '../assets/images/lighting-man.jpeg'

const featured = {
  id: 'acp',
  title: 'Agentic Commerce Protocol',
  image: agenticImage,
  caption: 'Make your products shoppable through AI platforms.',
  text: 'Find out how the Agentic Commerce Protocol (ACP) allows any business to accept purchases from AI platforms without requiring any major technical changes.',
}

const standardCards = [
  { id: 'annual-letter', title: 'Annual letter 2025', image: annualLetterImage },
  { id: 'cloth-selection', title: 'In the store', image: clothSelectionImage },
  { id: 'crypto-com', title: 'Crypto.com partnership', image: cryptoComImage },
  { id: 'app-building', title: 'Building the app', image: appBuildingImage },
  { id: 'payment-screen', title: 'New payment screen', image: paymentScreenImage },
  { id: 'cheeky-pint', title: 'Cheeky Pint', image: cheekyPintImage },
  { id: 'tidemark', title: 'Tidemark', image: tidemarkImage },
]

function WhatsHappeningSection() {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)

  const CARD_WIDTH = 220
  const FEATURED_WIDTH = 640
  const GAP = 16

  const maxIndex = standardCards.length

  const goPrev = () => setIndex((i) => Math.max(0, i - 1))
  const goNext = () => setIndex((i) => Math.min(maxIndex, i + 1))

  const offset = index === 0 ? 0 : FEATURED_WIDTH + GAP + (index - 1) * (CARD_WIDTH + GAP)

  return (
    <section className="whats-happening">
      <div className="whats-happening__inner container">
        <div className="whats-happening__header">
          <div>
            <h2>What's happening</h2>
            <p>See the latest from Stripe.</p>
          </div>
          <div className="carousel-nav">
            <button
              className="carousel-nav__btn"
              onClick={goPrev}
              disabled={index === 0}
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="carousel-nav__btn"
              onClick={goNext}
              disabled={index === maxIndex}
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="carousel-viewport">
          <div
            className="carousel-track"
            ref={trackRef}
            style={{ transform: `translateX(-${offset}px)` }}
          >
            <div className="wh-card wh-card--featured">
              <img className="wh-card__featured-image" src={featured.image} alt={featured.title} />
              <p className="wh-card__featured-title">{featured.title}</p>
            </div>

            {standardCards.map((card) => (
              <div className="wh-card wh-card--standard" key={card.id}>
                <div className="wh-card__image-wrap">
                  <img className="wh-card__image" src={card.image} alt={card.title} />
                </div>
                <div className="wh-card__label">{card.title}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="wh-caption-row">
          <p className="wh-caption">
            <strong>{featured.caption}</strong> {featured.text}
          </p>
          <a href="#" className="wh-readmore">Read more ›</a>
        </div>
      </div>

      <div className="book-of-week container">
        <div className="book-of-week__grid">
          <div className="book-of-week__intro">
            <p className="book-of-week__eyebrow">Book of the week</p>
            <p className="book-of-week__headline">Entrepreneurship starts with ideas.</p>
          </div>

          <div className="book-of-week__card">
            <div className="book-of-week__cover-wrap">
              <img className="book-of-week__cover" src={lightingManImage} alt="Lightning Man book cover" />
            </div>
            <div className="book-of-week__content">
              <h3>Lightning Man: The Accursed Life of Samuel F.B. Morse</h3>
              <p className="book-of-week__author">Kenneth Silverman</p>
              <p className="book-of-week__text">
                Samuel Morse spent the first half of his life trying to become a great painter and judged himself a failure at it. In 1825 his wife died while he worked away from home, and the letter announcing her illness arrived too late for him to reach the funeral. The telegraph he would go on to develop could carry a message from Washington to Baltimore in seconds by 1844. Covering decades of patent litigation and public feuds, the <u>book</u> chronicles the miserable life of a man whose invention changed the world.
              </p>

              <p className="book-of-week__note">
                For more ideas on economic progress and technological advancement, see our in-house publications:
              </p>

              <div className="book-of-week__badges">
                <span className="book-badge">
                  <span className="book-badge__icon">📖</span> Stripe Press
                </span>
                <span className="book-badge">
                  <span className="book-badge__icon">👤</span> Works in Progress
                </span>
              </div>
            </div>
            <div className="book-of-week__seal">S</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatsHappeningSection