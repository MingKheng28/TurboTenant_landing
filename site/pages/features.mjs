import { icon, avatar } from "../partials.mjs";

const crumb = (label) => `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> ${icon("chev", 13).replace("<svg", '<svg style="transform:rotate(-90deg)"')} <span>${label}</span></nav>`;

/* ============ Rental Advertising ============ */
export const advertising = `
<section class="page-hero">
  <div class="container">
    <div class="page-hero-grid">
      <div>
        ${crumb("Rental Advertising")}
        <span class="eyebrow eyebrow--cyan">Rental advertising</span>
        <h1>One listing. <span class="hl">Dozens of sites.</span> Zero cost.</h1>
        <p class="lead">Publish your rental once and reach renters wherever they search. Every inquiry lands in one lead inbox, so you respond fast and fill the unit faster.</p>
        <div class="page-hero-actions">
          <a class="btn btn--primary btn--lg" href="signup.html">Post a Listing Free</a>
          <a class="link-arrow" href="tenant-screening.html">Next: screen applicants ${icon("arrow", 16)}</a>
        </div>
        <p class="hero-micro">${icon("checkCircle", 16)} Free syndication · Unlimited listings · No expiry games</p>
      </div>
      <div class="reveal" data-delay="1">
        <div class="mock-window">
          <div class="mock-bar"><i></i><i></i><i></i><span>Listing distribution</span></div>
          <div class="mock-body">
            <div class="mock-row">${avatar("3B", "#033a6d")}<span class="mr-name">3 bed · 2 bath · Austin, TX<small>$2,150/mo · Available Jan 1</small></span><span class="pill pill--green">Live</span></div>
            <div class="mock-sites" style="margin:12px 0"><span>Zillow</span><span>Trulia</span><span>HotPads</span><span>Apartments.com</span><span>Realtor.com</span><span>Redfin</span><span>Rent.com</span><span>+19 more</span></div>
            <div class="mock-stat-row" style="margin:0">
              <div class="mock-stat mock-stat--cyan"><b>212</b><span>Views this week</span></div>
              <div class="mock-stat mock-stat--green"><b>17</b><span>Inquiries</span></div>
              <div class="mock-stat mock-stat--violet"><b>6</b><span>Pre-qualified</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Why listings here perform</span>
      <h2>Reach renters where they already are</h2>
    </div>
    <div class="trio">
      <article class="trio-card reveal">
        <div class="trio-visual"><div class="mock-sites"><span>Zillow</span><span>Trulia</span><span>HotPads</span><span>Apartments.com</span><span>Realtor.com</span><span>Redfin</span><span>Rent.com</span><span>Facebook</span><span>+17 more</span></div></div>
        <h3>Syndicated in one click</h3>
        <p>Your listing propagates to 25+ national and regional rental sites automatically. Update it once and every site stays in sync.</p>
      </article>
      <article class="trio-card reveal" data-delay="1">
        <div class="trio-visual">
          <div class="mock-row">${avatar("JM", "#033a6d")}<span class="mr-name">Jordan M.<small>"Is the garage included?"</small></span><span class="pill pill--cyan">New</span></div>
          <div class="mock-row">${avatar("AS", "#52279d")}<span class="mr-name">Avery S.<small>Tour requested · Saturday</small></span><span class="pill pill--violet">Tour</span></div>
        </div>
        <h3>Every lead in one inbox</h3>
        <p>No more digging through email from six sites. Inquiries, replies, and tour requests live in a single organized thread per renter.</p>
      </article>
      <article class="trio-card reveal" data-delay="2">
        <div class="trio-visual">
          <div class="mock-row">${avatar("PQ", "#04bf8d")}<span class="mr-name">Pre-screen questions<small>Pets · Move date · Income range</small></span><span class="pill pill--green">Auto</span></div>
          <div class="mock-row">${avatar("6/17", "#ff9250")}<span class="mr-name">6 of 17 fit your criteria<small>Respond to the best first</small></span><span class="pill pill--yellow">Filtered</span></div>
        </div>
        <h3>Pre-qualify before you tour</h3>
        <p>Optional screening questions filter for fit up front, so your first showing is with someone who could actually sign.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section--sky">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">How it works</span><h2>Live everywhere in minutes</h2></div>
    <div class="steps">
      <article class="step-card reveal"><span class="step-num">1</span><h3>Describe your rental</h3><p>Address, photos, rent, and details — one guided form, saved as you go.</p></article>
      <article class="step-card reveal" data-delay="1"><span class="step-num">2</span><h3>We publish everywhere</h3><p>Your listing goes live across the syndication network, usually within hours.</p></article>
      <article class="step-card reveal" data-delay="2"><span class="step-num">3</span><h3>Work your lead inbox</h3><p>Reply, pre-qualify, and schedule tours. When you're ready, move the best lead straight into an application.</p></article>
    </div>
  </div>
</section>
`;

