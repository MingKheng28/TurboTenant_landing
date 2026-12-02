import { writeFileSync } from "node:fs";
import { page, faqSection, ctaBand } from "./partials.mjs";
import { home, homeFaq } from "./pages/home.mjs";
import { pricing, pricingFaq } from "./pages/pricing.mjs";
import { software, softwareFaq } from "./pages/software.mjs";
import { autopilot, autopilotFaq } from "./pages/autopilot.mjs";
import {
  advertising, advertisingFaq,
  screening, screeningFaq,
  rentCollection, rentFaq,
  leases, leaseFaq,
} from "./pages/features.mjs";
import { loginBody, signupBody } from "./pages/auth.mjs";

const pages = [
  {
    file: "index.html",
    title: "TurboTenant | Rental Property Management",
    desc: "Find tenants, manage finances, and stay protected in one place. Self-manage with free landlord software or go fully managed for one flat fee.",
    active: "",
    body: home + faqSection(homeFaq, "Frequently asked questions", "Rental property management FAQs", { openFirst: true }) + ctaBand(),
  },
  {
    file: "pricing.html",
    title: "Pricing | TurboTenant",
    desc: "Start free forever. Premium and Pro plans add faster payouts, rent reporting, and a full accounting suite.",
    active: "pricing",
    body: pricing + faqSection(pricingFaq, "Pricing questions", "Everything about plans and billing", { grid: true, plain: true }) + ctaBand(),
  },
  {
    file: "property-management-software.html",
    title: "Landlord Software | TurboTenant",
    desc: "Advertising, applications, screening, leases, rent collection, maintenance, and accounting — one free platform for landlords.",
    active: "features",
    body: software + faqSection(softwareFaq, "Software questions", "About the landlord toolkit") + ctaBand(),
  },
  {
    file: "autopilot.html",
    title: "Fully Managed Property Management | TurboTenant",
    desc: "A full-service team runs your rental for one flat monthly fee — placement, rent, repairs, and renter communications.",
    active: "features",
    body: autopilot + faqSection(autopilotFaq, "Fully Managed questions", "About full-service management") + ctaBand(),
  },
  {
    file: "advertise-rental-property.html",
    title: "Rental Advertising | TurboTenant",
    desc: "Publish one listing to 25+ rental sites for free and manage every lead in one inbox.",
    active: "features",
    body: advertising + faqSection(advertisingFaq, "Advertising questions", "About listing your rental") + ctaBand(),
  },
  {
    file: "tenant-screening.html",
    title: "Tenant Screening | TurboTenant",
    desc: "Credit, criminal, and eviction reports paid by applicants — thorough screening that costs landlords nothing.",
    active: "features",
    body: screening + faqSection(screeningFaq, "Screening questions", "About tenant reports") + ctaBand(),
  },
  {
    file: "collect-rent-payments-online.html",
    title: "Online Rent Collection | TurboTenant",
    desc: "Autopay, automatic reminders, and self-applying late fees. Free ACH rent collection with books that keep themselves.",
    active: "features",
    body: rentCollection + faqSection(rentFaq, "Rent collection questions", "About getting paid") + ctaBand(),
  },
  {
    file: "rental-lease-agreement.html",
    title: "State-Specific Lease Agreements | TurboTenant",
    desc: "Lawyer-reviewed, state-specific leases with addendums and unlimited e-signatures — built, signed, and stored in one place.",
    active: "features",
    body: leases + faqSection(leaseFaq, "Lease questions", "About lease agreements") + ctaBand(),
  },
  {
    file: "login.html",
    title: "Log In | TurboTenant",
    desc: "Log in to manage your rentals, tenants, and payments.",
    active: "login",
    body: loginBody,
  },
  {
    file: "signup.html",
    title: "Sign Up Free | TurboTenant",
    desc: "Create a free landlord account — listings, screening, leases, and rent collection in minutes.",
    active: "signup",
    body: signupBody,
  },
];

for (const p of pages) {
  writeFileSync(p.file, page(p), "utf8");
  console.log("built", p.file);
}
console.log("Done:", pages.length, "pages");