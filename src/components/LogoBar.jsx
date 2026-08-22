import { useRef } from 'react';
import './LogoBar.css';

const ICON_BASE = 'https://cdn.simpleicons.org';

const logos = [
  { name: 'Dropbox', slug: 'dropbox' },
  { name: 'HubSpot', slug: 'hubspot' },
  { name: 'Nvidia', slug: 'nvidia' },
  { name: 'Coinbase', slug: 'coinbase' },
  { name: 'Google', slug: 'google' },
  { name: 'Shopify', slug: 'shopify' },
  { name: 'Spotify', slug: 'spotify' },
  { name: 'Netflix', slug: 'netflix' },
  { name: 'Airbnb', slug: 'airbnb' },
  { name: 'DoorDash', slug: 'doordash' },
];

function LogoBar() {
  const track = [...logos, ...logos];
  const scrollerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  const onPointerDown = (e) => {
    isDragging.current = true;
    scrollerRef.current.classList.add('is-dragging');
    startX.current = e.clientX;
    startScroll.current = scrollerRef.current.scrollLeft;
  };

  const onPointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - startX.current;
    scrollerRef.current.scrollLeft = startScroll.current - dx;
  };

  const stopDragging = () => {
    isDragging.current = false;
    scrollerRef.current?.classList.remove('is-dragging');
  };

  return (
    <section className="logo-bar">
      <div className="logo-bar__fade logo-bar__fade--left" />
      <div className="logo-bar__fade logo-bar__fade--right" />
      <div
        className="logo-bar__scroller container"
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDragging}
        onPointerLeave={stopDragging}
      >
        <div className="logo-bar__track">
          {track.map(({ name, slug }, i) => (
            <span className="logo-bar__item" key={`${name}-${i}`} title={name}>
              <img
                className="logo-bar__icon"
                src={`${ICON_BASE}/${slug}`}
                alt={name}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoBar;