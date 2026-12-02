import { icon, logo, mark, avatar, stars } from "../partials.mjs";

const STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];

const stat = (count, decimals, prefix, suffix, label) => `
<div class="stat">
  <b><span data-count="${count}" data-decimals="${decimals}" data-prefix="${prefix}" data-suffix="${suffix}">${prefix}0${suffix}</span></b>
  <span>${label}</span>
</div>`;

const videoCard = (img, name, role, quote, band = false) => `
<article class="testi-card${band ? " testi-card--band" : ""}">
  <div class="testi-media">
    <img src="assets/img/${img}" alt="${name}, landlord" loading="lazy">
    <button class="testi-play" aria-label="Play ${name}'s story">${icon("play", 30)}</button>
  </div>
  <div class="testi-overlay">
    <blockquote>${quote}</blockquote>
    <div class="testi-person"><strong>${name}</strong><span>${role}</span></div>
  </div>
</article>`;

const brandMark = (w = 30) => logo("duo").replace('width="196" height="44"', `width="${w}" height="${Math.round(w * 44 / 196)}"`).replace(/<a class="brand"[^>]*>/, "").replace("</a>", "");

const noteLine = (title, body, time) => `
<div class="note-line"><span class="note-ic note-ic--plain">${mark(22)}</span><span><b>${title}</b>${body}</span><span class="note-time">${time}</span></div>`;

