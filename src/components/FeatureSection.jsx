import './FeatureSection.css';

function ExpandIcon() {
  return (
    <span className="feature-card__expand" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="14" height="14">
        <path
          d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function FeatureSection() {
  return (
    <section className="feature-section">
      <div className="feature-section__intro">
        <h2>
          Flexible solutions for every business model.{' '}
          <span>
            Grow your business with a comprehensive set of payments and
            financial tools—designed to work individually or together.
          </span>
        </h2>
      </div>

      <div className="feature-row feature-row--two">
        <div className="feature-card feature-card--orange">
          <ExpandIcon />
          <h3>Accept and optimize payments globally—online and in person</h3>
          <div className="feature-card__mock feature-card__mock--payment">
            <div className="mock-phone">
              <p className="mock-phone__label">Pay Roastery</p>
              <p className="mock-phone__amount">$5.46</p>
              <p className="mock-phone__hint">Tap, insert, or swipe to pay</p>
              <div className="mock-phone__line" />
              <div className="mock-phone__line" />
              <button className="mock-phone__btn">Continue</button>
            </div>
          </div>
        </div>

        <div className="feature-card feature-card--purple">
          <ExpandIcon />
          <h3>Enable any billing model</h3>
          <div className="feature-card__mock feature-card__mock--billing">
            <div className="mock-panel">
              <p className="mock-panel__title">Pro Plan</p>
              <p className="mock-panel__sub">Billed monthly</p>
              <div className="mock-panel__bar" />
            </div>
            <div className="mock-panel mock-panel--chart">
              <p className="mock-panel__sub">Tokens used</p>
              <div className="mock-chart">
                {[40, 65, 30, 80, 55, 90, 45, 70].map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="feature-row feature-row--three">
        <div className="feature-card feature-card--blue">
          <ExpandIcon />
          <h3>Monetize through agentic commerce</h3>
          <div className="feature-card__mock feature-card__mock--chat">
            <div className="mock-chatbubble">
              Here are a few comfy essentials that pair well:
            </div>
            <div className="mock-products">
              <div className="mock-product">
                <div className="mock-product__thumb mock-product__thumb--shirt" />
                <p>Deluxe Shirt</p>
                <span>$26.00</span>
              </div>
              <div className="mock-product">
                <div className="mock-product__thumb mock-product__thumb--hoodie" />
                <p>Essential Hoodie</p>
                <span>$48.00</span>
              </div>
            </div>
            <button className="mock-buy-btn">Buy now</button>
          </div>
        </div>

        <div className="feature-card feature-card--green">
          <ExpandIcon />
          <h3>Create a card issuing program</h3>
          <div className="feature-card__mock feature-card__mock--issuing">
            <div className="mock-visa-card">
              <span className="mock-visa-card__chip" />
              <span className="mock-visa-card__logo">VISA</span>
            </div>
          </div>
        </div>

        <div className="feature-card feature-card--pink">
          <ExpandIcon />
          <h3>Access borderless money movement</h3>
          <div className="feature-card__mock feature-card__mock--globe">
            <div className="mock-dotmap" />
          </div>
        </div>
      </div>

      <div className="feature-row feature-row--one">
        <div className="feature-card feature-card--navy feature-card--wide">
          <ExpandIcon />
          <h3>
            Embed payments
            <br />
            in your platform
          </h3>
          <div className="feature-card__mock feature-card__mock--embed">
            <div className="mock-checkout">
              <p className="mock-checkout__title">Daybreak Yoga</p>
              <p className="mock-checkout__sub">
                Order Summary — Unlimited yoga subscription
              </p>
              <div className="mock-checkout__row">
                <span>Yearly</span>
                <span>$999.00/year</span>
              </div>
              <button className="mock-checkout__btn">Pay $999.00</button>
            </div>
            <div className="mock-table">
              <p className="mock-table__title">Connected Accounts</p>
              <div className="mock-table__row">
                <span>Vital Flow</span>
                <span>$71,562.98</span>
              </div>
              <div className="mock-table__row">
                <span>Daybreak Yoga</span>
                <span>$7,880.00</span>
              </div>
              <div className="mock-table__row">
                <span>Sacred Space</span>
                <span>$24,569.09</span>
              </div>
              <div className="mock-table__row">
                <span>Harmony Flow</span>
                <span>$294,869.65</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;