# Johar Jharkhand

A concept for a Jharkhand tourism site, in English and Hindi. It is not an official site of the
Government of Jharkhand or JTDC.

It opens with a short film of seven places: the Patratu road, the hills of Saranda, a river bend at Betla, Dimna lake,
Parasnath, Hundru Falls and Dassam Falls. The name of the state sits across it in gold. Then scrolling lifts you over the
first ridge of Saranda until hill after hill is in view. Below that every picture of a place is a real photograph,
except McCluskieganj, which sends a postcard until there is a photo of it: two cities with their top spots, nineteen places with a trip finder, a short list of twelve more,
and the boats on Maithon Lake. Tap a place and its photo grows to fill the screen,
with the best months, the distance, the small spots nearby and what to pair it with beside it. There are three travel passes that unfold into strips of
postcards, a Sohrai wall that is painted as you scroll, six crafts, a calendar and the distances from Ranchi. The large photos stand in
painted Sohrai borders, and bands from the Kukhna shawl run between parts of the page. It ends on the hem of the Kukhna cloth, with tassels that swing as you scroll.

## Run it

There is no build step. The page loads its modules over HTTP, so use a small local server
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
| `festivals.html`, `js/festivals.js`, `css/festivals.css`, `js/hi-festivals.js` | The festivals page: its English text, its scenes that move as you scroll, its styles and its Hindi |
| `food.html`, `js/food.js`, `css/food.css`, `js/hi-food.js` | The food page: a leaf plate that fills as you scroll. It also uses `css/festivals.css` |
| `tools/food-art.py`, `img/food/` | Draws the food, seen from above. `thali.svg` is the full plate for `index.html`; it reads the places of the dishes from `food.html` |
| `history.html`, `js/history.js`, `css/history.css`, `js/hi-history.js` | The history page: a dig through twelve layers of soil along the root of one sal tree. It also uses `css/festivals.css` |
| `tools/history-art.py`, `img/hist/` | Draws the soil, the root and the finds. The colours of the soil are in the tool and again at the top of `css/history.css` |
| `js/words.js` | Puts the English or the Hindi on a page. A short script in the head of each page calls it early for Hindi readers, so they never see the English first |
| `js/shell.js` | What the pages beside the first one share: the menu, the two languages, the smooth scroll, the changing ground, the bands and tassels |
| `tools/festival-art.py`, `img/fest/` | Draws the festival pictures. Change the script, then run `python3 tools/festival-art.py` |
| `js/data.js` | Photos and their credits, places, trails, festivals, distances and the order of the film, in both languages. **Edit content here.** |
| `js/hi.js` | Hindi for the buttons, headings and labels |
| `js/film.js`, `film/` | The film player, its seven clips and their still pictures |
| `js/main.js` | Language, trip finder, filters, travel passes, saved trails and scroll motion |
| `js/climb.js`, `film/climb/` | The climb over Saranda: 41 pictures drawn on a canvas as you scroll, and the cut-outs of the first ridge |
| `js/tale.js` | A place opened to fill the screen: the growing photo, the slow-life tip, the months, the distances and the way back |
| `js/brush.js` | Paints the Sohrai frame round a picture: the black line first, the colour behind it |
| `js/beads.js` | Cuts the wavy edges of the menu |
| `js/title-hi.js` | The Hindi title as a drawing. The English one is in `index.html`, in `.lock`. Both keep their layout at every size: `--w` in `css/site.css` sets the width |
| `img/by*.svg` | The credit in the footer, in beads |
| `js/post.js`, `img/stamp-ganj.svg` | Draws the stamps and postmarks, and the postcard from McCluskieganj |
| `js/wall.js` | The wall that paints itself (2D canvas) |
| `js/cave.js` | The Isko rock shelter: every figure is outlined, then filled in, and painted again when you point at it |
| `js/home.js`, `img/baharagora*.webp` | Baharagora from above: the three state borders are sewn in while the view pulls back from the town |
| `img/pin.webp`, `img/note*.webp` | The pin on Baharagora and the torn page of the note. The narrow page is for phones; each line of writing sits on a line of the paper |
| `css/site.css` | All styles |
| `css/frames.css` | The three painted Sohrai borders, written into the stylesheet so a frame never waits for a picture. Edit the drawings in `img/sohrai-*.svg`, then put them back here |
| `data/` | Brush paths for the painted wall |
| `img/`, `fonts/`, `vendor/` | Pictures, typefaces, and local copies of the libraries |
| `SOURCES.md` | The source of every fact and photo, and what still needs checking |

## The film

The film and the climb over Saranda are **made in Blender, not real footage**. The page does not print this, so keep it in mind
when you describe them to other people, and do not call them photos or footage. They were made from open data:
measured ground heights, the mapped Patratu road, rivers and lakes, and satellite images that show where forest stands.
Each tree, the light and the mist are invented. The elevation data is too coarse for a cliff, so the rock and water of
the two falls are modelled by hand. `SOURCES.md` lists the data and the satellite scenes.

No openly licensed footage of these places was found. **To put in real footage**, replace the files for that place in `film/`:

| File | Size | Used on |
| --- | --- | --- |
| `<id>.webm`, `<id>.mp4` | 1440 × 810 | wide screens |
| `<id>-tall.webm`, `<id>-tall.mp4` | 648 × 810 | phones and upright tablets |
| `<id>.webp`, `<id>-tall.webp` | same sizes | the still shown before the clip loads, and with reduced motion |

