// Shared layout partials for the static site build.

export const icon = (name, size = 20) => {
  const paths = {
    megaphone: '<path d="M3 11v3a1 1 0 0 0 1 1h2l3.5 4a1 1 0 0 0 1.5-.8V6.8a1 1 0 0 0-1.5-.8L6 10H4a1 1 0 0 0-1 1z"/><path d="M14 8a5 5 0 0 1 0 8"/><path d="M17.5 5.5a9 9 0 0 1 0 13"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M9.5 12l2 2 3.5-4"/>',
    dollar: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 .9-3 2.3c0 3 6 1.7 6 4.7 0 1.4-1.3 2.3-3 2.3s-3-1-3-2.4"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    wrench: '<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 7"/><path d="M17.5 13.5a6.5 6.5 0 0 1 4 6.5"/>',
    key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.5 11.5L20 3M16 7l3 3M13 10l2 2"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    door: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><circle cx="15" cy="12" r="1.2"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    spark: '<path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 5-5.5"/>',
    checkBadge: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.2"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
    lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M4 4l16 16"/><path d="M9.9 5.9A9.4 9.4 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.3 4M6 7.3A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 3.5-.7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    bolt: '<path d="M13 2L4.5 13.5H11L9.5 22 19 10.5h-6.5z"/>',
    apple: '<path d="M16.7 12.9c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.86-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.4 1.2-.05 1.7-.8 3.2-.8s1.9.8 3.2.77c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.03-.01-2.6-1-2.7-3.7zM14.4 5.6c.7-.8 1.1-1.9 1-3-1 0-2.1.65-2.8 1.4-.6.7-1.2 1.9-1 2.9 1.1.1 2.2-.55 2.8-1.3z"/>',
    play: '<path d="M4 3.5v17a1 1 0 0 0 1.5.87l14.5-8.5a1 1 0 0 0 0-1.74L5.5 2.63A1 1 0 0 0 4 3.5z"/>',
    playCircle: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M10 8.5l6 3.5-6 3.5z" fill="#fff" stroke="none"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-2.5A4.5 4.5 0 0 0 10 7v1.5H7.5V12H10v9.5h4V12h2.5l.5-3.5z"/>',
    youtube: '<rect x="2.5" y="6" width="19" height="12.5" rx="3.5"/><path d="M10.5 9.75l4.5 2.5-4.5 2.5z" fill="currentColor" stroke="none"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 10.5v6M8 7.6v.01M12 16.5v-3.5a2 2 0 0 1 4 0v3.5M12 10.5v1"/>',
    x: '<path d="M4 4l7.1 9.3L4.4 20h2.3l5.4-5.4L16.5 20H20l-7.4-9.7L18.9 4h-2.3l-4.9 5L8 4z"/>',
    tiktok: '<path d="M14.5 3v10.8a3.6 3.6 0 1 1-3.1-3.57"/><path d="M14.5 5.5A5.5 5.5 0 0 0 19.5 9"/>',
    building: '<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h5a1 1 0 0 1 1 1v11"/><path d="M7.5 7h.01M10.5 7h.01M7.5 11h.01M10.5 11h.01M7.5 15h.01M10.5 15h.01M2 21h20"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 2.5V6M16 2.5V6"/>',
    bell: '<path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    scale: '<path d="M12 3v18M8 21h8"/><path d="M5 7l7-4 7 4"/><path d="M5 7l-2.5 6a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z"/>',
    heart: '<path d="M12 20.5s-8-4.7-8-10.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 3.1c0 5.7-8 10.4-8 10.4z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    gplay: '<path d="M4 3.5v17l9-8.5z" fill="#00c8ff"/><path d="M4 3.5l9 8.5 3-2.8z" fill="#04bf8d"/><path d="M4 20.5l9-8.5 3 2.8z" fill="#e5484d"/><path d="M16 9.2l3.4 1.9a1 1 0 0 1 0 1.8L16 14.8l-3-2.8z" fill="#ffcd00"/>',
  };
  const filled = ["star", "apple", "play", "facebook", "x", "tiktok", "bolt", "playCircle", "checkBadge", "gplay"].includes(name);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="${filled ? "none" : "currentColor"}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
};

