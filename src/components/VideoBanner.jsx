import './VideoBanner.css'

function VideoBanner() {
  return (
    <section className="video-banner">
      <div className="video-banner__glow" />
      <div className="video-banner__inner container">
        <p className="video-banner__eyebrow">Stripe Sessions</p>
        <h2 className="video-banner__title">
          See what's new in payments, straight from the people building it.
        </h2>
        <button className="video-banner__cta">
          <span className="video-banner__play">▶</span>
          Watch the keynote
        </button>
      </div>
    </section>
  )
}

export default VideoBanner