# Johar Jharkhand

A concept for a Jharkhand tourism site, in English and Hindi. It is not an official site of the
Government of Jharkhand or JTDC.

It opens on fog over Parasnath hill, with the state's name standing behind the ridge. From there you can
pick what you want to see and when, follow three routes stitched across a 3D map of the real terrain,
watch a Sohrai wall being painted as you scroll, and check the months and the distances from Ranchi.

## Run it

There is no build step. The page loads its map and modules over HTTP, so use a small local server
rather than opening the file directly.

```bash
git clone https://github.com/tamojeetK/JoharJharkhand.git
```

```bash
cd JoharJharkhand && python3 -m http.server 8000
```

Then open http://localhost:8000. Add `?lang=hi` for Hindi.

To publish with GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`, Save.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | The page, with the English text |
| `js/data.js` | Places, routes, map pins, festivals and distances, in both languages. **Edit content here.** |
| `js/hi.js` | Hindi for the buttons, headings and labels |
| `js/main.js` | Language, trip finder, filters, routes, menu and scroll motion |
| `js/land.js`, `js/geo.js` | The 3D map (Three.js) |
| `js/still.js` | The same routes on a still map, for browsers without WebGL |
| `js/wall.js` | The wall that paints itself (2D canvas) |
| `css/site.css` | All styles |
| `data/` | Ground heights, state outline, brush paths |
| `img/`, `fonts/`, `vendor/` | Pictures, typefaces, and local copies of the libraries |
| `SOURCES.md` | The source of every fact and photo, and what still needs checking |

## Add the two missing photos

Two frames in the craft section are marked "Photo needed", because no suitable freely licensed photo was
found: a Seraikela Chhau mask and Dokra metalwork. Find them in `index.html` by `data-image-slot`.
Replace the whole `<div class="ph" …>` with an image, and fill in the credit line under it:

```html
<img src="img/seraikela-mask.webp" width="1200" height="1500" alt="Describe the mask" loading="lazy">
```

To swap a place photo, save it in `img/` as `name.webp` with a 720 px wide copy called `name-720.webp`,
then change `img`, `w`, `h`, `alt` and the credit for that place in `js/data.js`.

## Check before a real launch

- **Hindi text:** needs a Hindi editor.
- **ᱡᱚᱦᱟᱨ:** the Ol Chiki spelling needs a Santali reader.
- **The painting steps:** come from the project's mood board. Ask a Sohrai painter.
- **Six map pins:** Netarhat, Betla, Lodh, Hazaribagh, Dalma and Maluti are approximate.
- **Route lines:** join the stops directly. They are not roads.

`SOURCES.md` has the details, and the facts that were left out because sources disagree.

## Motion, access and older devices

- With "reduce motion" on, nothing is pinned or animated. The wall shows as the finished photo and the
  map as a full view with its routes drawn.
- Without WebGL, the map becomes a still picture with the same pins and routes.
- The map and the wall load only when the reader gets near them.
- Everything works from the keyboard, with a visible focus ring.

## Netlify badge

Netlify adds a "Powered by Netlify" badge to the bottom-right corner of the live site. The layout keeps text
out of that corner. If the badge goes away, set `--bw` and `--bh` at the top of `css/site.css` to `0px`.

## Libraries

GSAP 3.15.1 with ScrollTrigger (GSAP standard licence, free to use), Lenis 1.3.32 (MIT) and Three.js 0.188.0 (MIT).
`vendor/three.min.js` holds only the parts this page uses. To rebuild it after using a new Three.js class
in `js/land.js`, list every class you need in an `entry.js`:

```js
export { WebGLRenderer, Scene, Fog, PerspectiveCamera, BufferGeometry, BufferAttribute, Mesh, MeshBasicMaterial, ShaderMaterial, TextureLoader, CanvasTexture, SRGBColorSpace, RepeatWrapping, DoubleSide, Vector3, Color, SphereGeometry } from 'three';
```

```bash
npm install three@0.188.0 esbuild && npx esbuild entry.js --bundle --minify --format=esm --outfile=vendor/three.min.js
```

## Licences and cultural rights

The code is yours to do as you like with. The photos are not: each has its own Creative Commons licence and
needs its credit, which is printed beside it on the page and listed in `SOURCES.md`.

The traditions are not either. Sohrai-Khovar is GI-protected, registered to Sohrai Kala Mahila Vikas
Sahyog Samiti Limited, Hazaribagh. Commercial use of those motifs goes through the rights holder.