/* Wordmark: italic lowercase name under a gable-roof stroke with speed dashes.
   tone "duo" = cyan "turbo" + navy "tenant" (phone-screen variant). */
export const logo = (tone = "dark") => {
  const word = tone === "white" ? "#ffffff" : "#042238";
  const roof = tone === "white" ? "#ffffff" : "#042238";
  const dash = tone === "duo" ? "#00a3d9" : roof;
  const text = tone === "duo"
    ? `<tspan fill="#00a3d9">turbo</tspan><tspan fill="#042238">tenant</tspan>`
    : "turbotenant";
  return `
<a class="brand" href="index.html" aria-label="TurboTenant home">
  <svg width="196" height="44" viewBox="0 0 200 44" aria-hidden="true">
    <path d="M36 13 L94 3 L152 13" fill="none" stroke="${roof}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M120 6.6 v-3.2 h6 v4.4" fill="none" stroke="${roof}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10 22 h12 M5 27 h17 M10 32 h12" stroke="${dash}" stroke-width="2.4" stroke-linecap="round"/>
    <text x="28" y="36" font-family="Poppins, sans-serif" font-size="26" font-weight="600" font-style="italic" letter-spacing="-0.8" fill="${word}">${text}</text>
  </svg>
</a>`;
};

/* Compact square brand mark: speed dashes + italic t (notification icons). */
export const mark = (size = 22) => `
<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
  <path d="M3 12 h11 M2 18 h8 M3 24 h11" stroke="#00a3d9" stroke-width="2.6" stroke-linecap="round"/>
  <text x="16" y="26" font-family="Poppins, sans-serif" font-size="24" font-weight="600" font-style="italic" fill="#042238">t</text>
</svg>`;

const megaLink = (href, ic, tone, title, sub) => `
<a class="mega-link" href="${href}">
  <span class="mi ${tone ? "mi--" + tone : ""}">${icon(ic, 19)}</span>
  <span><strong>${title}</strong><span>${sub}</span></span>
</a>`;

export const promoBar = () => `
<div class="promo-bar" id="promo-bar">
  <div class="promo-inner">
    <p>${icon("bolt", 15)} <strong>Cyber Monday:</strong> Get $50 off your first year of Pro</p>
    <a class="btn btn--cyan btn--xs" href="pricing.html">Claim Discount</a>
    <button class="promo-close" aria-label="Dismiss promotion">${icon("close", 16)}</button>
  </div>
</div>`;

