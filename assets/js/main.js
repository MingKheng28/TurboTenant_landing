/* TurboTenant-style site interactions */
(function () {
  "use strict";

  /* ---------- Promo bar dismiss ---------- */
  var promoBar = document.getElementById("promo-bar");
  if (promoBar) {
    var promoClose = promoBar.querySelector(".promo-close");
    if (promoClose) {
      promoClose.addEventListener("click", function () {
        promoBar.classList.add("dismissed");
        document.body.classList.add("no-promo");
      });
    }
  }

  /* ---------- Sticky header ---------- */
  var header = document.querySelector(".site-header");
  if (header && !header.classList.contains("solid")) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    header.addEventListener("mouseenter", function () { header.classList.add("scrolled"); });
    header.addEventListener("mouseleave", function () {
      if (window.scrollY <= 8 && !header.classList.contains("menu-open")) header.classList.remove("scrolled");
      closeAllMegas();
    });
  }

  /* ---------- Desktop mega menu ---------- */
  var navItems = Array.prototype.slice.call(document.querySelectorAll(".nav-item.has-mega"));
  function closeAllMegas(except) {
    navItems.forEach(function (it) { if (it !== except) it.classList.remove("open"); });
  }
  navItems.forEach(function (item) {
    var trigger = item.querySelector(".nav-link");
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !item.classList.contains("open");
      closeAllMegas(item);
      item.classList.toggle("open", willOpen);
    });
    item.addEventListener("mouseenter", function () {
      if (window.innerWidth > 1024) { closeAllMegas(item); item.classList.add("open"); }
    });
    item.addEventListener("mouseleave", function () {
      if (window.innerWidth > 1024) item.classList.remove("open");
    });
  });
  document.addEventListener("click", function () { closeAllMegas(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeAllMegas(); closeMobileMenu(); }
  });

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.querySelector(".mobile-menu");
  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("open");
    if (header) header.classList.remove("menu-open");
    document.body.style.overflow = "";
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      header.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.querySelector(".icon-open").style.display = open ? "none" : "block";
      menuToggle.querySelector(".icon-close").style.display = open ? "block" : "none";
    });
    mobileMenu.querySelectorAll(".mm-head").forEach(function (btn) {
      btn.addEventListener("click", function () {
        btn.parentElement.classList.toggle("open");
      });
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMobileMenu);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024) closeMobileMenu();
    });
  }

  /* ---------- Hero state selector ---------- */
  var stateSelect = document.getElementById("state-select");
  var eligibleBox = document.getElementById("hero-eligible");
  var defaultCta = document.getElementById("hero-default-cta");
  var FULL_SERVICE = ["Arizona", "California", "Colorado", "Connecticut", "Florida", "Georgia", "Nevada", "North Carolina", "Oregon", "Tennessee", "Texas", "Utah", "Virginia", "Washington"];
  if (stateSelect && eligibleBox) {
    stateSelect.addEventListener("change", function () {
      var eligible = FULL_SERVICE.indexOf(stateSelect.value) !== -1;
      eligibleBox.classList.toggle("show", eligible);
      if (defaultCta) defaultCta.style.display = eligible ? "none" : "";
    });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1600;
    var start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cObs.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cObs.observe(c); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { rObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    var presetOpen = item.classList.contains("open");
    q.setAttribute("aria-expanded", String(presetOpen));
    if (presetOpen) a.style.maxHeight = a.scrollHeight + "px";
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      var list = item.closest(".faq-list");
      if (list) {
        list.querySelectorAll(".faq-item.open").forEach(function (other) {
          if (other !== item) {
            other.classList.remove("open");
            other.querySelector(".faq-a").style.maxHeight = "0px";
            other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          }
        });
      }
      item.classList.toggle("open", !isOpen);
      q.setAttribute("aria-expanded", String(!isOpen));
      a.style.maxHeight = !isOpen ? a.scrollHeight + "px" : "0px";
    });
  });

  /* ---------- Testimonial carousel ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var track = root.querySelector(".testi-track");
    var cards = track.children;
    var prev = root.querySelector(".testi-prev");
    var next = root.querySelector(".testi-next");
    var dotsWrap = root.querySelector(".testi-dots");
    var index = 0;

    function perView() {
      if (window.innerWidth <= 770) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }
    function maxIndex() { return Math.max(0, cards.length - perView()); }
    function render() {
      index = Math.min(index, maxIndex());
      var gap = parseFloat(getComputedStyle(track).gap) || 24;
      var cardW = cards[0].getBoundingClientRect().width + gap;
      track.style.transform = "translateX(" + (-index * cardW) + "px)";
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index >= maxIndex();
      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        for (var i = 0; i <= maxIndex(); i++) {
          var b = document.createElement("button");
          b.setAttribute("aria-label", "Go to slide " + (i + 1));
          if (i === index) b.classList.add("on");
          (function (n) { b.addEventListener("click", function () { index = n; render(); }); })(i);
          dotsWrap.appendChild(b);
        }
      }
    }
    if (prev) prev.addEventListener("click", function () { index = Math.max(0, index - 1); render(); });
    if (next) next.addEventListener("click", function () { index = Math.min(maxIndex(), index + 1); render(); });
    if (root.hasAttribute("data-auto")) {
      var paused = false;
      var pauseBtn = root.querySelector("[data-pause]");
      var timer = setInterval(function () {
        if (paused || document.hidden) return;
        index = index >= maxIndex() ? 0 : index + 1;
        render();
      }, 5000);
      if (pauseBtn) {
        pauseBtn.addEventListener("click", function () {
          paused = !paused;
          pauseBtn.classList.toggle("paused", paused);
          pauseBtn.lastChild.textContent = paused ? " Play" : " Pause";
          pauseBtn.setAttribute("aria-label", paused ? "Resume review carousel" : "Pause review carousel");
        });
      }
    }
    var rT;
    window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(render, 120); });
    render();
  });

  /* ---------- Pricing billing toggle ---------- */
  var billingToggle = document.querySelector("[data-billing-toggle]");
  if (billingToggle) {
    var btns = billingToggle.querySelectorAll("button");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("on"); });
        btn.classList.add("on");
        var mode = btn.getAttribute("data-billing");
        document.querySelectorAll("[data-price-monthly]").forEach(function (el) {
          el.textContent = mode === "annual" ? el.getAttribute("data-price-annual") : el.getAttribute("data-price-monthly");
        });
        document.querySelectorAll("[data-billed-monthly]").forEach(function (el) {
          el.textContent = mode === "annual" ? el.getAttribute("data-billed-annual") : el.getAttribute("data-billed-monthly");
        });
      });
    });
  }

  /* ---------- Rent estimator (toolbox widget) ---------- */
  var estimator = document.getElementById("rent-estimator");
  if (estimator) {
    var beds = estimator.querySelector("#est-beds");
    var baths = estimator.querySelector("#est-baths");
    var sqft = estimator.querySelector("#est-sqft");
    var out = estimator.querySelector("#est-output");
    function estimate() {
      var b = parseFloat(beds.value) || 2;
      var ba = parseFloat(baths.value) || 1;
      var s = parseFloat(sqft.value) || 950;
      var val = 650 + b * 320 + ba * 140 + s * 0.42;
      var lo = Math.round(val * 0.92 / 25) * 25;
      var hi = Math.round(val * 1.1 / 25) * 25;
      out.textContent = "$" + lo.toLocaleString() + " – $" + hi.toLocaleString();
    }
    [beds, baths, sqft].forEach(function (inp) { inp.addEventListener("input", estimate); });
    estimate();
  }

  /* ---------- Auth forms ---------- */
  function setErr(input, on) {
    var field = input.closest(".field");
    if (!field) return;
    field.classList.toggle("show-err", on);
    input.classList.toggle("invalid", on);
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  document.querySelectorAll("form[data-auth]").forEach(function (form) {
    var pw = form.querySelector("input[type=password]");
    var toggle = form.querySelector(".pw-toggle");
    if (pw && toggle) {
      toggle.addEventListener("click", function () {
        var show = pw.type === "password";
        pw.type = show ? "text" : "password";
        toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
        toggle.querySelector(".eye-on").style.display = show ? "none" : "block";
        toggle.querySelector(".eye-off").style.display = show ? "block" : "none";
      });
    }
    var meter = form.querySelector(".pw-meter");
    if (pw && meter) {
      pw.addEventListener("input", function () {
        var v = pw.value, score = 0;
        if (v.length >= 8) score++;
        if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
        if (/\d/.test(v)) score++;
        if (/[^A-Za-z0-9]/.test(v)) score++;
        meter.className = "pw-meter" + (v ? " s" + Math.max(1, score) : "");
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("input[required]").forEach(function (inp) {
        var bad = !inp.value.trim() ||
          (inp.type === "email" && !validEmail(inp.value.trim())) ||
          (inp.type === "password" && inp.value.length < 8);
        setErr(inp, bad);
        if (bad) ok = false;
      });
      var pw2 = form.querySelector("#password-confirm");
      if (pw && pw2) {
        var mismatch = pw2.value !== pw.value || !pw2.value;
        setErr(pw2, mismatch);
        if (mismatch) ok = false;
      }
      if (!ok) return;
      var success = document.querySelector(".auth-success");
      var card = form.closest(".auth-card");
      if (success && card) {
        Array.prototype.forEach.call(card.children, function (ch) {
          if (ch !== success) ch.style.display = "none";
        });
        success.classList.add("show");
        var nameOut = success.querySelector("[data-user-name]");
        var first = form.querySelector("#first-name");
        if (nameOut && first && first.value.trim()) nameOut.textContent = first.value.trim().split(" ")[0];
      }
    });
    form.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", function () { setErr(inp, false); });
    });
  });

  /* ---------- Book-a-call form (autopilot) ---------- */
  var callForm = document.getElementById("book-call-form");
  if (callForm) {
    callForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      callForm.querySelectorAll("input[required], select[required]").forEach(function (inp) {
        var bad = !inp.value.trim() || (inp.type === "email" && !validEmail(inp.value.trim()));
        setErr(inp, bad);
        if (bad) ok = false;
      });
      if (!ok) return;
      callForm.style.display = "none";
      var done = document.getElementById("book-call-done");
      if (done) done.classList.add("show");
    });
    callForm.querySelectorAll("input, select").forEach(function (inp) {
      inp.addEventListener("input", function () { setErr(inp, false); });
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();