# ✨ Dress-Up Dolls ✨

A cute, mobile-first dress-up game for kids. Pick a doll, then mix and match
hats, dresses, shirts, pants, shoes, accessories and makeup — and recolour any
piece with a tap.

## Costumes

The wardrobe is built around **16 costumes**, and every category has a matching
piece for each one — so a witch hat, witch dress and witch boots are all there
to be found together.

🧙‍♀️ Witch · 🧚 Fairy · 🐱 Cat · 🐶 Puppy · 🖤 Gothic · 🧜‍♀️ Mermaid ·
🦄 Unicorn · 🩰 Ballerina · 🦸‍♀️ Superhero · 🐰 Bunny

The princesses are a family of six that share one silhouette and differ by
palette and emblem:
👑 Pink · ❄️ Ice · 🔥 Fire · 🌈 Rainbow · 🌙 Midnight · 🌊 Ocean

Each option button carries its costume's badge, so matching pieces are easy to
spot without reading. Mixing costumes is entirely allowed.

| Tab | Options |
| --- | --- |
| 👧 Doll | 12 characters, each with their own skin tone, hair style, hair colour and eyes |
| 💇‍♀️ Hair | 14 hair colours + her own |
| 👀 Eyes | 14 eye colours + her own |
| 👸 Costumes | All 16, each putting on the whole matching set in one tap |
| 💖 Closet | Up to 30 of her own saved looks |
| 🏰 Places | 12 backgrounds — castle, beach, forest, under the sea… |
| 👑 Hats | 16 + "no hat" — one per costume |
| 👗 Dresses | 16 + "no dress" |
| 👚 Shirts | 17 + "no shirt" |
| 👖 Pants | 18 + "no pants" — skirts, tutus, leggings and shorts |
| 👟 Shoes | 16 + bare feet |
| 🧚 Extras | 17 + "nothing" — wings, tails, capes, wands, collars |
| 💄 Makeup | 16 + natural — whiskers, masks, gems, themed lids and lips |

Picking a dress puts away the shirt and pants, and picking a shirt or pants puts
away the dress — the way a real dress-up box works. **🎲** dresses the same doll
in a random costume, and **💾** saves her, in the place she's standing, as a PNG.
**🔇** turns on soft chimes; sound starts off.

Every piece remembers the colour it was painted, each doll remembers her own
hair and eye colour, and the outfit and closet are kept in the browser's
`localStorage` for next time, on that device only. The first dot in the paint row (↺) puts an item's
original colour back. The arrow in the
top-left corner takes back up to the last 50 changes.

The doll blinks and sways, and stars fly out of whatever just changed. All of it
is CSS in `src/index.css`, and it stays still for anyone whose device asks for
reduced motion.

## How the art works

Every item is hand-drawn SVG on a shared 300-wide stage. `src/art/body.tsx`
holds the head, arm, leg and torso coordinates that all clothing is drawn
against, and one outline colour and stroke weight are used everywhere — so the
whole wardrobe looks like it came from the same sketchbook. Nothing is generated
or fetched while playing, so outfits change instantly.

Layers stack back-to-front in `src/components/DollSvg.tsx`:
wings → back hair → body → face → makeup → shoes → underclothes → clothes → front
hair → hat → front accessories.

- `src/art/` — palette, shape and motif helpers, body and hair art, and
  `garments.tsx`: the shared sleeves, skirts, bodices and boots every costume
  is assembled from
- `src/data/themes.ts` — the 16 costumes and their palettes
- `src/data/` — one file per wardrobe category
- `src/data/looks.ts` — the hair and eye colours
- `src/data/index.ts` — what tapping an option does, and saving between visits
- `src/data/scenes.tsx` — the places behind the doll
- `src/App.tsx` — the kid-facing UI
- `src/sounds.ts` — the chimes, made with Web Audio rather than sound files
- `src/savePicture.ts` — turns the doll into a PNG
- `src/Showcase.tsx` — dev-only contact sheet of every item, at `/?showcase`

## Playing without internet

After one visit online, `src/service-worker.js` keeps a copy of the whole game on
the device, so it opens with no connection. With a connection it always opens the
newest version. The build fills in the list of files (`offline` in
`vite.config.ts`). It can also be added to a phone's or tablet's home screen,
where it opens full screen with its own icon.

## Putting it online

Every push to `main` runs `.github/workflows/deploy.yml`, which publishes the game
to GitHub Pages. That needs **Settings → Pages → Source** set to **GitHub
Actions** once. To check that build locally, run
`GITHUB_PAGES=true npm run build`, then `GITHUB_PAGES=true npm run preview`.

## Run locally

**Prerequisites:** Node.js

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # type-check
```

No API keys needed.
