import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

import { address, mapsHref, menuCategories, phoneHref } from '@/data';
import { hoursStatus } from '@/lib/hours';
import {
  categoryPhotos, chickenFriedSteak, griddle, hero, jukebox, neonSign, nowPhoto,
  stew, storefront, taps, team, thenPhoto, type Photo,
} from '@/photos';

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const figures = [
  { value: '1958', label: 'Jody and Mary Franks start serving Temple', tone: 'coral' },
  { value: '$6.99', label: 'Double-Battered Onion Bloomer', tone: 'paper' },
  { value: '10AM–9PM', label: 'Monday to Saturday. Closed Sunday', tone: 'aqua' },
  { value: 'EXIT 301', label: 'Off I-35, on South 1st between Avenue L and Avenue M', tone: 'night' },
];

const bills = [
  {
    number: '01', year: '1958', title: 'Jody’s Big Burger', tone: 'coral',
    text: 'Jody and Mary Franks opened Jody’s Big Burger in Temple. Jody cooked; Mary was the carhop.',
    photo: thenPhoto, caption: 'Jody’s Big Burger, 1960s',
  },
  {
    number: '02', year: '1963', title: 'Snappy’s Drive Inn', tone: 'aqua',
    text: 'They bought Snappy’s Drive Inn, which became Jody’s Snappy Drive Inn, known today as The Old Jody’s Restaurant.',
    photo: nowPhoto, caption: 'The Old Jody’s, 2020',
  },
  {
    number: '03', year: '1984', title: 'Joey Franks takes over', tone: 'coral',
    text: 'Their son Joey took over. Today Joey and his wife Sheryl carry on the tradition, with another generation of grandchildren growing up in the restaurant.',
    photo: griddle, caption: 'On the griddle',
  },
];

function Picture({ photo, eager = false }: { photo: Photo; eager?: boolean }) {
  return (
    <img
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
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
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const wrapped = (next + count) % count;
      setActive(wrapped);
      refs.current[wrapped]?.focus();
    },
  });

  return { active, tabProps };
}

function CallButton({ testId, label = 'Call (254) 778-9954' }: { testId: string; label?: string }) {
  return (
    <a className="button button-primary" href={phoneHref} data-testid={testId}>
      {label}
    </a>
  );
}