export const advertisingFaq = [
  { q: "Is listing really free?", a: `<p>Yes — publishing and syndication cost landlords nothing, with no listing expiry tricks. The platform earns when applicants purchase <a href="tenant-screening.html">screening reports</a> or renters choose optional payment extras.</p>` },
  { q: "Which sites receive my listing?", a: `<p>The network spans 25+ destinations including major national portals and regional sites. You can see the full distribution list inside your account before publishing.</p>` },
  { q: "Can I edit or pause a live listing?", a: `<p>Any time. Changes propagate to every syndicated site, and you can pause or unpause without losing your lead history.</p>` },
];

/* ============ Tenant Screening ============ */
export const screening = `
<section class="page-hero">
  <div class="container">
    <div class="page-hero-grid">
      <div>
        ${crumb("Tenant Screening")}
        <span class="eyebrow eyebrow--cyan">Applications & tenant screening</span>
        <h1>Rent to the right person, <span class="hl">with the receipts</span></h1>
        <p class="lead">Credit, criminal, and eviction reports from a major national bureau — plus identity and income checks. Applicants pay for their own reports, so thorough screening costs you $0.</p>
        <div class="page-hero-actions">
          <a class="btn btn--primary btn--lg" href="signup.html">Start Screening Free</a>
          <a class="link-arrow" href="rental-lease-agreement.html">Next: sign the lease ${icon("arrow", 16)}</a>
        </div>
        <p class="hero-micro">${icon("checkCircle", 16)} Reports reusable across applications · FCRA-compliant process</p>
      </div>
      <div class="reveal" data-delay="1">
        <div class="mock-window">
          <div class="mock-bar"><i></i><i></i><i></i><span>Screening report · Applicant #2041</span></div>
          <div class="mock-body">
            <div class="mock-gauge">
              <span class="gauge"><i>742</i></span>
              <ul>
                <li>${icon("checkCircle", 15)} Credit history verified</li>
                <li>${icon("checkCircle", 15)} National background clear</li>
                <li>${icon("checkCircle", 15)} No eviction filings found</li>
                <li>${icon("checkCircle", 15)} Identity confirmed</li>
              </ul>
            </div>
            <div class="mock-row" style="margin-top:14px">${avatar("3.1x", "#04bf8d")}<span class="mr-name">Income-to-rent ratio<small>Verified income insights</small></span><span class="pill pill--green">Strong</span></div>
            <div class="mock-sign">${icon("checkCircle", 15)} Recommended for approval</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Inside every report</span>
      <h2>The full picture, not a gut feeling</h2>
      <p>One missed red flag can cost thousands in lost rent and legal fees. Each report checks the things that actually predict a good tenancy.</p>
    </div>
    <div class="feat-grid">
      <article class="feat-card reveal"><span class="feat-icon">${icon("chart", 24)}</span><h3>Credit & Payment History</h3><p>Score, tradelines, collections, and payment patterns from a national credit bureau — the financial track record that matters.</p></article>
      <article class="feat-card reveal" data-delay="1"><span class="feat-icon feat-icon--violet">${icon("shield", 24)}</span><h3>Criminal Background</h3><p>A nationwide records search with clear, consistent reporting you can apply fairly across every applicant.</p></article>
      <article class="feat-card reveal" data-delay="2"><span class="feat-icon feat-icon--orange">${icon("scale", 24)}</span><h3>Eviction Records</h3><p>Filed eviction history surfaced before you sign — the single strongest signal of future risk.</p></article>
      <article class="feat-card reveal"><span class="feat-icon feat-icon--green">${icon("users", 24)}</span><h3>Identity Verification</h3><p>Confirm the applicant is who they claim to be, protecting you from synthetic-identity rental fraud.</p></article>
      <article class="feat-card reveal" data-delay="1"><span class="feat-icon feat-icon--yellow">${icon("dollar", 24)}</span><h3>Income Insights</h3><p>Optional verified income signals show whether rent fits comfortably in the applicant's budget.</p></article>
      <article class="feat-card reveal" data-delay="2"><span class="feat-icon">${icon("doc", 24)}</span><h3>Reusable Reports</h3><p>Renters buy one report and can share it across applications — a fairer deal that gets you more applicants.</p></article>
    </div>
  </div>
</section>

<section class="section section--sky">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">How it works</span><h2>From application to decision</h2></div>
    <div class="steps">
      <article class="step-card reveal"><span class="step-num">1</span><h3>Send your application</h3><p>Share a link or invite leads directly. Customize questions on paid plans to match your criteria.</p></article>
      <article class="step-card reveal" data-delay="1"><span class="step-num">2</span><h3>Applicant orders reports</h3><p>They authorize and pay for their screening securely. You never handle their sensitive data directly.</p></article>
      <article class="step-card reveal" data-delay="2"><span class="step-num">3</span><h3>Decide with confidence</h3><p>Review the organized report, apply your criteria consistently, and move the winner straight into a lease.</p></article>
    </div>
  </div>
</section>
`;

