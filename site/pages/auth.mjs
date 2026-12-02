import { icon, logo, stars, avatar } from "../partials.mjs";

const authSide = (variant) => `
<aside class="auth-side">
  ${logo(true)}
  <div class="auth-side-copy">
    <h2>${variant === "signup" ? "Join over a million landlords getting it right" : "Welcome back to your rental business"}</h2>
    <p>${variant === "signup" ? "Listings, screening, leases, and rent — free to start, minutes to set up." : "Your listings, tenants, and payments are exactly where you left them."}</p>
    <div class="why-quote">
      <p>"${variant === "signup" ? "I listed on a Friday and had qualified applications by Sunday. The reports made the decision easy." : "Autopay changed my life. Rent shows up on the first and I haven't chased a check in two years."}</p>
      <cite>${variant === "signup" ? "Priya N. · 4-property landlord" : "Dana M. · 8-property landlord"}</cite>
    </div>
    <div class="auth-side-stats">
      <span><b>1m+</b><span>Landlords</span></span>
      <span><b>2m+</b><span>Units</span></span>
      <span><b>4.9★</b><span>Avg rating</span></span>
    </div>
  </div>
</aside>`;

export const loginBody = `
<div class="auth-layout">
  ${authSide("login")}
  <div class="auth-main">
    <div class="auth-card">
      <h1>Log in</h1>
      <p>New here? <a href="signup.html">Create a free account</a></p>
      <form data-auth="login" novalidate>
        <div class="field">
          <label for="login-email">Email address</label>
          <input id="login-email" type="email" required placeholder="you@email.com" autocomplete="email">
          <p class="err">Enter a valid email address.</p>
        </div>
        <div class="field">
          <label for="login-password">Password</label>
          <div class="pw-wrap">
            <input id="login-password" type="password" required placeholder="At least 8 characters" autocomplete="current-password">
            <button type="button" class="pw-toggle" aria-label="Show password">
              <span class="eye-on">${icon("eye", 18)}</span>
              <span class="eye-off" style="display:none">${icon("eyeOff", 18)}</span>
            </button>
          </div>
          <p class="err">Password must be at least 8 characters.</p>
        </div>
        <button class="btn btn--primary btn--block btn--lg" type="submit">Log in</button>
        <p class="auth-terms"><a href="#">Forgot password?</a> · <a href="login.html">I'm a renter</a></p>
      </form>
      <div class="auth-success">
        <span class="ok-ring">${icon("check", 30)}</span>
        <h2>You're in<span data-user-name-wrap>, <span data-user-name>landlord</span></span>!</h2>
        <p>Your dashboard is ready. In a production deployment this step would open your authenticated account.</p>
        <a class="btn btn--navy" href="index.html">Back to home</a>
      </div>
      <p class="demo-note">Design prototype: credentials are validated locally only — no authentication backend is connected and nothing is transmitted.</p>
    </div>
  </div>
</div>`;

export const signupBody = `
<div class="auth-layout">
  ${authSide("signup")}
  <div class="auth-main">
    <div class="auth-card">
      <h1>Create your free account</h1>
      <p>Already a member? <a href="login.html">Log in</a></p>
      <form data-auth="signup" novalidate>
        <div class="field-row">
          <div class="field">
            <label for="first-name">First name</label>
            <input id="first-name" type="text" required placeholder="Alex" autocomplete="given-name">
            <p class="err">Please enter your first name.</p>
          </div>
          <div class="field">
            <label for="last-name">Last name</label>
            <input id="last-name" type="text" required placeholder="Rivera" autocomplete="family-name">
            <p class="err">Please enter your last name.</p>
          </div>
        </div>
        <div class="field">
          <label for="signup-email">Email address</label>
          <input id="signup-email" type="email" required placeholder="you@email.com" autocomplete="email">
          <p class="err">Enter a valid email address.</p>
        </div>
        <div class="field">
          <label for="signup-password">Password</label>
          <div class="pw-wrap">
            <input id="signup-password" type="password" required placeholder="8+ characters" autocomplete="new-password">
            <button type="button" class="pw-toggle" aria-label="Show password">
              <span class="eye-on">${icon("eye", 18)}</span>
              <span class="eye-off" style="display:none">${icon("eyeOff", 18)}</span>
            </button>
          </div>
          <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <p class="err">Password must be at least 8 characters.</p>
        </div>
        <div class="field">
          <label for="password-confirm">Confirm password</label>
          <input id="password-confirm" type="password" required placeholder="Repeat your password" autocomplete="new-password">
          <p class="err">Passwords don't match.</p>
        </div>
        <button class="btn btn--primary btn--block btn--lg" type="submit">Get Started Free</button>
        <p class="auth-terms">By signing up you agree to the <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>.</p>
      </form>
      <div class="auth-success">
        <span class="ok-ring">${icon("check", 30)}</span>
        <h2>Welcome, <span data-user-name>landlord</span>!</h2>
        <p>Your free account would now be created. List your first rental, invite a tenant, or explore the toolbox.</p>
        <a class="btn btn--primary" href="property-management-software.html">Explore the software</a>
      </div>
      <p class="demo-note">Design prototype: this form validates locally only — no account is created and no data leaves your browser.</p>
    </div>
  </div>
</div>`;