function DirectionsButton({ testId, label = 'Directions · I-35 Exit 301' }: { testId: string; label?: string }) {
  return (
    <a className="button button-secondary" href={mapsHref} target="_blank" rel="noreferrer" data-testid={testId}>
      {label}
    </a>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState(() => hoursStatus());
  const menuTabs = useTabs(menuCategories.length);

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

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="wordmark" href="#top" aria-label="The Old Jody's Restaurant home" data-testid="link-home">
            Old Jody’s
          </a>
          <nav id="mobile-navigation" className={`nav-links${mobileOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#menu" onClick={closeMobileNav} data-testid="link-menu">Menu</a>
            <a href="#story" onClick={closeMobileNav} data-testid="link-story">Story</a>
            <a href="#diner" onClick={closeMobileNav} data-testid="link-diner">The diner</a>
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
        <section className="hero night grain" aria-labelledby="hero-title">
          <div className="container">
            <ul className="stamp-bar">
              <li>Est. 1958</li>
              <li>Temple, TX</li>
              <li>Cash or Check Only</li>
            </ul>
            <div className="marquee">
              <figure className="marquee-food">
                <Picture photo={hero} eager />
              </figure>
              <div className="marquee-sign">
                <Picture photo={neonSign} eager />
              </div>
              <figure className="marquee-food">
                <Picture photo={chickenFriedSteak} eager />
              </figure>
            </div>
            <h1 id="hero-title">The Old Jody’s</h1>
            <div className="hero-foot">
              <p>Hand-breaded chicken fried steak and Jody Burgers on South 1st Street.</p>
              <div className="actions">
                <CallButton testId="link-call-hero" />
                <DirectionsButton testId="link-directions-hero" />
              </div>
            </div>
          </div>
        </section>

        <section className="figures" aria-label="The Old Jody’s in figures">
          <ul>
            {figures.map((figure) => (
              <li key={figure.value} className={`tone-${figure.tone} grain`}>
                <span className="figure">{figure.value}</span>
                <span className="figure-label">{figure.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section paper grain" id="menu" aria-labelledby="menu-title">
          <div className="container">
            <div className="bar-heading">
              <h2 id="menu-title">The Menu</h2>
              <p>Call for current pricing and seasonal specials.</p>
            </div>
            <div className="menu-tabs" role="tablist" aria-label="Menu categories" data-testid="menu-category-tabs">
              {menuCategories.map((category, index) => (
                <button
                  key={category.label}
                  id={`menu-tab-${index}`}
                  aria-controls={`menu-panel-${index}`}
                  className="menu-tab"
                  data-testid={`tab-menu-${index}`}
                  {...menuTabs.tabProps(index)}
                >
                  {category.label}
                </button>
              ))}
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
                <div className="menu-list">
                  {category.note && <p className="menu-subnote">{category.note}</p>}
                  <ul>
                    {category.items.map((item) => {
                      const short = item.detail && item.detail.length <= 18 ? item.detail : undefined;
                      const end = item.price ?? short;
                      return (
                        <li key={item.name} data-testid={`menu-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                          <div className="menu-line">
                            <span className="menu-name">{item.name}</span>
                            {end && (
                              <>
                                <span className="leader" aria-hidden="true" />
                                <span className={item.price ? 'menu-price' : 'menu-end'}>{end}</span>
                              </>
                            )}
                          </div>
                          {item.detail && !short && <p className="menu-detail">{item.detail}</p>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="menu-photos">
                  {categoryPhotos[index].map(({ photo, caption }) => (
                    <figure key={caption}>
                      <Picture photo={photo} />
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section paper-2 grain" id="story" aria-labelledby="story-title">
          <div className="container">
            <div className="bar-heading">
              <h2 id="story-title">The Franks Family</h2>
              <p>Three generations at the table.</p>
            </div>
            <ol className="bills">
              {bills.map((bill) => (
                <li key={bill.year}>
                  <div className={`bill-head tone-${bill.tone}`}>
                    <span className="bill-number">{bill.number}</span>
                    <span className="bill-year">{bill.year}</span>
                  </div>
                  <figure>
                    <Picture photo={bill.photo} />
                    <figcaption>{bill.caption}</figcaption>
                  </figure>
                  <h3>{bill.title}</h3>
                  <p>{bill.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="diner night grain" id="diner" aria-labelledby="diner-title">
          <div className="container bar-heading">
            <h2 id="diner-title">Around the Diner</h2>
          </div>
          <ul className="mosaic">
            {[team, storefront, jukebox, stew, taps].map((photo) => (
              <li key={photo.src}>
                <Picture photo={photo} />
              </li>
            ))}
          </ul>
        </section>

        <section className="section paper grain" id="visit" aria-labelledby="visit-title">
          <div className="container">
            <div className="check">
              <div className="check-head tone-night">
                <h2 id="visit-title">Come On By</h2>
                <p aria-live="polite">{status.message}</p>
              </div>
              <div className="check-body">
                <dl className="check-rows">
                  <div>
                    <dt>Address</dt>
                    <dd>{address}<span>Between Avenue L and Avenue M</span></dd>
                  </div>
                  <div>
                    <dt>Service</dt>
                    <dd>Dine-In · Curbside · Pickup Window</dd>
                  </div>
                  <div>
                    <dt>Payment</dt>
                    <dd>Cash or Check Only</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd><a href={phoneHref} data-testid="link-call-visit">(254) 778-9954</a></dd>
                  </div>
                </dl>
                <table className="hours">
                  <caption>Hours</caption>
                  <tbody>
                    {week.map((day, index) => {
                      const isToday = status.day === (index + 1) % 7;
                      return (
                        <tr key={day} className={isToday ? 'is-today' : undefined}>
                          <th scope="row">{isToday ? `${day}, today` : day}</th>
                          <td>{day === 'Sun' ? 'Closed' : '10:00 AM–9:00 PM'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="check-routes">
                <details>
                  <summary>From I-35 South, heading north</summary>
                  <p>Exit 301, keep right at fork to merge onto W Central Ave, right onto N 3rd St, bear left onto 1st St, follow a few blocks; restaurant is on the left between Avenue L and Avenue M.</p>
                </details>
                <details>
                  <summary>From I-35 North, heading south</summary>
                  <p>Exit 301, left onto Airport Rd / W Central Ave, right onto N 3rd St, bear left onto 1st St; restaurant is on the left between Avenue L and Avenue M.</p>
                </details>
              </div>
              <div className="check-foot">
                <p className="signoff">“Y’all come back.”</p>
                <div className="actions">
                  <CallButton testId="link-call-check" />
                  <DirectionsButton testId="link-google-maps" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer night grain">
        <div className="container">
          <p className="footer-title">The Old Jody’s Restaurant</p>
          <div className="footer-row">
            <p>{address}</p>
            <p><a href={phoneHref} data-testid="footer-link-phone">(254) 778-9954</a></p>
            <nav aria-label="Footer navigation">
              <a href="#menu" data-testid="footer-link-menu">Menu</a>
              <a href="#story" data-testid="footer-link-story">Story</a>
              <a href="#visit" data-testid="footer-link-directions">Visit</a>
            </nav>
          </div>
          <p className="credits">
            Cobbler stock photo by <a href="https://unsplash.com/photos/P9L4gQuSNLk" target="_blank" rel="noreferrer">Ben Ashby on Unsplash</a>
          </p>
        </div>
      </footer>

      <div className="action-bar">
        <CallButton testId="link-call-bar" label="Call" />
        <DirectionsButton testId="link-directions-bar" label="Directions" />
      </div>
    </>
  );
}

export default App;
