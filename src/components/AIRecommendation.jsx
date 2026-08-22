import { useState } from 'react'
import './AIRecommendation.css'

const MAX_CHARS = 500

function AIRecommendation() {
  const [prompt, setPrompt] = useState('')

  const strength = Math.min(prompt.length / MAX_CHARS, 1)

  return (
    <section className="ai-rec">
      <div className="ai-rec__inner container">
        <h2 className="ai-rec__title">Get Stripe product recommendations</h2>
        <p className="ai-rec__subtext">
          Enter your company's URL, or tell us what you sell and how you sell it.
        </p>

        <div className="ai-rec__box">
          <textarea
            className="ai-rec__textarea"
            placeholder="Sell software subscriptions to our clients..."
            value={prompt}
            maxLength={MAX_CHARS}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
          />

          <div className="ai-rec__toolbar">
            <div className="ai-rec__strength">
              <span
                className="ai-rec__strength-dot"
                style={{ opacity: 0.3 + strength * 0.7 }}
              />
              <span className="ai-rec__strength-label">Input strength:</span>
            </div>

            <div className="ai-rec__tags">
              <button type="button" className="ai-rec__tag">Business website</button>
              <button type="button" className="ai-rec__tag">What you sell</button>
              <button type="button" className="ai-rec__tag">How you charge</button>
              <button type="button" className="ai-rec__tag">Who you sell to</button>
            </div>

            <span className="ai-rec__count">{prompt.length}/{MAX_CHARS}</span>

            <button type="button" className="ai-rec__submit" aria-label="Submit">
              ↑
            </button>
          </div>
        </div>

        <p className="ai-rec__disclaimer">
          By messaging, you understand how <a href="#">Stripe uses AI</a> and acknowledge our{' '}
          <a href="#">Privacy Policy</a>.
        </p>
      </div>
    </section>
  )
}

export default AIRecommendation