export const screeningFaq = [
  { q: "Who pays for screening?", a: `<p>The applicant pays a one-time fee for their report bundle and can reuse it on other applications. Landlords pay nothing to request or review reports.</p>` },
  { q: "What's in the report bundle?", a: `<p>Credit history and score, a national criminal background search, eviction records, and identity verification. Optional income insights are available on <a href="pricing.html">paid plans</a>.</p>` },
  { q: "How do I stay fair-housing compliant?", a: `<p>Apply the same written criteria to every applicant, use the consistent report format for decisions, and keep records in your account. Our education library covers fair housing basics for landlords.</p>` },
];

/* ============ Rent Collection ============ */
export const rentCollection = `
<section class="page-hero">
  <div class="container">
    <div class="page-hero-grid">
      <div>
        ${crumb("Rent Collection")}
        <span class="eyebrow eyebrow--green">Online rent collection</span>
        <h1>Rent that arrives <span class="hl--green">on the first</span>, every month</h1>
        <p class="lead">Autopay, automatic reminders, and late fees that apply themselves. Renters pay by bank transfer or card; you watch deposits land and your books update in real time.</p>
        <div class="page-hero-actions">
          <a class="btn btn--primary btn--lg" href="signup.html">Collect Rent Free</a>
          <a class="link-arrow" href="pricing.html">Faster payouts on Premium ${icon("arrow", 16)}</a>
        </div>
        <p class="hero-micro">${icon("checkCircle", 16)} Free ACH payments · Bank-level encryption</p>
      </div>
      <div class="reveal" data-delay="1">
        <div class="mock-window">
          <div class="mock-bar"><i></i><i></i><i></i><span>December rent · 7 units</span></div>
          <div class="mock-body">
            <div class="mock-stat-row">
              <div class="mock-stat mock-stat--green"><b>$12,480</b><span>Collected</span></div>
              <div class="mock-stat mock-stat--cyan"><b>6 / 7</b><span>Paid on time</span></div>
              <div class="mock-stat mock-stat--violet"><b>$1,850</b><span>Scheduled</span></div>
            </div>
            <div class="mock-row">${avatar("12", "#04bf8d")}<span class="mr-name">124 Maple St<small>Autopay · Dec 1, 6:02 AM</small></span><span class="pill pill--green">Paid</span></div>
            <div class="mock-row">${avatar("8B", "#00a3d9")}<span class="mr-name">8 Birch Ave · Unit B<small>Autopay · Dec 1, 6:02 AM</small></span><span class="pill pill--green">Paid</span></div>
            <div class="mock-row">${avatar("77", "#ff9250")}<span class="mr-name">77 Cedar Ct<small>Reminder sent · due Dec 5</small></span><span class="pill pill--yellow">Pending</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Set it once</span>
      <h2>The chase ends here</h2>
    </div>
    <div class="trio">
      <article class="trio-card reveal">
        <div class="trio-visual">
          <div class="mock-row">${avatar("AP", "#04bf8d")}<span class="mr-name">Autopay enabled<small>Charges on the 1st, automatically</small></span><span class="pill pill--green">On</span></div>
          <div class="mock-row">${avatar("RM", "#00a3d9")}<span class="mr-name">Smart reminders<small>Before due date · after grace period</small></span><span class="pill pill--cyan">Auto</span></div>
        </div>
        <h3>Autopay & reminders</h3>
        <p>Renters enroll once and never forget again. Gentle automatic nudges handle the rest — you stop being the reminder.</p>
      </article>
      <article class="trio-card reveal" data-delay="1">
        <div class="trio-visual">
          <div class="mock-row">${avatar("LF", "#ff9250")}<span class="mr-name">Late fee rule<small>$50 after 5-day grace period</small></span><span class="pill pill--yellow">Active</span></div>
          <div class="mock-row">${avatar("+$", "#e5484d")}<span class="mr-name">Fee applied automatically<small>Dec 6 · Cedar Ct</small></span><span class="pill pill--red">Applied</span></div>
        </div>
        <h3>Late fees, enforced fairly</h3>
        <p>Define your grace period and fee once. The system applies it consistently and documents every step — no awkward conversations.</p>
      </article>
      <article class="trio-card reveal" data-delay="2">
        <div class="trio-visual">
          <div class="mock-stat-row" style="margin:0">
            <div class="mock-stat mock-stat--green"><b>$4,210</b><span>Income</span></div>
            <div class="mock-stat mock-stat--cyan"><b>$612</b><span>Expenses</span></div>
            <div class="mock-stat mock-stat--violet"><b>$3,598</b><span>Net</span></div>
          </div>
          <div class="mock-chart" aria-hidden="true"><i style="height:40%"></i><i style="height:62%"></i><i style="height:55%"></i><i style="height:78%"></i><i style="height:70%"></i><i style="height:92%"></i></div>
        </div>
        <h3>Books that keep themselves</h3>
        <p>Every payment and expense is logged by property. Export clean reports at tax time instead of reconstructing a year from memory.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section--sky">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">How it works</span><h2>Three steps to hands-off rent</h2></div>
    <div class="steps">
      <article class="step-card reveal"><span class="step-num">1</span><h3>Connect your account</h3><p>Securely link a payout account. Payments are processed with bank-level encryption through established providers.</p></article>
      <article class="step-card reveal" data-delay="1"><span class="step-num">2</span><h3>Invite your renters</h3><p>They set up bank or card payment in minutes and can enroll in autopay and optional credit-building rent reporting.</p></article>
      <article class="step-card reveal" data-delay="2"><span class="step-num">3</span><h3>Watch rent arrive</h3><p>Deposits land on schedule, reminders and late fees run themselves, and your ledger stays current.</p></article>
    </div>
  </div>
</section>
`;

