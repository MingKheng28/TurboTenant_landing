import { icon, stars } from "../partials.mjs";

const li = (text, tone = "") => `<li${tone ? ' class="' + tone + '"' : ""}>${icon("checkBadge", 16)} ${text}</li>`;

const yes = (tone = "") => `<span class="yes${tone ? " yes--" + tone : ""}">${icon("checkBadge", 18)}</span>`;
const no = () => `<span class="no">${icon("minus", 17)}</span>`;

const compareGroup = (title, note, rows) => `
<tr class="group-row"><td colspan="4">${title}</td><td class="autopilot-cell">${note}</td></tr>
${rows.map(([label, a, b, c, d]) => `<tr><td>${label}</td><td>${a}</td><td>${b}</td><td>${c}</td><td class="autopilot-cell">${d}</td></tr>`).join("")}`;

const review = (quote, name, place, when) => `
<article class="review-card">
  <header><b>${name}</b>${stars(5, 14)}</header>
  <blockquote>${quote}</blockquote>
  <div class="review-meta"><span>${place}</span><span>${when}</span></div>
</article>`;

const th = (name, btnClass, btnLabel, href, extra = "") => `
<th${extra}><span class="th-name">${name}</span><a class="btn ${btnClass} btn--sm" href="${href}">${btnLabel}</a></th>`;

const plan = (name, tag, note, price, btnClass, btnLabel, href, checks, extra = "") => `
<article class="plan${extra ? " plan--" + extra : ""} reveal">
  <h3>${name}</h3>
  <p class="plan-tag">${tag}</p>
  <p class="plan-note">${note}</p>
  ${price}
  <a class="btn ${btnClass} btn--block" href="${href}">${btnLabel}</a>
  <ul>${checks.map((c) => li(c, extra === "autopilot" ? "violet" : "")).join("")}</ul>
  <a class="plan-compare" href="#compare">Compare all features</a>
</article>`;

