import { useEffect, useState } from 'react';

import TempleFlyoverMap from '@/components/TempleFlyoverMap';
import { address, mapsHref, menuCategories, phoneHref } from '@/data';
import { hoursStatus } from '@/lib/hours';
import {
  bloomer, burgersRings, catfish, chickenFriedSteak, griddle, jodyBurger, now, storefront, then,
  type Photo,
} from '@/photos';

const navLinks = [
  { href: '#story', label: 'Our Story', testId: 'link-story' },
  { href: '#kitchen', label: 'The Kitchen', testId: 'link-kitchen' },
  { href: '#tradition', label: 'Tradition', testId: 'link-tradition' },
  { href: '#visit', label: 'Visit', testId: 'link-directions' },
];

/* Verbatim excerpts from public Tripadvisor reviews. Do not edit the quoted words. */
const reviews = [
  {
    quote: 'Burgers, club sand, chef salads, peach cobbler all done right! Good homemade dressings and sides. Never been disappointed here for many years.',
    who: 'B2619QHjohnm, Morgan’s Point Resort, Texas',
    when: 'August 2025',
    href: 'https://www.tripadvisor.com/ShowUserReviews-g56754-d471026-r1023180830-Old_Jody_s_Restaurant-Temple_Texas.html',
  },
  {
    quote: 'Comfort food at its finest! I had the fried shrimp which was plenty of food for dinner! Delicious! My friend ate the alligator she loved it! We would definitely go back again and recommend it.',
    who: 'shaya479, Waco, Texas',
    when: 'April 2026',
    href: 'https://www.tripadvisor.com/ShowUserReviews-g56754-d471026-r1056834506-Old_Jody_s_Restaurant-Temple_Texas.html',
  },
];

