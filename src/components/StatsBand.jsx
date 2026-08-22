import { useState } from 'react';
import './StatsBand.css';

const stats = [
  { value: '135+', label: 'currencies and payment methods supported' },
  { value: '$1.9T', label: 'in payments volume processed in 2025' },
  { value: '99.999%', label: 'historical uptime for Stripe services' },
  { value: '200M+', label: 'active subscriptions managed on Stripe Billing' },
];

const themes = [
  { id: 'pre-dawn', label: 'Pre-dawn', icon: '🌘' },
  { id: 'sunrise', label: 'Sunrise', icon: '🌅' },
  { id: 'daytime', label: 'Daytime', icon: '☀️' },
  { id: 'dusk', label: 'Dusk', icon: '🌆' },
  { id: 'sunset', label: 'Sunset', icon: '🌇' },
  { id: 'night', label: 'Night', icon: '🌙' },
];

const rays = Array.from({ length: 120 }, (_, i) => {
  const angle = -90 + (i - 60) * 1.6;
  const length = 380 + Math.random() * 520;
  return { angle, length };
});

function StatsBand() {
  const [theme, setTheme] = useState('daytime');
  const [open, setOpen] = useState(false);

  const current = themes.find((t) => t.id === theme);

  return (
    <section className="stats-band" data-theme={theme}>
      <h2 className="stats-band__heading">
        The backbone
        <br />
        of global commerce
      </h2>

      <div className="stats-band__grid">
        {stats.map((stat, i) => (
          <div className="stats-band__item" key={stat.label}>
            <p
              className={`stats-band__number ${
                i === 0 ? 'stats-band__number--strong' : ''
              }`}
            >
              {stat.value}
            </p>
            <p className="stats-band__label">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="stats-band__scene">
        <div className="starburst__glow" />
        <div className="starburst">
          {rays.map((r, i) => (
            <span
              key={i}
              className="starburst__ray"
              style={{
                transform: `rotate(${r.angle}deg)`,
                '--ray-length': `${r.length}px`,
              }}
            />
          ))}
        </div>

        <div className="theme-switcher">
          <button
            className="theme-switcher__toggle"
            onClick={() => setOpen((v) => !v)}
          >
            {current.icon}
          </button>

          {open && (
            <ul className="theme-switcher__menu">
              {themes.map((t) => (
                <li key={t.id}>
                  <button
                    className={t.id === theme ? 'is-active' : ''}
                    onClick={() => {
                      setTheme(t.id);
                      setOpen(false);
                    }}
                  >
                    <span>{t.icon}</span> {t.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default StatsBand;