export const pricing = `
<!-- Pricing hero: compact, two-tone headline -->
<section class="page-hero page-hero--center page-hero--pricing">
  <div class="container">
    <span class="eyebrow eyebrow--caps">TurboTenant pricing</span>
    <h1>One platform. <span class="h1-accent">Every way to run rentals.</span></h1>
    <p class="lead">Trusted by over a million self-managing landlords — from one door to fifty.</p>
    <div class="billing-toggle" data-billing-toggle role="group" aria-label="Billing period">
      <button data-billing="monthly">Monthly</button>
      <button data-billing="annual" class="on">Annual <span class="save-tag">Save ~17%</span></button>
    </div>
  </div>
</section>

<!-- Plans: four columns under group labels -->
<section class="section section--tight" style="padding-top:0; background:#fff;">
  <div class="container">
    <div class="plans-labels">
      <span>Self-management software plans</span>
      <span class="v">Full-service rental management</span>
    </div>
    <div class="plans">
      ${plan("Free", "Start managing for free", "No fees or contracts — ever",
        `<div class="plan-price"><b>$0</b><span>/month</span></div>`,
        "btn--outline", "Create Free Account", "signup.html",
        ["List and market your rentals", "Screen applicants", "Collect rent online"])}
      ${plan("Essentials", "Scale as your needs grow", "<u>Starting at</u>",
        `<div class="plan-price"><b data-price-monthly="$14.90" data-price-annual="$12.42">$12.42</b><span>/month</span></div>`,
        "btn--primary", "Sign Up For Essentials", "signup.html",
        ["Create and sign leases online", "Collect rent faster", "Priority listing review"])}
      ${plan("Pro", "Run your rentals like a business", "<u>Starting at</u>",
        `<div class="plan-price"><b data-price-monthly="$19.90" data-price-annual="$16.58">$16.58</b><span>/month</span></div>`,
        "btn--navy", "Sign Up For Pro", "signup.html",
        ["Verify income and avoid fraud", "One-click tax-ready reports", "Built-in financial tools"])}
      ${plan("Autopilot", "Let our team do the work for a flat fee", "Call to discuss your rentals",
        `<p class="plan-phone">970-445-7431</p>`,
        "btn--violet", "Sign Up for Autopilot", "autopilot.html#book-call",
        ["We find and place your tenant", "We handle maintenance", "We collect rent and handle communication"], "autopilot")}
    </div>
  </div>

  <!-- Navy wave band -->
  <div class="wave-band">
    <svg class="wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,18 C260,18 420,82 720,82 C1020,82 1180,8 1440,8 L1440,90 L0,90 Z" fill="currentColor"/>
    </svg>
    <div class="container">
      <h2>Not sure where to begin?<br>Try it free, right from the start</h2>
      <p>Start with the free plan today — upgrade whenever you're ready, or let our team run the whole thing for you.</p>
      <div class="cta-actions">
        <a class="btn btn--outline-white btn--lg" href="signup.html">Sign Up for Free</a>
      </div>
    </div>
  </div>
</section>

<!-- Reviews cluster: score card + carousel -->
<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow eyebrow--caps">TurboTenant reviews</span>
      <h2>Why landlords love us</h2>
    </div>
    <div class="reviews-shell reveal" data-carousel data-auto>
      <div class="review-score">
        <b>Excellent</b>
        ${stars(5, 20)}
        <span>4.54 average</span>
        <span>1,003 reviews</span>
        <span class="score-src">${icon("checkBadge", 16)} Verified reviews</span>
      </div>
      <div class="reviews-right">
        <button class="reviews-arrow reviews-prev testi-prev" aria-label="Previous reviews">${icon("chev", 24).replace("<svg", '<svg style="transform:rotate(90deg)"')}</button>
        <div class="testi-track-wrap">
          <div class="testi-track">
            ${review('"The free tier is genuinely free. I listed, screened and signed without entering a card — the upgrade only came when I wanted faster payouts."', "Renee P.", "Austin, TX", "2 days ago")}
            ${review('"Flat-fee management changed the math for me. A percentage of rent used to cost more than my mortgage interest."', "Marcus L.", "Denver, CO", "1 week ago")}
            ${review('"Support answers like humans who have actually managed property. That alone is worth the Pro plan."', "The Nguyen family", "Seattle, WA", "2 weeks ago")}
            ${review('"Screening reports landed the same afternoon I ordered them. Applicant paid, I reviewed, lease signed by Friday."', "Dana F.", "Phoenix, AZ", "3 weeks ago")}
            ${review('"Autopay plus automatic late fees ended the awkward rent conversations. The ledger does the talking now."', "Karlston W.", "Atlanta, GA", "1 month ago")}
            ${review('"I run six doors from my phone between job sites. Maintenance photos and receipts keep everything honest."', "Sam K.", "Tampa, FL", "1 month ago")}
          </div>
        </div>
        <button class="reviews-arrow reviews-next testi-next" aria-label="Next reviews">${icon("chev", 24).replace("<svg", '<svg style="transform:rotate(-90deg)"')}</button>
      </div>
      <div class="reviews-pause">
        <button data-pause aria-label="Pause review carousel">${icon("pause", 14)} Pause</button>
      </div>
    </div>
  </div>
</section>

<!-- Comparison table -->
<section class="section section--sky" id="compare">
  <div class="container">
    <div class="section-head reveal">
      <h2>Plans &amp; Pricing</h2>
      <p>Every way to run your rentals, in one place</p>
    </div>
    <div class="compare-wrap reveal">
      <table class="compare-table">
        <thead>
          <tr>
            <th aria-label="Features"></th>
            ${th("Free", "btn--outline", "Create Free Account", "signup.html")}
            ${th("Essentials", "btn--primary", "Sign Up For Essentials", "signup.html")}
            ${th("Pro", "btn--navy", "Sign Up For Pro", "signup.html")}
            ${th("Autopilot", "btn--violet", "Sign Up for Autopilot", "autopilot.html#book-call", ' class="autopilot-col"')}
          </tr>
        </thead>
        <tbody>
          ${compareGroup("Marketing & Listing", "Our team markets your rental & manages inquiries", [
            ["Marketed to top listing sites", yes(), yes(), yes(), yes("violet")],
            ["Number of listings", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
            ["Listing page review", "Up to 48 hours", "Less than 24 hours", "Less than 24 hours", "Less than 24 hours"],
            ["Lead management", yes(), yes(), yes(), yes("violet")],
            ["Showing scheduling", yes(), yes(), yes(), yes("violet")],
          ])}
          ${compareGroup("Applications & screening", "Included per property", [
            ["Rental applications", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
            ["Credit / criminal / eviction reports", yes(), yes(), yes(), yes("violet")],
            ["Screening report turnaround", "Up to 48 hours", "Less than 24 hours", "Less than 24 hours", "Less than 24 hours"],
            ["Income verification", no(), no(), yes(), yes("violet")],
            ["Custom application questions", no(), no(), yes(), yes("violet")],
          ])}
          ${compareGroup("Leases & payments", "Rent handled end to end", [
            ["State-specific lease templates", yes(), yes(), yes(), yes("violet")],
            ["E-signatures", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
            ["ACH rent collection", yes(), yes(), yes(), yes("violet")],
            ["Fast payouts (2 days)", no(), yes(), yes(), yes("violet")],
            ["Late-fee automation", yes(), yes(), yes(), yes("violet")],
          ])}
          ${compareGroup("Operations & support", "A dedicated coordinator", [
            ["Maintenance tracking", yes(), yes(), yes(), yes("violet")],
            ["Maintenance coordination", no(), no(), no(), yes("violet")],
            ["Accounting &amp; expense reports", no(), no(), yes(), yes("violet")],
            ["Team members &amp; roles", no(), no(), yes(), yes("violet")],
            ["Priority support", no(), yes(), yes(), yes("violet")],
          ])}
        </tbody>
      </table>
    </div>
  </div>
</section>

<!-- Renter fees -->
<section class="section">
  <div class="container">
    <div class="renter-fees reveal">
      <div class="renter-fees-head">
        <span class="eyebrow">Transparent by design</span>
        <h2>What your renters pay</h2>
        <p>No hidden charges. These are the only fees a renter ever sees, and each one is optional or tied to a service they choose.</p>
      </div>
      <div class="fees-grid">
        <div class="fee-item"><b>$45</b><strong>Screening fee</strong><span>Per applicant, paid directly to the reporting agencies.</span></div>
        <div class="fee-item"><b>Free</b><strong>ACH bank payments</strong><span>Paying rent from a bank account costs nothing.</span></div>
        <div class="fee-item"><b>3.49%</b><strong>Card payments</strong><span>Only if the renter chooses to pay by debit or credit card.</span></div>
        <div class="fee-item"><b>$4.95/mo</b><strong>Rent reporting</strong><span>Optional service that builds the renter's credit history.</span></div>
        <div class="fee-item"><b>$9/mo</b><strong>Renters insurance</strong><span>Optional policy meeting most lease requirements.</span></div>
      </div>
    </div>
  </div>
</section>
`;