export const header = (active = "") => {
  const act = (k) => (active === k ? " active" : "");
  return `
${promoBar()}
<header class="site-header${active === "" ? "" : " solid"}">
  <div class="header-inner">
    ${logo("white")}
    <nav class="main-nav" aria-label="Main">
      <div class="nav-item has-mega">
        <button class="nav-link${act("features")}" aria-haspopup="true">Features ${icon("chev", 15).replace("<svg", '<svg class="chev"')}</button>
        <div class="mega mega--features">
          <div class="mega-cols">
            <div>
              <p class="mega-title"><a href="property-management-software.html">Software — do it yourself</a></p>
              ${megaLink("advertise-rental-property.html", "megaphone", "", "Rental Advertising", "One listing, dozens of rental sites, zero cost")}
              ${megaLink("tenant-screening.html", "shield", "", "Tenant Screening", "Credit, background and eviction reports")}
              ${megaLink("rental-lease-agreement.html", "pen", "", "Lease Agreements", "State-specific leases with unlimited e-signs")}
              ${megaLink("collect-rent-payments-online.html", "dollar", "green", "Rent Collection", "Autopay, reminders and automatic late fees")}
            </div>
            <div>
              <p class="mega-title"><a href="autopilot.html">Services — done for you</a></p>
              ${megaLink("autopilot.html", "spark", "violet", "Fully Managed", "Our team runs your rental for one flat fee")}
              ${megaLink("autopilot.html#placement", "key", "violet", "Tenant Placement", "Photos, showings and screening handled")}
              ${megaLink("autopilot.html#maintenance", "wrench", "violet", "Maintenance Coordination", "Vetted vendors, no markups on repairs")}
              ${megaLink("autopilot.html#communications", "chat", "violet", "Renter Communications", "Every message handled, everything visible")}
            </div>
          </div>
          <div class="mega-foot">
            <div class="mega-promo"><strong>Free Instant Lease Audit</strong>Our AI reviews your lease for compliance in about 15 seconds.</div>
            <a class="link-arrow" href="property-management-software.html">View all features ${icon("arrow", 16)}</a>
          </div>
        </div>
      </div>
      <div class="nav-item has-mega">
        <button class="nav-link${act("landlords")}" aria-haspopup="true">Landlords ${icon("chev", 15).replace("<svg", '<svg class="chev"')}</button>
        <div class="mega mega--resources">
          <p class="mega-title">Education &amp; tools</p>
          <div class="mega-cols">
            <div>
              ${megaLink("property-management-software.html#estimator", "calc", "", "Tools & Calculators", "Rent estimates, cash flow and more")}
              ${megaLink("index.html#faq", "book", "", "Landlord Education", "Guides for every step of renting")}
              ${megaLink("index.html#faq", "scale", "", "Landlord-Tenant Laws", "Know the rules in your state")}
            </div>
            <div>
              ${megaLink("index.html#testimonials", "video", "", "Videos & Webinars", "Learn from working landlords")}
              ${megaLink("index.html#testimonials", "mic", "", "Podcasts", "Real stories from the field")}
              ${megaLink("login.html", "phone", "green", "Landlord Mobile App", "Run your rentals from anywhere")}
            </div>
          </div>
        </div>
      </div>
      <div class="nav-item has-mega">
        <button class="nav-link${act("renters")}" aria-haspopup="true">Renters ${icon("chev", 15).replace("<svg", '<svg class="chev"')}</button>
        <div class="mega mega--resources">
          <p class="mega-title">Renter resources</p>
          <div class="mega-cols">
            <div>
              ${megaLink("login.html", "search", "", "Find a Property", "Browse rentals listed by real landlords")}
              ${megaLink("login.html", "home", "", "Renter Login", "Pay rent and message your landlord")}
            </div>
            <div>
              ${megaLink("index.html#faq", "scale", "", "Landlord-Tenant Laws", "Understand your rights")}
              ${megaLink("login.html", "phone", "green", "Renter Mobile App", "Rent, requests and receipts on the go")}
            </div>
          </div>
        </div>
      </div>
      <div class="nav-item"><a class="nav-link${act("pricing")}" href="pricing.html">Pricing</a></div>
    </nav>
    <div class="header-actions">
      <a class="header-login" href="login.html">Log in</a>
      <a class="btn btn--signup btn--sm" href="signup.html">Sign up</a>
      <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
        <span class="icon-open">${icon("menu", 24)}</span>
        <span class="icon-close" style="display:none">${icon("close", 24)}</span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" aria-label="Mobile menu">
  <div class="mm-group">
    <button class="mm-head">Features ${icon("chev", 18).replace("<svg", '<svg class="chev"')}</button>
    <div class="mm-body">
      <p class="mm-label">Software</p>
      <a href="advertise-rental-property.html"><span class="mi">${icon("megaphone", 16)}</span>Rental Advertising</a>
      <a href="tenant-screening.html"><span class="mi">${icon("shield", 16)}</span>Tenant Screening</a>
      <a href="rental-lease-agreement.html"><span class="mi">${icon("pen", 16)}</span>Lease Agreements</a>
      <a href="collect-rent-payments-online.html"><span class="mi">${icon("dollar", 16)}</span>Rent Collection</a>
      <p class="mm-label">Services</p>
      <a href="autopilot.html"><span class="mi">${icon("spark", 16)}</span>Fully Managed</a>
      <a href="property-management-software.html"><span class="mi">${icon("arrow", 16)}</span>View all features</a>
    </div>
  </div>
  <div class="mm-group">
    <button class="mm-head">Landlords ${icon("chev", 18).replace("<svg", '<svg class="chev"')}</button>
    <div class="mm-body">
      <a href="property-management-software.html#estimator"><span class="mi">${icon("calc", 16)}</span>Tools & Calculators</a>
      <a href="index.html#faq"><span class="mi">${icon("book", 16)}</span>Education</a>
      <a href="index.html#faq"><span class="mi">${icon("scale", 16)}</span>Landlord-Tenant Laws</a>
      <a href="login.html"><span class="mi">${icon("phone", 16)}</span>Mobile App</a>
    </div>
  </div>
  <div class="mm-group">
    <button class="mm-head">Renters ${icon("chev", 18).replace("<svg", '<svg class="chev"')}</button>
    <div class="mm-body">
      <a href="login.html"><span class="mi">${icon("search", 16)}</span>Find a Property</a>
      <a href="login.html"><span class="mi">${icon("home", 16)}</span>Renter Login</a>
      <a href="index.html#faq"><span class="mi">${icon("scale", 16)}</span>Landlord-Tenant Laws</a>
    </div>
  </div>
  <div class="mm-group"><a class="mm-head" href="pricing.html">Pricing</a></div>
  <div class="mm-actions">
    <a class="btn btn--cyan btn--block" href="signup.html">Sign up free</a>
    <a class="btn btn--ghost btn--block" href="login.html">Log in</a>
  </div>
</div>`;
};