export const rentFaq = [
  { q: "What does rent collection cost?", a: `<p>ACH bank payments are free for landlords and renters. Optional card payments carry a renter-side convenience fee, and <a href="pricing.html">Premium</a> speeds up landlord payouts.</p>` },
  { q: "What if a renter pays late?", a: `<p>Automatic reminders go out before the due date and after your grace period. Late fees you've configured apply themselves, with a timestamped record of every notice.</p>` },
  { q: "Can renters build credit by paying rent?", a: `<p>Yes — optional rent reporting on <a href="pricing.html">Premium and Pro</a> lets renters have on-time payments reported, which helps them qualify for their next home (and stay longer in yours).</p>` },
];

/* ============ Lease Agreements ============ */
export const leases = `
<section class="page-hero">
  <div class="container">
    <div class="page-hero-grid">
      <div>
        ${crumb("Lease Agreements")}
        <span class="eyebrow eyebrow--violet">State-specific lease agreements</span>
        <h1>A lease that holds up, <span class="hl--violet">signed in minutes</span></h1>
        <p class="lead">Lawyer-reviewed templates tailored to your state's rules, with the addendums you need and unlimited electronic signatures. Build, sign, and store — all in one place.</p>
        <div class="page-hero-actions">
          <a class="btn btn--primary btn--lg" href="signup.html">Create a Lease Free</a>
          <a class="link-arrow" href="collect-rent-payments-online.html">Next: collect rent ${icon("arrow", 16)}</a>
        </div>
        <p class="hero-micro">${icon("checkCircle", 16)} Unlimited e-signatures · Standard, month-to-month & room leases</p>
      </div>
      <div class="reveal" data-delay="1">
        <div class="mock-window">
          <div class="mock-bar"><i></i><i></i><i></i><span>Lease builder · Colorado</span></div>
          <div class="mock-doc">
            <h5>${icon("pen", 16)} Residential Lease Agreement</h5>
            <div class="mock-line w80"></div><div class="mock-line"></div><div class="mock-line w60"></div><div class="mock-line"></div><div class="mock-line w45"></div>
            <div class="mock-row" style="margin-top:12px">${avatar("PA", "#52279d")}<span class="mr-name">Pet addendum<small>Attached · 1 dog, deposit $300</small></span><span class="pill pill--violet">Added</span></div>
            <div class="mock-sign">${icon("checkCircle", 15)} E-signed by landlord & tenant</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Built to protect you</span>
      <h2>Not a generic PDF from the internet</h2>
    </div>
    <div class="feat-grid">
      <article class="feat-card reveal"><span class="feat-icon feat-icon--violet">${icon("scale", 24)}</span><h3>State-Specific by Default</h3><p>Templates reflect your state's disclosure requirements, notice periods, and deposit rules — reviewed by legal professionals.</p></article>
      <article class="feat-card reveal" data-delay="1"><span class="feat-icon">${icon("pen", 24)}</span><h3>Unlimited E-Signatures</h3><p>Send, sign, and countersign from any device. Every signature is timestamped and the executed copy is stored automatically.</p></article>
      <article class="feat-card reveal" data-delay="2"><span class="feat-icon feat-icon--green">${icon("doc", 24)}</span><h3>Addendums That Fit</h3><p>Pets, parking, appliances, mold, lead paint — attach the standard addendums or upload your own custom clauses.</p></article>
      <article class="feat-card reveal"><span class="feat-icon feat-icon--yellow">${icon("home", 24)}</span><h3>Every Lease Type</h3><p>Standard residential, month-to-month, and room rental agreements — each with the same state-aware foundation.</p></article>
      <article class="feat-card reveal" data-delay="1"><span class="feat-icon feat-icon--orange">${icon("bell", 24)}</span><h3>Renewal Reminders</h3><p>Know before a lease expires. Renew, revise terms, or transition to month-to-month without a deadline sneaking up.</p></article>
      <article class="feat-card reveal" data-delay="2"><span class="feat-icon">${icon("lock", 24)}</span><h3>Stored & Searchable</h3><p>Executed leases and documents live securely in your account — find any clause from any year in seconds.</p></article>
    </div>
  </div>
</section>

<section class="section section--sky">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">How it works</span><h2>From approved applicant to executed lease</h2></div>
    <div class="steps">
      <article class="step-card reveal"><span class="step-num">1</span><h3>Answer guided questions</h3><p>Rent, dates, deposits, rules — the builder assembles a compliant draft from your answers.</p></article>
      <article class="step-card reveal" data-delay="1"><span class="step-num">2</span><h3>Attach addendums</h3><p>Add pet, parking, or custom terms. Preview the complete document before anyone signs.</p></article>
      <article class="step-card reveal" data-delay="2"><span class="step-num">3</span><h3>E-sign and store</h3><p>Both parties sign electronically; the executed lease files itself and rent collection can begin.</p></article>
    </div>
  </div>
</section>
`;

export const leaseFaq = [
  { q: "Are the leases legally reviewed?", a: `<p>Templates are drafted and reviewed by legal professionals for each state's requirements. They're a strong foundation — for unusual situations, have your own attorney review the final document.</p>` },
  { q: "Is e-signing legally binding?", a: `<p>Yes. Electronic signatures on residential leases are valid under federal ESIGN and state UETA laws, and every signature carries an audit trail with timestamps.</p>` },
  { q: "Can I use my existing lease?", a: `<p>You can upload your own document for storage and e-sign, or run it through the free AI lease audit to flag potential compliance gaps before you use it.</p>` },
];