export const pricingFaq = [
  {
    q: "Can I use the Free plan forever?",
    a: "<p>Yes. The Free plan has no time limit and no door limit. You only pay if you choose an upgrade or optional renter services.</p>",
  },
  {
    q: "What's the difference between Essentials and Pro?",
    a: "<p>Essentials adds faster payouts, rent reporting and priority support. Pro adds team access, accounting reports, income verification and custom applications — built for portfolios and staff.</p>",
  },
  {
    q: "How is the Autopilot flat fee calculated?",
    a: "<p>It's a fixed monthly amount per property based on your market and door count — never a percentage of rent. Book a call and we'll quote your exact properties.</p>",
  },
  {
    q: "Can I change or cancel plans anytime?",
    a: "<p>Yes. Upgrades apply immediately; downgrades take effect at the end of your billing period. Annual plans are refunded pro-rata within the first 30 days.</p>",
  },
  {
    q: "Do renters pay anything to apply?",
    a: "<p>Applying is free. Renters only pay the $45 screening fee when they authorize their own reports, plus optional services they choose.</p>",
  },
  {
    q: "Are there setup or listing fees?",
    a: "<p>No. Listing syndication, applications, leases and ACH rent collection carry no setup, posting or per-transaction fees for landlords.</p>",
  },
];