<div align="center">

# Lattice by El Mehdi<sup>●</sup>

### A pie shop and bakery: pies, cakes, donuts and gelato, with a pickup order form that reaches my inbox

A pie slider, a cake you take apart by scrolling, a cone you build scoop by scoop, a full menu and an order
form that sends a clean email. Six pages, fully responsive, served as static files on Cloudflare.

[![Live demo](https://img.shields.io/badge/Live_demo-lattice.elmehdii.workers.dev-111111?style=for-the-badge&logo=cloudflare&logoColor=white)](https://lattice.elmehdii.workers.dev)

![Cloudflare](https://img.shields.io/badge/Deployed_on-Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![Framer](https://img.shields.io/badge/Framer-site-0055FF?style=flat-square&logo=framer&logoColor=white)
![React](https://img.shields.io/badge/React-runtime-61DAFB?style=flat-square&logo=react&logoColor=black)
![FormSubmit](https://img.shields.io/badge/Orders-FormSubmit-5B1626?style=flat-square&logo=maildotru&logoColor=white)
![Node](https://img.shields.io/badge/Node-22+-339933?style=flat-square&logo=node.js&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-desktop_·_tablet_·_phone-7E1220?style=flat-square)

<br>

<a href="https://lattice.elmehdii.workers.dev"><img src="docs/hero.gif" alt="Lattice home page: the Lattice Strawberry Pie hero, then scrolling to the next pie, Toasted Coconut Silk" width="100%"></a>

</div>

<br>

## ✦ Highlights

- **Pie slider**: five pies in the hero (01 / 05), each with its price by the slice and whole, oven time and "Reserve a whole pie".
- **Scroll story**: how a pie is made (cut the butter, weave the lattice, bake at 205 °C), then "Four layers, no shortcuts": scroll to take the strawberry shortcake apart.
- **Build your cone**: tap a flavour to drop a scoop, up to three; the cone adds up the price and can start over.
- **Full menu**: 21 items in four sections (5 pies, 4 cakes, 6 donuts, 6 gelato flavours).
- **Order form that reaches my inbox**: whole pies, cakes, donut boxes and gelato pints, pickup date and time. It sends through [FormSubmit](https://formsubmit.co) as a clean table email (only the filled-in fields, reply-to set to the customer) and the button shows "✓ Order sent. Check your email." or "✕ Not sent. Please try again."
- **My details everywhere**: the logo reads **Lattice by El Mehdi**, the story starts with me opening the shop in Mohammedia, and the address, email, footer, privacy and terms are mine, with a footer credit and the Built by El Mehdi badge.
- **One build, safe output**: `site/` stays as is; the build applies the changes to the pages *and* the scripts (so React hydration still matches) and stops if an old detail is left anywhere.
- **Self-contained**: every script, font and image is served from the repo, nothing loads from Framer at runtime, and no analytics.

<br>

## ✦ Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/desktop-home.webp" alt="Home page: the Lattice Strawberry Pie hero"><p align="center"><b>Home</b>: the pie slider</p></td>
    <td width="50%"><img src="docs/desktop-menu.webp" alt="Menu page: everything in the case today"><p align="center"><b>Menu</b>: pies, cakes, donuts, gelato</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/desktop-about.webp" alt="Our story page: a pie shop that starts at 6 pm"><p align="center"><b>Our story</b>: a pie shop that starts at 6 pm</p></td>
    <td width="50%"><img src="docs/desktop-order.webp" alt="Order page: whole pies, ready when you are"><p align="center"><b>Order</b>: pickup form</p></td>
  </tr>
</table>

### On phone

<p align="center"><img src="docs/phone.webp" alt="Home, Menu and Order pages on a phone" width="100%"></p>

<br>

## ✦ Pages

| Route | Page |
|---|---|
| `/` | Home: pie slider, how we bake, the shortcake layers, donuts, build your cone, reviews, order ahead, visit |
| `/menu` | Everything in the case today: pies, cakes, donuts, gelato |
| `/about` | Our story: the thirteen-hour pie, three rules on the kitchen wall |
| `/order` | Order a whole pie for pickup: the form, how it works, where to pick up |
| `/privacy` · `/terms` | Legal |

<br>

## ✦ Stack

| | |
|---|---|
| **Site** | Framer (React pages, components, scroll animations) |
| **Order form** | FormSubmit (`formsubmit.co/ajax/…`), JSON post from the site's own form component |
| **Build** | `scripts/build.mjs`: Node script, no dependencies, turns `site/` into static files in `dist/` |
| **Hosting** | Cloudflare Workers, static assets (`wrangler.toml`) |

Based on the **Lattice** Framer template, customised with my own details, branding, story, order form and Cloudflare deploy.

<br>

## ✦ Getting started

```bash
git clone https://github.com/elmehdi-sekrare/Lattice.git
cd Lattice
npm start          # builds dist/ and serves it on http://localhost:5362
```

Node 22+. No packages to install.

| Command | What it does |
|---|---|
| `npm run build` | builds the static site into `dist/` |
| `npm start` | build + local preview on port 5362 |

### Order form
Orders go to the email in [`scripts/brand.mjs`](scripts/brand.mjs) (`ME.email`). The very first order sends an activation email from FormSubmit: click **Activate Form** once, and every order after that arrives as a table.

### Change the content
Name, email, phone and links live in [`scripts/brand.mjs`](scripts/brand.mjs) (`ME`); the story, address and other text changes in [`scripts/content.mjs`](scripts/content.mjs). Edit, then rebuild.

<br>

## ✦ Deploy

1. Cloudflare → **Workers & Pages → Create → Import a repository** → pick `Lattice`, project name **lattice**.
2. Build command: leave empty (or `node scripts/build.mjs`). Deploy command: `npx wrangler deploy`. [`wrangler.toml`](wrangler.toml) runs the build and uploads `dist/`.
3. **Deploy.** The site is live at `https://lattice.elmehdii.workers.dev`, and every push to `main` redeploys.

<br>

## ✦ Project structure

```
.
├── site/
│   ├── pages/          pre-rendered HTML for every route
│   ├── x/              scripts, styles, fonts and images used by the pages
│   └── index.json      index of the files in site/x/
├── scripts/
│   ├── build.mjs       static build → dist/ (local URLs, headers, 404, robots)
│   ├── content.mjs     brand, address, story, order form → FormSubmit
│   ├── brand.mjs       my details, the Built by El Mehdi badge and footer credit
│   └── serve.mjs       local preview server
├── docs/               README images
└── wrangler.toml       Cloudflare build + deploy settings
```

<br>

## ✦ Contact

**El Mehdi Sekrare**: web developer, Mohammedia, Morocco

[![LinkedIn](https://img.shields.io/badge/LinkedIn-El_Mehdi_Sekrare-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/el-mehdi-sekrare-77000629b)
[![Email](https://img.shields.io/badge/Email-elmehdisekrare%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:elmehdisekrare@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-elmehdi--sekrare-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/elmehdi-sekrare)
[![Portfolio](https://img.shields.io/badge/Portfolio-elmehdii.workers.dev-111111?style=flat-square&logo=cloudflare&logoColor=white)](https://portfolio.elmehdii.workers.dev/)