/* FAQ: split layout — title left, accordion right (as on the reference). */
export const faqSection = (items, eyebrow = "Frequently asked questions", title = "Answers before you ask", opts = {}) => `
<section class="section faq-section${opts.plain ? " section--plain" : ""}" id="faq">
  <div class="container">
    ${opts.grid ? `<div class="section-head reveal"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>` : ""}
    <div class="${opts.grid ? "faq-grid-wrap" : "faq-split"}">
      ${opts.grid ? "" : `<div class="faq-intro reveal">
        <span class="eyebrow">${eyebrow}</span>
        <h2>${title}</h2>
        ${opts.note ? `<p>${opts.note}</p>` : ""}
      </div>`}
      <div class="faq-list${opts.grid ? " faq-list--grid" : ""}">
        ${items
          .map(
            (it, i) => `
        <div class="faq-item reveal${opts.openFirst && i === 0 ? " open" : ""}" data-delay="${i % 3}">
          <button class="faq-q"${opts.openFirst && i === 0 ? ' aria-expanded="true"' : ""}>${it.q}<span class="fi">${icon(opts.openFirst && i === 0 ? "minus" : "plus", 15)}</span></button>
          <div class="faq-a"><div class="faq-a-inner">${it.a}</div></div>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </div>
</section>`;

/* CTA: inset rounded navy panel with a rich dashboard mockup on the right. */
export const ctaBand = () => `
<section class="section cta-section">
  <div class="container">
    <div class="cta-panel reveal">
      <div class="cta-copy">
        <h2>Ready to simplify your rental business?</h2>
        <p>Managing rentals on your own is a lot. We make sure you're never doing it alone.</p>
        <div class="cta-actions">
          <a class="btn btn--cyan" href="signup.html">Get Started Free</a>
          <a class="btn btn--violet" href="autopilot.html#book-call">Book a Call With Our Team</a>
        </div>
      </div>
      <div class="cta-visual">
        <div class="dash-mock">
          <div class="dash-side">
            <div class="dash-logo">${logo("dark").replace('width="196" height="44"', 'width="104" height="24"').replace('class="brand"', 'class="brand" style="pointer-events:none"')}</div>
            <span class="on">${icon("home", 12)} Dashboard</span>
            <span>${icon("chat", 12)} Messages <i>2</i></span>
            <span>${icon("building", 12)} Properties</span>
            <span>${icon("dollar", 12)} Payments</span>
            <span>${icon("wrench", 12)} Maintenance</span>
            <span>${icon("pen", 12)} Lease Profiles</span>
            <span>${icon("doc", 12)} Docs &amp; E-Sign</span>
          </div>
          <div class="dash-main">
            <h5>Hello, Aria</h5>
            <div class="dash-card">
              <header><span>VACANCY</span><span>${icon("trend", 12)}</span></header>
              <div class="dash-tiles">
                <div>${icon("megaphone", 16)}<small>MARKETING</small><b>1</b></div>
                <div>${icon("users", 16)}<small>LEADS</small><b>12</b></div>
                <div>${icon("doc", 16)}<small>APPLICANTS</small><b>2</b></div>
                <div>${icon("calendar", 16)}<small>SHOWINGS</small><b>0</b></div>
              </div>
            </div>
            <div class="dash-card">
              <header><span>JANUARY PAYMENTS</span><span><span class="pill pill--navy">Month</span> <span class="pill pill--cyan">Year</span></span></header>
              <div class="dash-pay">
                <div class="ok"><small>RENT COLLECTED</small><b>$4,000</b></div>
                <div class="due"><small>PAST DUE</small><b>$0</b></div>
              </div>
            </div>
          </div>
        </div>
        <div class="cta-float-note">
          <div class="note-line"><span class="note-ic note-ic--plain">${mark(22)}</span><span><b>TurboTenant</b>Your rent has been processed!</span><span class="note-time">1h ago</span></div>
        </div>
        <div class="cta-float-apps">
          <div class="apps-mock">
            <header><b>Applications (2)</b><span class="pill pill--navy">ACTIONS</span></header>
            <div class="app-row">${avatar("JM", "#04bf8d")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
            <div class="app-row">${avatar("KP", "#00a3d9")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

const footerGroup = (title, links, level = 4) => `
<h${level}>${title}</h${level}>
<ul>${links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>`;

export const footer = () => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        ${footerGroup("Do It Yourself", [
          ["All Software", "property-management-software.html"],
          ["Team Management", "pricing.html"],
          ["Tenant Messaging", "property-management-software.html"],
        ])}
        ${footerGroup("Find & Screen Tenants", [
          ["Advertise", "advertise-rental-property.html"],
          ["Lead Management", "advertise-rental-property.html"],
          ["Showing Scheduling", "advertise-rental-property.html"],
          ["Rental Applications", "tenant-screening.html"],
          ["Tenant Screening", "tenant-screening.html"],
        ], 5)}
        ${footerGroup("Leases & Move-In", [
          ["Lease Agreement", "rental-lease-agreement.html"],
          ["Residential Lease Agreement", "rental-lease-agreement.html"],
          ["Month-to-Month Lease Agreement", "rental-lease-agreement.html"],
          ["Room Rental Agreement", "rental-lease-agreement.html"],
          ["E-Sign Leases", "rental-lease-agreement.html"],
          ["Rent Collection", "collect-rent-payments-online.html"],
        ], 5)}
      </div>
      <div class="footer-col">
        ${footerGroup("Done For You", [
          ["All Services", "autopilot.html"],
          ["Property Management Services", "autopilot.html"],
          ["Tenant Placement Services", "autopilot.html#placement"],
          ["Professional Listing Photos", "autopilot.html#placement"],
          ["Self-Guided Showings", "autopilot.html#placement"],
          ["Maintenance Coordination", "autopilot.html#maintenance"],
          ["Renter Communications", "autopilot.html#communications"],
        ])}
        ${footerGroup("Property Management by State", [
          ["California Property Management", "autopilot.html"],
          ["Colorado Property Management", "autopilot.html"],
          ["Florida Property Management", "autopilot.html"],
          ["Texas Property Management", "autopilot.html"],
          ["Washington Property Management", "autopilot.html"],
          ["Oregon Property Management", "autopilot.html"],
          ["Georgia Property Management", "autopilot.html"],
        ], 5)}
      </div>
      <div class="footer-col">
        ${footerGroup("For Landlords", [
          ["Login", "login.html"],
          ["Sign Up", "signup.html"],
          ["Get The App", "login.html"],
          ["Pricing", "pricing.html"],
          ["Education", "index.html#faq"],
          ["Tools & Calculators", "property-management-software.html#estimator"],
          ["Landlord-Tenant Laws", "index.html#faq"],
          ["AI Lease Audit", "rental-lease-agreement.html"],
          ["Forms", "rental-lease-agreement.html"],
          ["Rent Estimate", "property-management-software.html#estimator"],
          ["Glossary", "index.html#faq"],
        ])}
        ${footerGroup("For Renters", [
          ["Login", "login.html"],
          ["Get The App", "login.html"],
          ["Find a Rental", "login.html"],
        ], 5)}
      </div>
      <div class="footer-col">
        ${footerGroup("Compare", [
          ["Compare Software", "pricing.html#compare"],
          ["TurboTenant vs. Avail", "pricing.html#compare"],
          ["TurboTenant vs. Zillow Rental Manager", "pricing.html#compare"],
          ["TurboTenant vs. Buildium", "pricing.html#compare"],
          ["TurboTenant vs. DoorLoop", "pricing.html#compare"],
          ["TurboTenant vs. Apartments.com", "pricing.html#compare"],
        ])}
        ${footerGroup("Company", [
          ["About Us", "index.html"],
          ["Reviews", "index.html#testimonials"],
          ["Press", "index.html"],
          ["Careers", "index.html"],
          ["Affiliate Program", "index.html"],
          ["For Real Estate Agents", "index.html"],
          ["Events", "index.html"],
        ], 5)}
      </div>
      <div class="footer-col footer-brand-col">
        ${logo("white")}
        <div class="footer-social">
          <a href="#" aria-label="Instagram">${icon("instagram", 22)}</a>
          <a href="#" aria-label="TikTok">${icon("tiktok", 22)}</a>
          <a href="#" aria-label="LinkedIn">${icon("linkedin", 22)}</a>
          <a href="#" aria-label="Facebook">${icon("facebook", 22)}</a>
          <a href="#" aria-label="YouTube">${icon("youtube", 22)}</a>
          <a href="#" aria-label="X">${icon("x", 20)}</a>
        </div>
        <div class="app-badges">
          <a class="app-badge" href="login.html">${icon("apple", 22)}<span><small>Download on the</small><b>App Store</b></span></a>
          <a class="app-badge" href="login.html"><span class="gp">${icon("gplay", 20)}</span><span><small>Get it on</small><b>Google Play</b></span></a>
        </div>
      </div>
    </div>
    <div class="footer-legal">
      <span>TurboTenant-style demo, © <span data-year>2026</span></span>
      <a href="#">Terms of Use</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Equal Housing Opportunity</a>
      <a href="#">Avoid Rental Scams</a>
      <a href="#">Sitemap</a>
      <span class="made">${icon("sun", 15)} Created in Sunny Colorado</span>
    </div>
  </div>
</footer>`;

export const page = ({ title, desc, active = "", body }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/main.css">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='9' fill='%23042238'/%3E%3Cpath d='M9 21L20 11l11 10M13 19.5V29h14v-9.5' stroke='%23fff' stroke-width='2.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3Crect x='18.4' y='23' width='3.2' height='6' rx='1' fill='%2300C8FF'/%3E%3C/svg%3E">
</head>
<body>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<script src="assets/js/main.js"></script>
</body>
</html>`;

export const stars = (n = 5, size = 16) => `<div class="stars" aria-label="${n} out of 5 stars">${Array.from({ length: n }, () => icon("star", size)).join("")}</div>`;

export const avatar = (initials, color) => `<span class="mock-avatar" style="background:${color}">${initials}</span>`;