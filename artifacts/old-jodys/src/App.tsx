import { useEffect, useRef, useState } from 'react';

const phoneHref = 'tel:+12547789954';
const address = '1219 South 1st St #A, Temple, TX 76504';

type MenuItem = { name: string; detail?: string; price?: string };
type MenuCategory = { label: string; note?: string; items: MenuItem[] };

const menuCategories: MenuCategory[] = [
  {
    label: 'Specialties',
    items: [
      { name: 'Legendary Hand-Breaded Chicken Fried Steak' },
      { name: 'Chicken Fried Chicken' },
      { name: '10 oz & 16 oz Rib Eye' },
      { name: 'Tenderloin Tips', detail: 'Fried or grilled' },
      { name: 'Steak & Shrimp' },
      { name: 'Hamburger Steak' },
      { name: 'Pork Cutlet' },
      { name: 'Beef Liver & Onions' },
      { name: 'Meatloaf', detail: 'Mon–Wed' },
    ],
  },
  {
    label: 'Burgers & Sandwiches',
    items: [
      { name: '1/3 lb Jody Burger', detail: 'All natural, with all the fixins; single, double, or triple meat' },
      { name: 'Club Sandwich' },
      { name: 'Steak Sandwich' },
      { name: 'Pork Sandwich' },
      { name: 'Fish Sandwich' },
      { name: 'BLT' },
      { name: 'Homemade Chili' },
      { name: 'Frito Pie' },
      { name: 'Seasonal Stew & Cornbread' },
      { name: 'Seasonal Chicken & Dumplings' },
    ],
  },
  {
    label: 'Appetizers',
    items: [
      { name: 'Double-Battered Onion Bloomer', price: '$6.99' },
      { name: 'Homemade Onion Rings' },
      { name: 'Fried Gator' },
      { name: 'Bacon Wrapped Shrimp' },
      { name: 'Frog Legs' },
      { name: 'Fried Okra' },
      { name: 'Fried Tomatoes' },
      { name: 'Fried Mushrooms' },
      { name: 'Fried Pickles' },
      { name: "Joey's Jalapenos" },
      { name: 'Chili Cheese Fries' },
    ],
  },
  {
    label: 'Seafood',
    note: 'Served with salad, choice of fries, baked potato, or mashed potatoes, and rolls.',
    items: [
      { name: 'Catfish', detail: 'Whole or fillets' },
      { name: 'Shrimp' },
      { name: 'Coconut Shrimp' },
      { name: 'Shrimp & Catfish' },
      { name: 'Grilled Fish' },
      { name: 'Fresh Oysters', detail: 'Seasonal' },
    ],
  },
  {
    label: 'Desserts & Drinks',
    items: [
      { name: 'Peach Cobbler' },
      { name: 'Banana Pudding' },
      { name: 'Fried Ice Cream' },
      { name: 'Fried Oreos' },
      { name: 'Fried Twinkies' },
      { name: 'Sweet Tea', detail: 'Free refills' },
      { name: "Joey's Cold Draft Beer on tap", detail: '22 oz, 32 oz, 34 oz XL — Bud, Bud Light, ZiegenBock & Red Beer' },
    ],
  },
];

const timeline = [
  { year: '1958', text: "Jody and Mary Franks opened Jody's Big Burger in Temple. Jody cooked; Mary was the carhop." },
  { year: '1963', text: "They bought Snappy's Drive Inn, which became Jody's Snappy Drive Inn, known today as The Old Jody's Restaurant." },
  { year: '1984', text: 'Their son Joey Franks took over.' },
  { year: 'Today', text: 'Joey and his wife Sheryl Franks carry on the family tradition, with another generation of grandchildren growing up in the restaurant.' },
];

