// Site content for Lattice by El Mehdi: name, contact details, story, order form, badge and credit.
// Applied by scripts/build.mjs to every page, JS module and JSON file, so the pre-rendered HTML and the
// client code always agree (no hydration mismatch). Each rule must change something, or the build stops.
import { ME, BADGE, BADGE_CSS, CREDIT, creditCss, HIDE_FRAMER, rule, swap } from "./brand.mjs";

export const SOURCE = { site: "https://resourceful-journey-137164.framer.app", hosts: ["framerusercontent.com", "fonts.gstatic.com", "fonts.googleapis.com"] };
export const LIVE_URL = "https://lattice.elmehdii.workers.dev";
export const BRAND = "Lattice by El Mehdi";
const PLACE = `${ME.city}, ${ME.country}`;

// The order form sends to his inbox through FormSubmit (formsubmit.co, same as his portfolio).
// The first real order sends him an activation email: click "Activate Form" once.
const OLD_FORM = "https://api.framer.com/forms/v1/forms/eb88e43c-2775-429f-b194-d459c818939d/submit";
const FORM = `https://formsubmit.co/ajax/${ME.email}`;
// Framer's submit function adds a proof of work + headers for its own form API: FormSubmit gets plain JSON instead
// (only the fields the customer filled in: Framer's own anti-bot fields __framer_* and empty rows are left out of the email)
const SUBMIT_FROM = "async function cf(e,t,n,r){let i=await qd();";
const SUBMIT_TO = "async function cf(e,t,n,r){if(e.includes(`formsubmit.co`)){let o=await fetch(e,{method:`POST`,headers:{\"Content-Type\":`application/json`,Accept:`application/json`},body:JSON.stringify((d=>({...d,_replyto:d.Email,_subject:`New order: " + BRAND + "`,_template:`table`,_captcha:`false`}))(Object.fromEntries([...t].filter(([k,v])=>v!==``&&!String(k).startsWith(`__framer`)))))});if(o.ok)return o;throw Error(`Failed to submit form`)}let i=await qd();";

export const RULES = [
  // titles: "Menu | Lattice" → "Menu | Lattice by El Mehdi", home "Lattice | Pie shop…" → "Lattice by El Mehdi | Pie shop…"
  rule("titles", (t) => t.replace(/ \| Lattice(?=[`"<])/g, ` | ${BRAND}`).replace(/Lattice \| Pie shop and bakery/g, `${BRAND} | Pie shop and bakery`)),
  // contact details
  swap("hello@lattice.shop", ME.email),
  // the big home heading stays on one line like the original: just the city there
  rule("home visit heading", (t, k) => k === "html"
    ? t.replace('data-styles-preset="Vi7VQOAmE" dir="auto">14 Orchard Lane</h2>', `data-styles-preset="Vi7VQOAmE" dir="auto">${ME.city}</h2>`)
    : t.replace('"data-styles-preset":`Vi7VQOAmE`,dir:`auto`,children:`14 Orchard Lane`', '"data-styles-preset":`Vi7VQOAmE`,dir:`auto`,children:`' + ME.city + "`")),
  swap("14 Orchard Lane", PLACE),
  swap("(555) 010-2030", "06 12 34 56 78", "phone placeholder"),
  // the story: he started Lattice
  swap("Lattice opened in 2016 with one oven", `${ME.fullName} started Lattice in ${ME.city} with one oven`, "our story"),
  // template notes → his name
  swap("Sample content for the Lattice template. Replace every name, price and address before you publish.", `© 2026 ${BRAND} · ${ME.fullName}, ${PLACE}.`, "footer note"),
  swap("Sample text. Last updated January 1, 2026. Replace with your own policy before publishing.", `Last updated January 1, 2026. ${BRAND}, ${PLACE}.`, "privacy note"),
  swap("Sample text. Last updated January 1, 2026. Replace with your own terms before publishing.", `Last updated January 1, 2026. ${BRAND}, ${PLACE}.`, "terms note"),
  // order form → his inbox
  swap(OLD_FORM, FORM, "order form action"),
  rule("order form submit (FormSubmit JSON)", (t, k) => k === "js" ? t.replace(SUBMIT_FROM, SUBMIT_TO) : t),
  // header logo "Lattice" + a small "by El Mehdi" (CSS only: Framer's markup stays untouched), badge, credit
  rule("logo + badge + credit", (t, k) => k === "html" ? t.replace("</head>", `${HIDE_FRAMER}${BADGE_CSS}${creditCss({ bg: "#2a1712", fg: "rgba(255,247,238,.55)", link: "#fff7ee", line: "rgba(255,247,238,.1)" })}<style data-ebm-logo>a.framer-styles-preset-df9s44[href="./"]>span::after{content:" by El Mehdi";font-size:.52em;font-weight:500;letter-spacing:0;opacity:.8;white-space:nowrap}</style></head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${CREDIT}${BADGE}</body>`) : t),
];

export function personalize(text, kind) {
  for (const r of RULES) text = r.run(text, kind);
  return text;
}

// Must not be left anywhere in the built pages/modules
export const LEFTOVERS = ["hello@lattice.shop", "Orchard Lane", "Sample content", "Sample text", "resourceful-journey-137164", "(555) 010", "api.framer.com/forms", "opened in 2016", "| Lattice<", "| Lattice`", "| Lattice\""];
