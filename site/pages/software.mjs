import { icon, avatar } from "../partials.mjs";

const feat = (href, ic, tone, title, desc, link) => `
<article class="feat-card reveal">
  <span class="feat-icon ${tone ? "feat-icon--" + tone : ""}">${icon(ic, 24)}</span>
  <h3>${title}</h3>
  <p>${desc}</p>
  <a class="link-arrow" href="${href}">${link} ${icon("arrow", 16)}</a>
</article>`;

export const software = `
<section class="page-hero">
  <div class="container">
    <div class="page-hero-grid">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> ${icon("chev", 13).replace("<svg", '<svg style="transform:rotate(-90deg)"')} <span>Landlord Software</span></nav>
        <span class="eyebrow eyebrow--cyan">Property management software</span>
        <h1>Every landlord job, <span class="hl">one login</span></h1>
        <p class="lead">Marketing, applicants, screening, leases, rent, repairs, and books — professional-grade tools that replace the spreadsheets, the filing cabinet, and the late-night check chasing.</p>
        <div class="page-hero-actions">
          <a class="btn btn--primary btn--lg" href="signup.html">Get Started Free</a>
          <a class="link-arrow" href="pricing.html">Compare plans ${icon("arrow", 16)}</a>
        </div>
        <p class="hero-micro">${icon("checkCircle", 16)} Core tools free forever · Set up in minutes</p>
      </div>
      <div class="reveal" data-delay="1">
        <div class="mock-window">
          <div class="mock-bar"><i></i><i></i><i></i><span>Portfolio overview</span></div>
          <div class="mock-body">
            <div class="mock-stat-row">
              <div class="mock-stat mock-stat--green"><b>$12,480</b><span>Dec collected</span></div>
              <div class="mock-stat mock-stat--cyan"><b>96%</b><span>Occupancy</span></div>
              <div class="mock-stat mock-stat--violet"><b>7</b><span>Active units</span></div>
            </div>
            <div class="mock-chart" aria-hidden="true">
              <i style="height:38%"></i><i style="height:52%"></i><i style="height:46%"></i><i style="height:66%"></i><i style="height:74%"></i><i style="height:92%"></i>
            </div>
            <div class="mock-chart-labels"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">The full toolkit</span>
      <h2>Built for the way landlords actually work</h2>
      <p>Each tool works on its own. Together they cover the entire lifecycle of a rental.</p>
    </div>
    <div class="feat-grid">
      ${feat("advertise-rental-property.html", "megaphone", "", "Rental Advertising", "Publish once and reach renters across 25+ listing sites. Track every inquiry in a single lead inbox.", "Advertise a rental")}
      ${feat("tenant-screening.html", "shield", "", "Applications & Screening", "Customizable applications plus credit, criminal, and eviction reports — paid by the applicant, not you.", "Screen tenants")}
      ${feat("rental-lease-agreement.html", "pen", "violet", "Lease Agreements", "Lawyer-reviewed, state-specific templates with addendums and unlimited electronic signatures.", "Build a lease")}
      ${feat("collect-rent-payments-online.html", "dollar", "green", "Rent Collection", "ACH and card payments, autopay enrollment, automatic reminders, and late fees that apply themselves.", "Collect rent")}
      ${feat("autopilot.html#maintenance", "wrench", "orange", "Maintenance Tracking", "Renters submit requests with photos; you assign vendors and track every repair to done.", "Track repairs")}
      ${feat("collect-rent-payments-online.html", "chart", "yellow", "Accounting & Reports", "Income and expenses organized by property, with exportable reports that make tax season painless.", "See your books")}
      ${feat("index.html#testimonials", "chat", "", "Tenant Messaging", "Every conversation in one organized thread, with a record you can actually find later.", "Stay in touch")}
      ${feat("pricing.html", "users", "violet", "Team Access", "Share the workload with partners or assistants using role-based permissions on Pro.", "Add your team")}
      ${feat("login.html", "phone", "green", "Mobile Apps", "Approve applicants, answer messages, and watch rent arrive — from your pocket.", "Get the app")}
    </div>
  </div>
</section>

<section class="section section--sky" id="estimator">
  <div class="container">
    <div class="why-row" style="border:none; padding:0">
      <div class="why-copy reveal">
        <span class="eyebrow eyebrow--green">Free landlord toolbox</span>
        <h3>What could your rental earn?</h3>
        <p>Get a quick market estimate before you list. Adjust the details and watch the range update instantly — no account needed.</p>
        <ul class="check-list">
          <li>${icon("checkCircle", 18)}<span>Estimates blend bedroom, bathroom, and size inputs</span></li>
          <li>${icon("checkCircle", 18)}<span>Pair it with a free listing to test real demand</span></li>
          <li>${icon("checkCircle", 18)}<span>More calculators live inside your free account</span></li>
        </ul>
        <a class="btn btn--navy" href="signup.html">Unlock All Tools Free</a>
      </div>
      <div class="why-visual reveal" data-delay="1">
        <div class="mock-window" id="rent-estimator">
          <div class="mock-bar"><i></i><i></i><i></i><span>Rent estimate calculator</span></div>
          <div class="mock-body">
            <div class="field-row" style="margin-bottom:14px">
              <div class="field" style="margin:0">
                <label for="est-beds">Bedrooms</label>
                <select id="est-beds">
                  <option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
                </select>
              </div>
              <div class="field" style="margin:0">
                <label for="est-baths">Bathrooms</label>
                <select id="est-baths">
                  <option value="1" selected>1</option><option value="1.5">1.5</option><option value="2">2</option><option value="2.5">2.5</option><option value="3">3</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="est-sqft">Square feet</label>
              <input type="number" id="est-sqft" value="950" min="200" max="6000" step="50">
            </div>
            <div class="mock-sign" style="font-size:14px; padding:14px 16px">
              <span>Estimated monthly rent</span>
              <b id="est-output" style="font-size:18px">$0</b>
            </div>
            <p style="font-size:11.5px; color:var(--slate-light); margin-top:10px">Illustrative estimate for demonstration. Create a free account for a market-based rent report.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">How it works</span>
      <h2>From empty unit to paid rent in three steps</h2>
    </div>
    <div class="steps">
      <article class="step-card reveal"><span class="step-num">1</span><h3>List it everywhere</h3><p>Fill out one listing form. We syndicate it to 25+ rental sites and route every inquiry into your lead inbox.</p></article>
      <article class="step-card reveal" data-delay="1"><span class="step-num">2</span><h3>Screen and sign</h3><p>Applicants order their own reports. Pick your tenant, generate a state-specific lease, and e-sign in minutes.</p></article>
      <article class="step-card reveal" data-delay="2"><span class="step-num">3</span><h3>Get paid on repeat</h3><p>Turn on autopay and reminders. Rent lands in your account, books update themselves, and late fees handle themselves.</p></article>
    </div>
  </div>
</section>
`;

export const softwareFaq = [
  { q: "Do I need every tool to get value?", a: `<p>No. Plenty of landlords start with just <a href="advertise-rental-property.html">a free listing</a> or <a href="collect-rent-payments-online.html">rent collection</a> and adopt more as their portfolio grows. Nothing is locked behind a bundle.</p>` },
  { q: "Can I import my existing leases and tenants?", a: `<p>Yes. Add current tenants manually in minutes, upload existing lease documents for storage and e-sign, and connect payment history going forward. Pro plans include guided onboarding.</p>` },
  { q: "Does the software work for mid-term and room rentals?", a: `<p>It does. Alongside standard residential leases there are month-to-month and room rental agreement templates, each tailored to your state's requirements.</p>` },
];