function App() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectTab = (next: number, focus = false) => {
    const index = (next + menuCategories.length) % menuCategories.length;
    setActiveCategory(index);
    if (focus) tabRefs.current[index]?.focus();
  };
  const closeMobileNav = () => setMobileOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="wordmark" href="#top" aria-label="The Old Jody's Restaurant home" data-testid="link-home">
            <span className="wordmark-name">The Old Jody’s</span>
            <span className="wordmark-kind">Restaurant</span>
          </a>
          <nav id="mobile-navigation" className={`nav-links${mobileOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#menu" onClick={closeMobileNav} data-testid="link-menu">Menu</a>
            <a href="#story" onClick={closeMobileNav} data-testid="link-story">Story</a>
            <a href="#visit" onClick={closeMobileNav} data-testid="link-directions">Directions</a>
          </nav>
          <a className="call-button header-call mono" href={phoneHref} data-testid="link-call-header">Call (254) 778-9954</a>
          <button
            className="mobile-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            data-testid="button-mobile-menu"
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">Temple's table since 1963</h1>
              <p className="hero-lede">Hand-breaded chicken fried steak, 1/3 lb Jody Burgers, and three generations of Franks family country cooking on South 1st Street.</p>
              <div className="hero-actions">
                <a className="call-button mono" href={phoneHref} data-testid="link-call-hero">Call (254) 778-9954</a>
                <a className="quiet-link" href="#visit" data-testid="link-hours-directions">Hours &amp; directions</a>
              </div>
            </div>
            <aside className="counter" aria-labelledby="counter-title">
              <div className="counter-title"><h2 id="counter-title">Today at the Counter</h2></div>
              <div className="ledger-row">
                <span className="ledger-label">Hours</span>
                <span className="ledger-value">Mon–Sat, <span className="mono">10:00 AM–9:00 PM</span><br />Closed Sunday</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-label">Location</span>
                <span className="ledger-value">1219 South 1st St #A<br />Temple, TX 76504</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-label">Service</span>
                <span className="ledger-value">Dine-In, Curbside &amp; Pickup Window</span>
              </div>
              <p className="ledger-note">Cash or Check Only</p>
            </aside>
          </div>
        </section>

        <section className="section rule-top" id="menu" aria-labelledby="menu-title">
          <div className="container">
            <div className="section-heading">
              <h2 id="menu-title">From the menu</h2>
              <p>Call for current pricing and seasonal specials.</p>
            </div>
            <div className="menu-tabs" role="tablist" aria-label="Menu categories" data-testid="menu-category-tabs">
              {menuCategories.map((category, index) => (
                <button
                  key={category.label}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  className="menu-tab"
                  id={`menu-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === index}
                  aria-controls={`menu-panel-${index}`}
                  tabIndex={activeCategory === index ? 0 : -1}
                  onClick={() => selectTab(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') { event.preventDefault(); selectTab(index + 1, true); }
                    if (event.key === 'ArrowLeft') { event.preventDefault(); selectTab(index - 1, true); }
                    if (event.key === 'Home') { event.preventDefault(); selectTab(0, true); }
                    if (event.key === 'End') { event.preventDefault(); selectTab(menuCategories.length - 1, true); }
                  }}
                  data-testid={`tab-menu-${index}`}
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
                hidden={activeCategory !== index}
                tabIndex={0}
                data-testid={`panel-menu-${index}`}
              >
                <div className="menu-grid">
                  {category.note && <p className="menu-subnote">{category.note}</p>}
                  {category.items.map((item) => (
                    <div className="menu-item" key={item.name} data-testid={`menu-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                      <div className="menu-item-name">
                        {item.name}
                        {item.detail && <span className="menu-item-detail">{item.detail}</span>}
                      </div>
                      {item.price && <span className="menu-price">{item.price}</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <p className="menu-pricing-note">Call (254) 778-9954 for current pricing and seasonal specials.</p>
          </div>
        </section>

        <section className="section story" id="story" aria-labelledby="story-title">
          <div className="container story-top">
            <div className="story-heading">
              <p className="eyebrow">The Franks family</p>
              <h2 id="story-title">A table passed down.</h2>
            </div>
            <div className="story-copy">
              <p>Jody and Mary Franks began serving Temple in 1958, with Jody at the grill and Mary working as the carhop. Five years later, they bought Snappy’s Drive Inn.</p>
              <p>That became Jody’s Snappy Drive Inn, known today as The Old Jody’s Restaurant. In 1984, their son Joey took over. Today, Joey and his wife Sheryl carry on the family tradition as another generation of grandchildren grows up in the restaurant.</p>
              <div className="timeline" aria-label="The Franks family timeline">
                {timeline.map((event) => (
                  <div className="timeline-row" key={event.year}>
                    <span className="timeline-year">{event.year}</span>
                    <p>{event.text}</p>
                  </div>
                ))}
              </div>
              <p className="signoff">Y'all come back.</p>
            </div>
          </div>
        </section>

        <section className="visit-band" id="visit" aria-labelledby="visit-title">
          <div className="container visit-grid">
            <div>
              <h2 className="visit-title" id="visit-title">Come on by.</h2>
              <p className="visit-address">{address}<br />Between Avenue L and Avenue M</p>
              <a className="visit-phone mono" href={phoneHref} data-testid="link-call-visit">(254) 778-9954</a>
              <div className="visit-details">
                <div>
                  <span className="visit-detail-label">Hours</span>
                  <span className="visit-detail-value mono">Mon–Sat, 10:00 AM–9:00 PM</span><br />
                  <span className="visit-detail-value">Closed Sunday</span>
                </div>
                <div>
                  <span className="visit-detail-label">Payment</span>
                  <span className="visit-detail-value">Cash or Check Only</span>
                </div>
                <div>
                  <span className="visit-detail-label">Service</span>
                  <span className="visit-detail-value">Dine-In, Curbside &amp; Pickup Window</span>
                </div>
                <div>
                  <span className="visit-detail-label">Off I-35</span>
                  <span className="visit-detail-value">Exit 301</span>
                </div>
              </div>
            </div>
            <div className="directions">
              <h3>Find us on South 1st Street</h3>
              <div className="direction-entry">
                <strong>From I-35 South, heading north</strong>
                <p>Exit 301, keep right at fork to merge onto W Central Ave, right onto N 3rd St, bear left onto 1st St, follow a few blocks; restaurant is on the left between Avenue L and Avenue M.</p>
              </div>
              <div className="direction-entry">
                <strong>From I-35 North, heading south</strong>
                <p>Exit 301, left onto Airport Rd / W Central Ave, right onto N 3rd St, bear left onto 1st St; restaurant is on the left between Avenue L and Avenue M.</p>
              </div>
              <a className="maps-button" href="https://www.google.com/maps/search/?api=1&amp;query=1219+South+1st+St+%23A%2C+Temple%2C+TX+76504" target="_blank" rel="noreferrer" data-testid="link-google-maps">Open Google Maps</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <h2 className="footer-title">The Old Jody’s Restaurant</h2>
              <p className="footer-copy">Three generations of Franks family country cooking.</p>
              <nav className="footer-links" aria-label="Footer navigation">
                <a href="#menu" data-testid="footer-link-menu">Menu</a>
                <a href="#story" data-testid="footer-link-story">Story</a>
                <a href="#visit" data-testid="footer-link-directions">Directions</a>
              </nav>
            </div>
            <div>
              <p className="footer-copy">{address}<br />Between Avenue L and Avenue M</p>
              <p className="footer-copy"><a className="mono" href={phoneHref} data-testid="footer-link-phone">(254) 778-9954</a></p>
            </div>
            <div>
              <p className="footer-copy">Monday–Saturday<br /><span className="mono">10:00 AM–9:00 PM</span><br />Closed Sunday</p>
              <p className="footer-copy">Cash or Check Only</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>The Old Jody’s Restaurant, Temple, Texas</span>
            <span>Dine-In, Curbside &amp; Pickup Window</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