function Picture({ photo, eager = false, className }: { photo: Photo; eager?: boolean; className?: string }) {
  return (
    <img
      className={className}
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

const heroVideoSrc = `${import.meta.env.BASE_URL}video/old-jodys-hero.mp4`;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

/**
 * Hero background: the 1960s-to-today clip, muted and looping, in the same spot as the storefront photo.
 * Visitors who prefer reduced motion get the still neon storefront photo instead.
 */
function HeroMedia() {
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(reducedMotionQuery);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  if (reducedMotion) {
    return <Picture photo={storefront} eager className="hero-photo" />;
  }

  return (
    <video
      className="hero-photo hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={storefront.src}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src={heroVideoSrc} type="video/mp4" />
    </video>
  );
}

/** Simple line cowboy hat, after the blue neon sign. */
function Hat() {
  return (
    <svg className="hat" viewBox="0 0 48 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 19C13 9 15 3 19 3c2 0 3 2 5 2s3-2 5-2c4 0 6 6 6 16" />
      <path d="M13 17C9 17 5 15 3 12c-2 6 6 13 21 13s23-7 21-13c-2 3-6 5-10 5-4 2-18 2-22 0Z" />
    </svg>
  );
}

function SectionMark({ number, label }: { number: string; label: string }) {
  return (
    <div className="mark">
      <span className="mark-rule" aria-hidden="true" />
      <span className="mark-number">{number}</span>
      <span className="badge">
        <span aria-hidden="true">*</span>
        {label}
      </span>
      <span className="mark-rule" aria-hidden="true" />
    </div>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState(() => hoursStatus());

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(hoursStatus()), 60_000);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const openMenu = () => {
    setMenuOpen(true);
    window.requestAnimationFrame(() => document.getElementById('full-menu')?.scrollIntoView());
  };

  return (
    <>
      <header className="top-bar">
        <a className="wordmark" href="#top" aria-label="The Old Jody's Restaurant home" data-testid="link-home">
          Old Jody’s
        </a>
        <nav id="main-nav" className={`top-links${mobileOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} data-testid={link.testId}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="pill pill-nav" href={phoneHref} data-testid="link-call-header">
          Call <span className="pill-number">(254) 778-9954</span>
        </a>
        <button
          type="button"
          className="pill menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="main-nav"
          onClick={() => setMobileOpen((open) => !open)}
          data-testid="button-mobile-menu"
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <HeroMedia />
          <div className="hero-stack">
            <p className="crest">
              <span>Temple, TX</span>
              <Hat />
              <span>Est. 1958</span>
            </p>
            <h1 id="hero-title">Old Jody’s</h1>
            <p className="hero-intro">
              Pull up under the blue neon hat. The Franks family has been cooking for Temple since 1958,
              and there’s a seat for you.
            </p>
          </div>
        </section>

        <section className="section" id="story" aria-labelledby="story-title">
          <div className="wrap">
            <SectionMark number="01" label="About" />
            <div className="story">
              <div className="prose">
                <h2 id="story-title">A legacy of comfort</h2>
                <p className="lead">
                  It started in 1958 with Jody and Mary Franks and a little stand called Jody’s Big Burger.
                  Jody cooked. Mary was the carhop.
                </p>
                <p>
                  In 1963 they bought Snappy’s Drive Inn. It became Jody’s Snappy Drive Inn, and it’s the
                  place Temple knows today as The Old Jody’s Restaurant.
                </p>
                <p>
                  Their son Joey Franks took over in 1984. Joey and his wife Sheryl carry on the family
                  tradition, with another generation of grandchildren growing up in the restaurant. You’ll
                  find us on South 1st Street, just off I-35 at Exit 301.
                </p>
                <button type="button" className="pill" onClick={openMenu} data-testid="button-see-menu">
                  See the Menu
                </button>
              </div>
              <Picture photo={chickenFriedSteak} className="cutout story-cutout" />
            </div>
          </div>
        </section>

        <section className="section" id="kitchen" aria-labelledby="kitchen-title">
          <div className="wrap">
            <SectionMark number="02" label="The Kitchen" />
            <div className="section-intro">
              <h2 id="kitchen-title">Hand-battered, never rushed</h2>
              <p>
                This is country cooking made for people with an appetite. Order the thing you came for, then
                leave room to argue about what you’ll get next time.
              </p>
            </div>
            <ul className="plates">
              <li>
                <div className="plate-art">
                  <Picture photo={chickenFriedSteak} className="cutout" />
                </div>
                <h3>Chicken Fried Steak</h3>
                <p>
                  Our legendary plate. Hand-battered, fried golden and drowned in scratch cream gravy, the way
                  a Texas chicken fried steak ought to arrive.
                </p>
              </li>
              <li>
                <div className="plate-art">
                  <Picture photo={bloomer} className="cutout" />
                </div>
                <h3>Double-Battered Onion Bloomer</h3>
                <p className="price">$6.99</p>
                <p>
                  Temple’s favorite table starter. A whole onion opened into crisp petals and set down in the
                  middle of the table with house ranch.
                </p>
              </li>
              <li>
                <div className="plate-art plate-art-trio">
                  <Picture photo={burgersRings} className="cutout" />
                  <Picture photo={catfish} className="cutout" />
                  <Picture photo={jodyBurger} className="cutout" />
                </div>
                <h3>Old-Fashioned Jody Burger &amp; Catfish</h3>
                <p>
                  A 1/3 lb Jody Burger seared on the flat-top with thick-cut bacon and cheddar, beside hand-cut
                  onion rings. Catfish comes whole or in fillets.
                </p>
              </li>
            </ul>

            <div className="menu-drawer" id="full-menu">
              <button
                type="button"
                className="pill"
                aria-expanded={menuOpen}
                aria-controls="menu-list"
                onClick={() => setMenuOpen((open) => !open)}
                data-testid="button-full-menu"
              >
                {menuOpen ? 'Close the menu' : 'Browse the full menu'}
              </button>
              <div id="menu-list" className="menu-list" hidden={!menuOpen}>
                {menuCategories.map((category, index) => (
                  <details key={category.label} open={index === 0} data-testid={`panel-menu-${index}`}>
                    <summary data-testid={`tab-menu-${index}`}>{category.label}</summary>
                    {category.note && <p className="menu-note">{category.note}</p>}
                    <ul>
                      {category.items.map((item) => (
                        <li key={item.name}>
                          <span className="menu-name">{item.name}</span>
                          {item.price && <span className="menu-price">{item.price}</span>}
                          {item.detail && <span className="menu-detail">{item.detail}</span>}
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
                <p className="menu-note">Call (254) 778-9954 for current pricing and seasonal specials.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="tradition" aria-labelledby="tradition-title">
          <div className="wrap">
            <SectionMark number="03" label="Tradition" />
            <div className="section-intro">
              <h2 id="tradition-title">Rooted in Temple since ’58</h2>
              <p>
                Some folks have been coming long enough to order without looking. They pull in past the classic
                cars, say hello across the room, and put something on the jukebox while the flat-top gets busy.
              </p>
              <p>
                And we still do business the old diner way: cash or check, no cards. Dine in with us, pull up
                curbside, or stop at the pickup window.
              </p>
            </div>
            <div className="arches">
              <figure>
                <Picture photo={then} />
                <figcaption>Jody’s Big Burger, 1960s</figcaption>
              </figure>
              <figure>
                <Picture photo={now} />
                <figcaption>Classic cars out front, 2020</figcaption>
              </figure>
              <figure>
                <Picture photo={griddle} />
                <figcaption>Burgers on the flat-top</figcaption>
              </figure>
            </div>
            <div className="flyover">
              <p className="flyover-intro">
                Old Jody’s sits on South 1st Street, less than a mile south of Santa Fe Plaza and historic
                Downtown Temple.
              </p>
              <TempleFlyoverMap />
            </div>
          </div>
        </section>

        <section className="section" id="regulars" aria-labelledby="regulars-title">
          <div className="wrap">
            <SectionMark number="04" label="Regulars" />
            <div className="section-intro">
              <h2 id="regulars-title">Neighbors who keep coming back</h2>
              <p>In their own words, from reviews posted on Tripadvisor.</p>
            </div>
            <div className="quotes">
              {reviews.map((review) => (
                <figure key={review.href}>
                  <blockquote cite={review.href}>
                    <p>“{review.quote}”</p>
                  </blockquote>
                  <figcaption>
                    <a href={review.href} target="_blank" rel="noreferrer">
                      {review.who}
                    </a>
                    <span>{review.when}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="closing" id="visit" aria-labelledby="visit-title">
          <div className="wrap">
            <Hat />
            <h2 id="visit-title">Y’all Come Back.</h2>
            <p className="closing-lead">
              Come hungry and bring whoever’s riding with you. We’ll be on South 1st Street, same as ever.
            </p>
            <dl className="details">
              <div>
                <dt>Find us</dt>
                <dd>
                  {address}
                  <span>Off I-35 Exit 301, between Ave L &amp; Ave M</span>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>
                  Mon–Sat 10:00 AM – 9:00 PM
                  <span>Closed Sunday</span>
                  <span className="status" aria-live="polite">{status.message}</span>
                </dd>
              </div>
              <div>
                <dt>Good to know</dt>
                <dd>
                  Dine-In, Curbside &amp; Pickup Window
                  <span>Cash or Check Only</span>
                </dd>
              </div>
            </dl>
            <div className="actions">
              <a className="pill" href={phoneHref} data-testid="link-call-visit">
                Call (254) 778-9954
              </a>
              <a className="pill" href={mapsHref} target="_blank" rel="noreferrer" data-testid="link-google-maps">
                Get Directions
              </a>
            </div>
            <div className="routes">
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
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span className="wordmark">Old Jody’s</span>
          <span>The Old Jody’s Restaurant, Temple, Texas</span>
          <a href={phoneHref} data-testid="footer-link-phone">(254) 778-9954</a>
        </div>
      </footer>
    </>
  );
}

export default App;