export const home = `
<!-- Hero: full-bleed photo, navy overlay, stats at bottom -->
<section class="hero">
  <div class="hero-bg"><img src="assets/img/hero-interior.png" alt="Landlord greeting a renter at the door of a bright rental home"></div>
  <div class="container">
    <div class="hero-copy">
      <span class="hero-eyebrow">Rental property management</span>
      <h1>Run your rentals<br>the easy way</h1>
      <p class="hero-sub">Find tenants, keep finances in order and stay protected, all in one place. Self-manage with free software, or hand it off for one flat fee.</p>
      <div class="hero-form">
        <label for="state-select">Where are your rentals located?</label>
        <div class="hero-form-row">
          <div class="select-wrap">
            <select id="state-select" aria-label="Select your state">
              <option value="" selected>Select your state</option>
              ${STATES.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="hero-eligible" id="hero-eligible">
          ${icon("spark", 22)}
          <p>Full-service property management is available in your state.</p>
          <a class="btn btn--violet btn--sm" href="autopilot.html">Explore Services</a>
        </div>
      </div>
    </div>
    <div class="hero-stats">
      <div class="stats-row">
        ${stat(1, 0, "", "m+", "Landlords")}
        ${stat(2, 0, "", "m+", "Units on platform")}
        ${stat(12, 0, "", "m+", "Renters")}
        ${stat(6, 0, "$", "b+", "Rent for landlords")}
        ${stat(4.9, 1, "", "+", "Average rating")}
      </div>
    </div>
  </div>
</section>

<!-- Services duo: rounded white overlap -->
<section class="section overlap-section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Services made for every landlord</span>
      <h2>Do it yourself, or fully managed —<br>the choice is yours</h2>
      <p>Two easy solutions, one powerful platform. Both built to take the hard parts off your plate.</p>
    </div>
    <div class="duo">
      <article class="duo-card duo-card--diy reveal">
        <h3>Software for the hands-on landlord</h3>
        <p>Get leads, screen tenants, create leases and collect rent yourself — all in one place. <b>Get started for free.</b></p>
        <a class="btn btn--primary" href="property-management-software.html">Explore Landlord Software</a>
        <figure>
          <img src="assets/img/diy-software.png" alt="Landlord reviewing rental applications on a laptop" loading="lazy">
          <div class="duo-float duo-float--pay">
            <div class="duo-pay">
              <b>Hello, Aria</b>
              <div class="dash-card">
                <header><span>JANUARY PAYMENTS</span><span><span class="pill pill--navy">Month</span> <span class="pill pill--cyan">Year</span></span></header>
                <div class="dash-pay">
                  <div class="ok"><small>RENT COLLECTED</small><b>$4,000</b></div>
                  <div class="due"><small>PAST DUE</small><b>$0</b></div>
                </div>
                <div class="duo-pay-foot"><span>CREATE CHARGE</span><span>SETUP PAYMENTS</span></div>
              </div>
            </div>
          </div>
          <div class="duo-float duo-float--note">${noteLine("TurboTenant", "Timothy C. just finished their application!", "9:41 AM")}</div>
          <div class="duo-float duo-float--apps">
            <div class="apps-mock" style="box-shadow:none;padding:4px">
              <header><b>Applications (2)</b><span class="pill pill--navy">ACTIONS</span></header>
              <div class="app-row">${avatar("JM", "#04bf8d")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
              <div class="app-row">${avatar("KP", "#00a3d9")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
            </div>
          </div>
        </figure>
      </article>
      <article class="duo-card duo-card--managed reveal" data-delay="1">
        <h3>Take property management fully off your plate</h3>
        <p>Let our full-service team run your rentals for a flat monthly fee. <b>You don't pay until you get paid.</b></p>
        <a class="btn btn--violet" href="autopilot.html">Explore Fully Managed</a>
        <figure>
          <img src="assets/img/fully-managed.png" alt="Landlord relaxing while the management team handles the rental" loading="lazy">
          <div class="duo-float duo-float--note1">${noteLine("TurboTenant", "You received a rent payment from Michael K.!", "1m ago")}</div>
          <div class="duo-float duo-float--note2">${noteLine("TurboTenant", "You received a rent payment from Stephanie R.!", "1h ago")}</div>
          <div class="duo-float duo-float--note3">${noteLine("TurboTenant", "Your rent has been processed!", "1h ago")}</div>
        </figure>
      </article>
    </div>
  </div>
</section>

<!-- Feature trio: split head, open columns -->
<section class="section">
  <div class="container">
    <div class="split-head reveal">
      <h2>Skip the manager fees.<br>Shrink your workload.<br>Manage with confidence.</h2>
      <p>One place to find and manage tenants, whether you're brand new to this, out-of-state, or a seasoned investor with doors to grow.</p>
    </div>
    <div class="trio-open">
      <div class="trio-open-col reveal">
        <span class="feat-icon">${icon("users", 26)}</span>
        <h3>Find great tenants fast</h3>
        <p>Reach dozens of renters, screen them thoroughly, and rent to the right one with confidence.</p>
      </div>
      <div class="trio-open-col reveal" data-delay="1">
        <span class="feat-icon">${icon("dollar", 26)}</span>
        <h3>Keep a pulse on finances</h3>
        <p>Skip the tax-season scramble: collect rent, keep your books, and always know where you stand.</p>
      </div>
      <div class="trio-open-col reveal" data-delay="2">
        <span class="feat-icon">${icon("trend", 26)}</span>
        <h3>Run the day-to-day right</h3>
        <p>Keep leases, repairs and messages organized and on file — covered when it counts.</p>
      </div>
    </div>
  </div>
</section>

<!-- Why: pastel mosaic, two independent columns -->
<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Why landlords switch</span>
      <h2>Finding your rental isn't easy.<br>Managing it can be.</h2>
      <div class="cta-actions" style="justify-content:center; margin-top:28px;">
        <a class="btn btn--navy" href="signup.html">Get Started Free</a>
        <a class="btn btn--outline" href="autopilot.html">Explore Fully Managed</a>
      </div>
    </div>
    <div class="why-mosaic">
      <div class="mosaic-col">
        <article class="mosaic-card mosaic-card--peri reveal">
          <h3>Win your nights and weekends back</h3>
          <p>Run your rental business in minutes, not evenings. Less time on rentals means more time for everything else.</p>
          <div class="mosaic-flow">
            <svg class="flow-dashes" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M215 25 C 300 25 300 150 340 150" fill="none" stroke="#9fc3e8" stroke-width="1.6" stroke-dasharray="5 6"/>
              <path d="M215 85 C 300 85 300 150 340 150" fill="none" stroke="#9fc3e8" stroke-width="1.6" stroke-dasharray="5 6"/>
              <path d="M215 150 H 340" fill="none" stroke="#9fc3e8" stroke-width="1.6" stroke-dasharray="5 6"/>
              <path d="M215 215 C 300 215 300 150 340 150" fill="none" stroke="#9fc3e8" stroke-width="1.6" stroke-dasharray="5 6"/>
              <path d="M215 275 C 300 275 300 150 340 150" fill="none" stroke="#9fc3e8" stroke-width="1.6" stroke-dasharray="5 6"/>
            </svg>
            <ul class="flow-list">
              <li>${icon("pen", 16)} Leases</li>
              <li>${icon("shield", 16)} Screening</li>
              <li>${icon("doc", 16)} Applications</li>
              <li>${icon("dollar", 16)} Rent collection</li>
              <li class="dim">${icon("wrench", 16)} Maintenance</li>
            </ul>
            <div class="phone-mock">
              <div class="phone-screen">
                <div class="phone-notch"></div>
                <div class="phone-logo">${brandMark(120)}</div>
              </div>
            </div>
          </div>
        </article>
        <article class="mosaic-card mosaic-card--peach reveal">
          <div class="mosaic-quote-grid">
            <div>
              <blockquote>"I moved three doors over in one weekend. The listing went live everywhere at once and rent just… shows up now."</blockquote>
              <cite>— Maya R., 3 doors in Texas</cite>
            </div>
            <div class="apps-mock">
              <header><b>Applications (3)</b><span class="pill pill--navy">ACTIONS</span></header>
              <div class="app-row">${avatar("JT", "#04bf8d")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
              <div class="app-row">${avatar("AS", "#00a3d9")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
              <div class="app-row">${avatar("RD", "#7c3aed")}<span class="app-lines"><i></i><i></i></span><span class="verified">${icon("checkBadge", 11)} VERIFIED</span></div>
            </div>
          </div>
        </article>
      </div>
      <div class="mosaic-col">
        <article class="mosaic-card mosaic-card--mint reveal" data-delay="1">
          <h3>Worry less about your rentals</h3>
          <p>List it, screen tenants, sign leases and collect rent securely — all in one place.</p>
          <div class="mosaic-visual">
            <div class="listing-mock">
              <img src="assets/img/cta-house.png" alt="Rental home listing photo" loading="lazy">
              <b>Charming downtown home</b>
              <div class="mock-line w80"></div>
              <div class="mock-line w60"></div>
            </div>
            <div class="check-pills">
              <span>Tenant placed ${icon("checkBadge", 16)}</span>
              <span>Rent collected ${icon("checkBadge", 16)}</span>
            </div>
          </div>
        </article>
        <article class="mosaic-card mosaic-card--sky reveal" data-delay="1">
          <h3>Know you got it right</h3>
          <p>One missed red flag or late payment can cost you thousands. Screen smart, collect rent on time, and avoid the mistakes that hurt most.</p>
          <div class="listing-mock listing-mock--row">
            <img src="assets/img/apartments-row.png" alt="Apartment building listing photo" loading="lazy">
            <div>
              <b>Apartments on Broadway</b>
              <div class="mock-line w80"></div>
              <div class="mock-line w60"></div>
            </div>
          </div>
          <div class="mosaic-note">${noteLine("TurboTenant", "Your rent has been processed!", "1h ago")}</div>
        </article>
      </div>
    </div>
  </div>
</section>

<!-- Testimonials: portrait video cards, split head -->
<section class="section testi-section" id="testimonials">
  <div class="container">
    <div class="split-head reveal">
      <h2>Over a million landlords<br>trust us to run<br>their rental business</h2>
      <p>From your first lease to your fiftieth door, unlock the resources and confidence to do it right.</p>
    </div>
    <div data-carousel>
      <div class="testi-track-wrap">
        <div class="testi-track">
          ${videoCard("testi-heidi.png", "Heidi M.", "2 doors · Colorado", "\"My favorite feature is the state-specific leases. They're easy to use and I can add my own addendums.\"")}
          ${videoCard("testi-karlston.png", "Karlston W.", "19 doors · Georgia", "\"The communication and the interaction with tenants is way more efficient now.\"", true)}
          ${videoCard("testi-brent.png", "Brent D.", "6 doors · Texas", "\"We've been able to get great tenants because the process really streamlines everything.\"", true)}
          ${videoCard("hero-landlord.png", "Priya N.", "2 doors · Washington", "\"Handing maintenance to the team was the first weekend I've had off in two years.\"")}
          ${videoCard("diy-software.png", "Sam & Lee K.", "6 doors · Florida", "\"We signed our first lease from the couch. The e-sign flow is genuinely effortless.\"", true)}
          ${videoCard("fully-managed.png", "Dana F.", "3 doors · Arizona", "\"One flat fee, zero percentage games. I always know exactly what management costs.\"", true)}
        </div>
      </div>
      <div class="testi-nav">
        <button class="testi-btn testi-prev" aria-label="Previous stories">${icon("arrow", 18).replace("<svg", '<svg style="transform:rotate(180deg)"')}</button>
        <div class="testi-dots"></div>
        <button class="testi-btn testi-next" aria-label="Next stories">${icon("arrow", 18)}</button>
      </div>
    </div>
  </div>
</section>
`;

export const homeFaq = [
  {
    q: "Is the software really free?",
    a: "<p>Yes. Advertising, applications, leases with e-sign and rent collection are free for landlords — the full <a href='property-management-software.html'>software for landlords</a> toolkit. Renters pay a small fee for screening reports, and optional upgrades like faster payouts carry their own price.</p><p>For the hands-off landlord, our <a href='autopilot.html'>property management services</a> handle placement, rent and maintenance for one flat fee.</p>",
  },
  {
    q: "How does full-service management pricing work?",
    a: "<p>Our done-for-you service charges one flat monthly fee per property instead of a percentage of rent. Placement, maintenance coordination and renter communication are included. <a href='autopilot.html'>See what's covered</a> or book a call and we'll quote your exact doors.</p>",
  },
  {
    q: "Which states do you support?",
    a: "<p>The software works in all 50 states with state-specific lease templates. Full-service management is currently available in 14 states: Arizona, California, Colorado, Connecticut, Florida, Georgia, Nevada, North Carolina, Oregon, Tennessee, Texas, Utah, Virginia and Washington.</p>",
  },
];