The climb uses `film/climb/w00.webp` to `w40.webp` (wide) and `t00.webp` to `t40.webp` (upright). The files with an `m`
(`wm00.webp`) are masks of the first ridge, so the heading can stand behind it.

The order, the names and the numbered
labels are in `FILM` and `SCENES` at the top of `js/data.js`. Clips have no sound.

## Travel passes

Each trail is a list of stops in `TRAILS` in `js/data.js`. A stop with a picture shows the picture side of its postcard.
A stop without one (Ranchi, Jonha, Lodh, Jamshedpur, Dimna Lake, Amadubi) shows the written side. When you have a photo,
add it to `PHOTOS` and put its key in the stop. "Save trail" keeps the choice in
the reader's own browser and nowhere else. "Add to my trail" inside a place does the same for single places.

## Places

Each place is one entry in `PLACES` in `js/data.js`. What shows when it is opened comes from four optional parts, and anything
you leave out is simply not shown:

| Part | What it holds |
| --- | --- |
| `when` | first good month, last good month, the sentence in English, the sentence in Hindi |
| `far` | the distances: town, km, town in Hindi |
| `pair` | ids of places to go on to |
| `more` | keys of extra photos |
| `by` | small spots near it, under "While you are there": name, line, Hindi name, Hindi line |

The short list under the gallery is `MORE` in the same file, for places that have no photo here. Once one has a photo, move it up into `PLACES`.
The top spots inside Ranchi and Jamshedpur are `TOWN`, right above it.

Add a month or a distance only with a source, and write the source in `SOURCES.md`. Every place has its own link, such as
`#place-hundru`, which opens it directly.

## Photos and frames

Every place photo is one line in `PHOTOS` in `js/data.js`: its size, alt text, caption, photographer, licence and link.
Save the picture in `img/` as `name.webp` with a 720 px wide copy called `name-720.webp`, add the line, then use its key in
`PLACES`, `TRAILS`, `DAK`, or as `data-pic="name"` in `index.html`. The credit is printed under the picture by itself.

McCluskieganj has no photo with an open licence yet, so its line in `PHOTOS` holds a `card` instead: the words of a postcard and its stamp.
When you have a photo, give the line `alt`, `cap`, `by`, `lic` and `src` like the others, and delete `card`.

All the photos share one colour treatment, so they look like one set: the same light, the same family of greens and blues, and a pale
morning sky where the original was bare white. Nothing was painted in or taken out. A new photo will look better if you bring it close
to its neighbours before adding it.

The frames are painted Sohrai borders. Put the class `kf` on the box around a picture to give it one, and `--f` sets its width.
`kf` alone is half-moons and sprigs, `kf vine` is a vine with birds and flowers, and `kf flank` is the striped side of a deer.
Each design is two files, `img/sohrai-NAME-colour.svg` and `img/sohrai-NAME-line.svg`; `img/sohrai-band.svg` is the vine as a
straight band. Pictures without a frame have softly rounded corners, set once by `--r` in `css/site.css`.

`js/sew.js` and `img/frame.svg` belong to the earlier woven frame. Nothing uses them any more, so they can be deleted.

Two pictures in the craft section, the Seraikela mask and the Dokra pot, are made pictures of the steps, not photos.
`SOURCES.md` names two openly licensed photos that could replace them. Replace the `<img>`, its `alt` text and the credit line under it:

```html
<img src="img/seraikela-mask.webp" width="1200" height="1500" alt="Describe the mask" loading="lazy">
```

## Check before a real launch

- **Hindi text:** needs a Hindi editor.
- **ᱡᱚᱦᱟᱨ:** the Ol Chiki spelling needs a Santali reader.
- **The painting steps:** come from the project's mood board. Ask a Sohrai painter.
- **The day counts of the three trails** (3, 4 and 3 days) come from the first design of this site, not from a published source.

`SOURCES.md` has the details, and the facts that were left out because sources disagree.

## Motion, access and older devices

- The film has a pause button, stops when it is off screen, and does not start by itself with "reduce motion" or a
  data saver on. Those readers get a still for each place and can press play.
- With "reduce motion" on, nothing is pinned or animated. The wall shows as the finished photo and the first travel pass
  is already open.
- The painted wall loads only when the reader gets near it.
- Everything works from the keyboard, with a visible focus ring.

## Netlify badge

Netlify adds a "Powered by Netlify" badge to the bottom-right corner of the live site. The layout keeps text
out of that corner. If the badge goes away, set `--bw` and `--bh` at the top of `css/site.css` to `0px`.

## Libraries

GSAP 3.15.1 with ScrollTrigger (GSAP standard licence, free to use) and Lenis 1.3.32 (MIT).

## Licences and cultural rights

The code is yours to do as you like with. The photos are not. The ones from Wikimedia Commons have
Creative Commons licences and need their credit. The ones from Pexels are free to use under the
[Pexels licence](https://www.pexels.com/license/). Every credit is printed under its picture and listed in `SOURCES.md`.

The traditions are not either. Sohrai-Khovar is GI-protected, registered to Sohrai Kala Mahila Vikas
Sahyog Samiti Limited, Hazaribagh. Commercial use of those motifs goes through the rights holder.
