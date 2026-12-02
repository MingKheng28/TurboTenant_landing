import { icon } from "../partials.mjs";

export const autopilot = `
<section class="page-hero page-hero--violet">
  <div class="container">
    <div class="page-hero-grid">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> ${icon("chev", 13).replace("<svg", '<svg style="transform:rotate(-90deg)"')} <span>Fully Managed</span></nav>
        <span class="eyebrow eyebrow--violet">Full-service property management</span>
        <h1>Your rental, run for you. <span class="hl--violet">One flat fee.</span></h1>
        <p class="lead">A dedicated team markets your unit, places a screened tenant, collects rent, and coordinates repairs — for a predictable monthly price, not a percentage of your rent. You don't pay until you get paid.</p>
        <div class="page-hero-actions">
          <a class="btn btn--violet btn--lg" href="#book-call">Book a Call With Our Team</a>
          <a class="link-arrow link-arrow--violet" href="#pricing-fee">See how the fee works ${icon("arrow", 16)}</a>
        </div>
        <p class="hero-micro">${icon("checkCircle", 16)} Available in 14 states · No long-term lock-in</p>
      </div>
      <figure class="reveal" data-delay="1" style="border-radius:var(--radius-lg); overflow:hidden; box-shadow:var(--shadow-lg)">
        <img src="assets/img/fully-managed.png" alt="A landlord relaxing while her property is fully managed" style="width:100%; height:420px; object-fit:cover">
      </figure>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow eyebrow--violet">What the team handles</span>
      <h2>Everything between you and a quiet phone</h2>
      <p>You keep ownership and visibility. We keep the workload.</p>
    </div>
    <div class="svc-grid" id="placement">
      <article class="svc-card reveal"><span class="feat-icon">${icon("camera", 24)}</span><h3>Professional Listing Photos</h3><p>Pro photography that makes your unit stand out on every site — included, not an upsell.</p></article>
      <article class="svc-card reveal" data-delay="1"><span class="feat-icon">${icon("megaphone", 24)}</span><h3>Marketing & Tenant Placement</h3><p>Syndicated listings, prompt lead response, and pre-qualified applicants so vacancies close faster.</p></article>
      <article class="svc-card reveal" data-delay="2"><span class="feat-icon">${icon("door", 24)}</span><h3>Self-Guided Showings</h3><p>Verified renters tour on their own schedule with secure access — no more weekend open-house marathons.</p></article>
      <article class="svc-card reveal" id="maintenance"><span class="feat-icon">${icon("wrench", 24)}</span><h3>Maintenance Coordination</h3><p>Vetted local vendors, fair quotes, and repairs tracked to completion — with zero markups on the work.</p></article>
      <article class="svc-card reveal" data-delay="1" id="communications"><span class="feat-icon">${icon("chat", 24)}</span><h3>Renter Communications</h3><p>Every message, request, and notice handled by the team and visible to you in your dashboard.</p></article>
      <article class="svc-card reveal" data-delay="2"><span class="feat-icon">${icon("dollar", 24)}</span><h3>Rent Collection & Books</h3><p>Autopay, reminders, late-fee enforcement, and clean monthly statements without you lifting a finger.</p></article>
    </div>
  </div>
</section>

<section class="section section--sky" id="pricing-fee">
  <div class="container">
    <div class="flat-fee reveal">
      <div>
        <span class="eyebrow" style="color:#d9c9f0">Flat-fee pricing</span>
        <h3>A fee you can predict, not a cut of your rent</h3>
        <p>Traditional managers take 8–12% of rent every month — forever. Our full-service team charges one flat monthly rate per property, and only while it's occupied and paying.</p>
        <ul>
          <li>${icon("checkCircle", 17)} No placement commission on top</li>
          <li>${icon("checkCircle", 17)} No repair markups, no junk fees</li>
          <li>${icon("checkCircle", 17)} You don't pay until rent is collected</li>
        </ul>
      </div>
      <div style="text-align:center">
        <div class="fee-num">$99<small> /mo per property</small></div>
        <p style="margin:14px 0 24px">Typical starting rate. Exact pricing depends on your state and property — get a quote in one call.</p>
        <a class="btn btn--primary btn--lg" href="#book-call">Get My Quote</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">How it starts</span>
      <h2>Handed off in three steps</h2>
    </div>
    <div class="steps">
      <article class="step-card reveal"><span class="step-num">1</span><h3>Tell us about your rental</h3><p>A 20-minute call covers your property, your goals, and a transparent quote for your market.</p></article>
      <article class="step-card reveal" data-delay="1"><span class="step-num">2</span><h3>We prepare and market</h3><p>Pro photos, a syndicated listing, and managed showings — while you approve the big decisions.</p></article>
      <article class="step-card reveal" data-delay="2"><span class="step-num">3</span><h3>You watch rent arrive</h3><p>A screened tenant signs, autopay turns on, and your dashboard shows everything the team does.</p></article>
    </div>
  </div>
</section>

<section class="section section--sky" id="book-call">
  <div class="container">
    <div class="why-row" style="border:none; padding:0">
      <div class="why-copy reveal">
        <span class="eyebrow eyebrow--violet">Talk to a human</span>
        <h3>Book a call with our team</h3>
        <p>Tell us where your rental is and what you'd like off your plate. We'll confirm availability in your state and put together a flat-fee quote — no pressure, no obligation.</p>
        <ul class="check-list">
          <li>${icon("checkCircle", 18)}<span>20 minutes, phone or video</span></li>
          <li>${icon("checkCircle", 18)}<span>Quote tailored to your property and state</span></li>
          <li>${icon("checkCircle", 18)}<span>Keep self-managing free if it's not a fit</span></li>
        </ul>
      </div>
      <div class="why-visual reveal" data-delay="1">
        <div class="mock-window">
          <div class="mock-bar"><i></i><i></i><i></i><span>Request a call</span></div>
          <div class="mock-body" style="padding:24px">
            <form id="book-call-form" novalidate>
              <div class="field-row">
                <div class="field"><label for="bc-name">Full name</label><input id="bc-name" type="text" required placeholder="Alex Rivera"><p class="err">Please enter your name.</p></div>
                <div class="field"><label for="bc-email">Email</label><input id="bc-email" type="email" required placeholder="alex@email.com"><p class="err">Enter a valid email address.</p></div>
              </div>
              <div class="field-row">
                <div class="field"><label for="bc-state">Property state</label>
                  <select id="bc-state" required>
                    <option value="">Select state</option>
                    ${["Arizona","California","Colorado","Connecticut","Florida","Georgia","Nevada","North Carolina","Oregon","Tennessee","Texas","Utah","Virginia","Washington"].map((s) => `<option>${s}</option>`).join("")}
                  </select>
                  <p class="err">Choose your property's state.</p>
                </div>
                <div class="field"><label for="bc-units">Units to manage</label>
                  <select id="bc-units"><option>1</option><option>2–5</option><option>6–15</option><option>16+</option></select>
                </div>
              </div>
              <button class="btn btn--violet btn--block" type="submit">Request My Call</button>
            </form>
            <div class="auth-success" id="book-call-done">
              <span class="ok-ring">${icon("check", 30)}</span>
              <h2>Request received</h2>
              <p>Our team will reach out within one business day to schedule your call and prepare your quote.</p>
              <a class="btn btn--ghost" href="index.html">Back to home</a>
            </div>
            <p class="demo-note">Design prototype: this form validates and confirms locally; no data is sent to a server.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`;

export const autopilotFaq = [
  { q: "Where is Fully Managed available?", a: `<p>Currently in 14 states: Arizona, California, Colorado, Connecticut, Florida, Georgia, Nevada, North Carolina, Oregon, Tennessee, Texas, Utah, Virginia, and Washington. Pick your state on the <a href="index.html">homepage</a> to check eligibility instantly.</p>` },
  { q: "How is the flat fee different from a percentage manager?", a: `<p>A percentage manager's bill grows when your rent grows. Our fee stays flat per property, includes placement and coordination, and pauses when the unit is vacant — you don't pay until rent is collected.</p>` },
  { q: "Do I lose visibility into my property?", a: `<p>No — you gain it. Every message, showing, report, repair, and payment appears in your dashboard. You approve major decisions; the team handles the routine.</p>` },
  { q: "Can I start with tenant placement only?", a: `<p>Yes. <a href="#placement">Placement</a> covers photos, marketing, showings, and screening as a one-time engagement, then you self-manage free with the <a href="property-management-software.html">landlord software</a>.</p>` },
];