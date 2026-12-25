import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { MapPin, Phone } from 'lucide-react';

import { BurgerArt, CobblerArt, Divider, FishArt, OnionArt, SkilletArt } from '@/components/line-art';
import { address, mapsHref, menuCategories, phoneHref, timeline } from '@/data';
import { useReveal } from '@/hooks/use-reveal';
import { hoursStatus } from '@/lib/hours';
import { gallery, hero, neonSign, nowPhoto, plates, thenPhoto, type Photo } from '@/photos';

const categoryArt = [SkilletArt, BurgerArt, OnionArt, FishArt, CobblerArt];
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function Picture({ photo, eager = false }: { photo: Photo; eager?: boolean }) {
  return (
    <img
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      style={{ objectPosition: photo.focus }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
    />
  );
}

/** Arrow, Home and End keys for a tab list. */
function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabProps = (index: number) => ({
    ref: (node: HTMLButtonElement | null) => {
      refs.current[index] = node;
    },
    type: 'button' as const,
    role: 'tab',
    'aria-selected': active === index,
    tabIndex: active === index ? 0 : -1,
    onClick: () => setActive(index),
    onKeyDown: (event: KeyboardEvent) => {
      const next = {
        ArrowRight: index + 1,
        ArrowDown: index + 1,
        ArrowLeft: index - 1,
        ArrowUp: index - 1,
        Home: 0,
        End: count - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const wrapped = (next + count) % count;
      setActive(wrapped);
      refs.current[wrapped]?.focus();
    },
  });

  return { active, tabProps };
}

function CallButton({ testId, children }: { testId: string; children?: ReactNode }) {
  return (
    <a className="button button-primary" href={phoneHref} data-testid={testId}>
      <Phone aria-hidden="true" />
      {children ?? 'Call (254) 778-9954'}
    </a>
  );
}

function DirectionsButton({ testId }: { testId: string }) {
  return (
    <a className="button button-secondary" href={mapsHref} target="_blank" rel="noreferrer" data-testid={testId}>
      <MapPin aria-hidden="true" />
      Get directions
    </a>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState(() => hoursStatus());
  const plateTabs = useTabs(plates.length);
  const menuTabs = useTabs(menuCategories.length);
  const stripRef = useRef<HTMLUListElement>(null);
  useReveal();

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(hoursStatus()), 60_000);
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeMobileNav = () => setMobileOpen(false);
  const scrollStrip = (direction: 1 | -1) => {
    const strip = stripRef.current;
    strip?.scrollBy({ left: direction * strip.clientWidth * 0.8 });
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="wordmark" href="#top" aria-label="The Old Jody's Restaurant home" data-testid="link-home">
            The Old Jody’s
          </a>
          <nav id="mobile-navigation" className={`nav-links${mobileOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#plates" onClick={closeMobileNav} data-testid="link-plates">House plates</a>
            <a href="#menu" onClick={closeMobileNav} data-testid="link-menu">Menu</a>
            <a href="#story" onClick={closeMobileNav} data-testid="link-story">Story</a>
            <a href="#visit" onClick={closeMobileNav} data-testid="link-directions">Visit</a>
          </nav>
          <CallButton testId="link-call-header" />
          <button
            className="mobile-toggle"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">Temple’s table since 1963</h1>
              <p className="hero-lede">
                Hand-breaded chicken fried steak from the Franks family, feeding Temple since 1958.
              </p>
              <div className="actions">
                <CallButton testId="link-call-hero" />
                <DirectionsButton testId="link-directions-hero" />
              </div>
              <dl className="hero-facts">
                <div>
                  <dt>{status.message}</dt>
                  <dd>Monday to Saturday, 10 AM to 9 PM. Closed Sunday</dd>
                </div>
                <div>
                  <dt>Cash or Check Only</dt>
                  <dd>Please come prepared</dd>
                </div>
              </dl>
            </div>
            <figure className="hero-photo">
              <Picture photo={hero} eager />
              <div className="hero-sign">
                <Picture photo={neonSign} eager />
              </div>
              <figcaption>Look for the blue hat on South 1st</figcaption>
            </figure>
          </div>
        </section>

        <section className="section plates" id="plates" aria-labelledby="plates-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <h2 id="plates-title">What folks come in for</h2>
              <p>Pick a plate.</p>
            </div>
            <div className="plate-stage" data-reveal>
              <div className="plate-list" role="tablist" aria-label="House plates" aria-orientation="vertical">
                {plates.map((plate, index) => (
                  <button
                    key={plate.id}
                    id={`plate-tab-${plate.id}`}
                    aria-controls={`plate-panel-${plate.id}`}
                    className="plate-tab"
                    data-testid={`tab-plate-${plate.id}`}
                    {...plateTabs.tabProps(index)}
                  >
                    {plate.name}
                  </button>
                ))}
              </div>
              {plates.map((plate, index) => (
                <div
                  key={plate.id}
                  className="plate-panel"
                  id={`plate-panel-${plate.id}`}
                  role="tabpanel"
                  aria-labelledby={`plate-tab-${plate.id}`}
                  hidden={plateTabs.active !== index}
                >
                  <figure>
                    <Picture photo={plate.photo} />
                  </figure>
                  <div className="plate-note">
                    <p>{plate.note}</p>
                    {plate.price && <p className="plate-price">{plate.price}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section menu" id="menu" aria-labelledby="menu-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <h2 id="menu-title">From the menu</h2>
              <p>Call for current pricing and seasonal specials.</p>
            </div>
            <div className="menu-board" data-reveal>
              <div className="menu-tabs" role="tablist" aria-label="Menu categories" data-testid="menu-category-tabs">
                {menuCategories.map((category, index) => {
                  const Art = categoryArt[index];
                  return (
                    <button
                      key={category.label}
                      id={`menu-tab-${index}`}
                      aria-controls={`menu-panel-${index}`}
                      className="menu-tab"
                      data-testid={`tab-menu-${index}`}
                      {...menuTabs.tabProps(index)}
                    >
                      <Art />
                      <span>{category.label}</span>
                    </button>
                  );
                })}
              </div>
              {menuCategories.map((category, index) => (
                <div
                  key={category.label}
                  className="menu-panel"
                  id={`menu-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`menu-tab-${index}`}
                  hidden={menuTabs.active !== index}
                  tabIndex={0}
                  data-testid={`panel-menu-${index}`}
                >
                  {category.note && <p className="menu-subnote">{category.note}</p>}
                  <ul className="menu-grid">
                    {category.items.map((item) => (
                      <li
                        className="menu-item"
                        key={item.name}
                        data-testid={`menu-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      >
                        <div className="menu-item-line">
                          <span className="menu-item-name">{item.name}</span>
                          {item.price && (
                            <>
                              <span className="leader" aria-hidden="true" />
                              <span className="menu-price">{item.price}</span>
                            </>
                          )}
                        </div>
                        {item.detail && <span className="menu-item-detail">{item.detail}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        <section className="section story" id="story" aria-labelledby="story-title">
          <div className="container story-grid">
            <div className="story-side">
              <h2 id="story-title">A table passed down</h2>
              <figure data-reveal>
                <Picture photo={thenPhoto} />
                <figcaption>Jody’s Big Burger, 1960s</figcaption>
              </figure>
              <figure data-reveal>
                <Picture photo={nowPhoto} />
                <figcaption>The Old Jody’s, 2020</figcaption>
              </figure>
            </div>
            <div>
              <ol className="timeline" aria-label="The Franks family timeline">
                {timeline.map((event) => (
                  <li key={event.year} data-reveal>
                    <span className="timeline-year">{event.year}</span>
                    <p>{event.text}</p>
                  </li>
                ))}
              </ol>
              <p className="signoff" data-reveal>Y’all come back.</p>
            </div>
          </div>
        </section>

        <section className="section room" aria-labelledby="room-title">
          <div className="container section-heading" data-reveal>
            <h2 id="room-title">Around the diner</h2>
            <div className="strip-controls">
              <button type="button" onClick={() => scrollStrip(-1)}>Previous</button>
              <button type="button" onClick={() => scrollStrip(1)}>Next</button>
            </div>
          </div>
          <ul className="strip" ref={stripRef} tabIndex={0} aria-label="Photos from The Old Jody’s">
            {gallery.map((photo) => (
              <li key={photo.src}>
                <Picture photo={photo} />
              </li>
            ))}
          </ul>
        </section>

        <section className="section visit" id="visit" aria-labelledby="visit-title">
          <div className="container visit-grid">
            <div data-reveal>
              <h2 id="visit-title">Come on by</h2>
              <p className="visit-address">
                {address}
                <br />
                Between Avenue L and Avenue M, off I-35 Exit 301
              </p>
              <div className="actions">
                <CallButton testId="link-call-visit" />
                <DirectionsButton testId="link-google-maps" />
              </div>
              <div className="directions">
                <details>
                  <summary>From I-35 South, heading north</summary>
                  <p>Exit 301, keep right at fork to merge onto W Central Ave, right onto N 3rd St, bear left onto 1st St, follow a few blocks; restaurant is on the left between Avenue L and Avenue M.</p>
                </details>
                <details>
                  <summary>From I-35 North, heading south</summary>
                  <p>Exit 301, left onto Airport Rd / W Central Ave, right onto N 3rd St, bear left onto 1st St; restaurant is on the left between Avenue L and Avenue M.</p>
                </details>
              </div>
            </div>

            <div className="check" data-reveal>
              <h3>Hours at the counter</h3>
              <p className="check-status" aria-live="polite">{status.message}</p>
              <ul>
                {week.map((day, index) => {
                  const isToday = status.day === (index + 1) % 7;
                  return (
                    <li key={day} className={isToday ? 'is-today' : undefined}>
                      <span>{isToday ? `${day}, today` : day}</span>
                      <span>{day === 'Sun' ? 'Closed' : '10 AM to 9 PM'}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="stamp">Cash or Check Only</p>
              <p className="check-note">Dine-In, Curbside &amp; Pickup Window. Holiday hours may differ, so call ahead.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <p className="footer-title">The Old Jody’s Restaurant</p>
          <p>
            {address}
            <br />
            <a href={phoneHref} data-testid="footer-link-phone">(254) 778-9954</a>
          </p>
          <p>
            Monday to Saturday, 10 AM to 9 PM
            <br />
            Closed Sunday. Cash or Check Only
          </p>
          <nav aria-label="Footer navigation">
            <a href="#menu" data-testid="footer-link-menu">Menu</a>
            <a href="#story" data-testid="footer-link-story">Story</a>
            <a href="#visit" data-testid="footer-link-directions">Visit</a>
          </nav>
          <p className="credits">
            Cobbler stock photo by <a href="https://unsplash.com/photos/P9L4gQuSNLk" target="_blank" rel="noreferrer">Ben Ashby on Unsplash</a>
          </p>
        </div>
      </footer>

      <div className="action-bar">
        <CallButton testId="link-call-bar">Call</CallButton>
        <DirectionsButton testId="link-directions-bar" />
      </div>
    </>
  );
}

export default App;
