# Johar Jharkhand

A concept redesign of Jharkhand's tourism site. Not an official site of the
Government of Jharkhand or JTDC.

**Live:** https://tamojeetk.github.io/JoharJharkhand/ (once Pages is switched on — see below)

---

## What this is

A single self-contained page. No build step, no dependencies to install — open
`index.html` and it runs.

| | |
|---|---|
| Scroll + motion | GSAP 3.12 with ScrollTrigger |
| Smooth scrolling | Lenis (wheel only; touch keeps native momentum) |
| 3D | Three.js r160, ES module via import map |
| Type | Instrument Serif (display), IBM Plex Mono (body/UI), IBM Plex Sans Devanagari, Noto Sans Ol Chiki |

## The idea

Sohrai and Khovar are mural traditions — painted onto the outside of houses in
Hazaribagh and replastered on a schedule. So the site is built around a wall
rather than a photo gallery.

**The Living Wall** is the one moment the page is built for. A mud-plaster wall
sits in 3D with real surface relief; as you scroll, the Sohrai dado paints
itself on stroke by stroke in red ochre and manganese black, while a
directional sun rakes across it from dawn to dusk. The dado re-lays itself for
the viewport's aspect — five motifs across three bands on a desktop, two across
four bands on a phone — so it never crops down to a single animal. There is a
2D canvas fallback if WebGL is unavailable.

## Three scripts

The greeting appears as **ᱡᱚᱦᱟᱨ · जोहार · Johar** — Ol Chiki, Devanagari, Latin.

Ol Chiki is the script of Santali, created by Raghunath Murmu, and is an
official script in Jharkhand. **The Ol Chiki spelling here has not been checked
by a Santali reader. Do that before this goes anywhere real.**

## Palette

Taken from the pigments Hazaribagh muralists name, not invented:

| Token | Hex | Pigment |
|---|---|---|
| `--ink` | `#0E1A14` | sal forest ground |
| `--kaolin` | `#F2E9D8` | *dudhi mitti*, white clay |
| `--geru` | `#B8402A` | red ochre |
| `--pila` | `#D9A441` | yellow earth |
| `--lichen` | `#7E8C6A` | drafting rules, muted states |

Small labels on the dark ground use `#E68263`, a lighter tint — the geru itself
is only 3.2:1 against the ink and fails WCAG AA at label sizes.

## Images

**Every photograph is a placeholder.** Each slot is a labelled frame carrying
its subject, crop and a blank credit field, and is marked with a
`data-image-slot` attribute. Find them all with:

```js
document.querySelectorAll('[data-image-slot]')
```

Nothing in this repo is stock photography. Commission or license real Jharkhand
images before launch.

## Facts

Only figures I could source are on the page:

- 32 scheduled tribes; 16 further official languages
- Hundru Falls drops 98 m, on the Subarnarekha
- Sohrai-Khovar received a Geographical Indication tag in 2020 — the first for Jharkhand
- Seraikela is the only Chhau school whose masks are cut to all nine *rasas*

Commonly repeated figures I could **not** verify, and so left off: forest-cover
percentage, waterfall count, and the elevation figures for Netarhat, Ranchi and
Jamshedpur. Verify before adding them.

## Accessibility

Audited at 1440px and 390px:

- Single `<h1>`, `<main>` landmark, skip link
- Zero contrast failures at either width
- All interactive targets ≥44px tall
- Decorative SVG is `aria-hidden`; the wordmark carries `role="img"`
- `prefers-reduced-motion` is honoured: Lenis does not initialise, the pinned
  sections un-pin and stack, and the mural renders complete at midday light

## Running it

```bash
git clone https://github.com/tamojeetK/JoharJharkhand.git
cd JoharJharkhand
python3 -m http.server 8000
```

Then open http://localhost:8000. A plain `file://` open works too, but the
Three.js module loads more reliably over HTTP.

## Enabling the live site

Settings → Pages → Source: **Deploy from a branch** → Branch: **main**, folder:
**/ (root)** → Save.

## Licence

Code is yours to do as you like with. The cultural traditions it draws on are
not: Sohrai-Khovar is GI-protected, registered to Sohrai Kala Mahila Vikas
Sahyog Samiti Limited, Hazaribagh. Commercial use of those motifs goes through
the rights holder.
