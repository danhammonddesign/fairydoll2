# ✨ Dress-Up Dolls ✨

A cute, mobile-first dress-up game for kids. Pick a doll, then mix and match
hats, dresses, shirts, pants, shoes, accessories and makeup — and recolour any
piece with a tap.

## Costumes

The wardrobe is built around **38 costumes**, and every category has a matching
piece for each one — so a witch hat, witch dress and witch boots are all there
to be found together.

🧙‍♀️ Witch · 🧚 Fairy · 🐱 Cat · 🐶 Puppy · 🖤 Gothic · 🧜‍♀️ Mermaid ·
🦄 Unicorn · 🩰 Ballerina · 🦸‍♀️ Superhero · 🐰 Bunny · 🐍 Pharaoh · ☥ Anubis ·
🚀 Astronaut · 🛹 Skater Girl · 🏂 Snowboarder · 🦇 Gothic Girl ·
🧟‍♀️ Zombie · 💀 Skeleton · 🧛‍♀️ Vampire · 🎩 Dracula · 🐺 Werewolf · 🌺 Sugar Skull · 🤡 Goth Clown · 🐉 Chinese Dragon ·
🌿 Ivy Monster · ⚡ Franken Bride · 🌸 Kimono · 🥁 Nutcracker · 🦎 Lizard · 🐆 Snow Leopard · 🎄 Christmas Tree · 🤶 Mrs. Claus

The princesses are a family of six that share one silhouette and differ by
palette and emblem:
👑 Pink · ❄️ Ice · 🔥 Fire · 🌈 Rainbow · 🌙 Midnight · 🌊 Ocean

Each option button shows just the piece itself, with its costume's badge in the corner,
so matching pieces are easy to spot without reading. Mixing costumes is entirely allowed.

| Tab | Options |
| --- | --- |
| 👧 Doll | 20 characters — a zombie, a skeleton, a vampire and Dracula among them — and dots above them for 33 skin colours, from bubblegum to midnight to cocoa, + her own |
| 💇‍♀️ Hair | 22 hairstyles for any doll, and dots above them for 14 hair colours + her own |
| 👀 Eyes | 16 kinds, each with its own pupils and lashes — sparkle, cat, snake, hearts, X's, angel… — and dots above them for 19 colours + her own |
| 👸 Costumes | All 36, each putting on the whole matching set in one tap |
| 🏰 Places | 25 moving backgrounds, each with its own music — castle, outer space, rolling waves, snowfall, Japan, Hong Kong, the pyramids, a toy box, Christmas Land, a cemetery, an erupting volcano… |
| 👑 Hats | 38 + "no hat" — one per costume |
| 👗 Dresses | 38 + "no dress" |
| 👚 Shirts | 40 + "no shirt" |
| 👖 Pants | 43 + "no pants" — skirts, tutus, leggings, shorts, flares and baggies |
| 👟 Shoes | 38 + bare feet |
| 🧚 Extras | 52 + "nothing" — a dozen pairs of wings, tails, capes, wands, bags |
| 💄 Makeup | 39 + natural — whiskers, masks, gems, themed lids and lips |

Picking a dress puts away the shirt and pants, and picking a shirt or pants puts
away the dress — the way a real dress-up box works. The round **menu** button in the
top-left corner slides out a strip with everything else. The **dice** dresses the same doll
in a random costume, and the **disk** saves her look, place and all, in the closet,
which sets her jumping with her hands in the air and confetti flying.
One switch turns on the **music** that goes with each place and another the soft chimes; both start off.
The **eraser** takes everything off, leaving the doll, her colours, her hair and the place as they are.
The **closet** keeps up to 300 looks to put back on or throw away.
If the doll on screen isn't saved yet, putting on another look first asks whether to save her.

Every piece remembers the colour it was painted, each doll remembers her own
hairstyle, eyes and skin, hair and eye colour, and the outfit and closet are kept in the browser's
`localStorage` for next time, on that device only. On the claude.ai play page the closet is also kept
in the page's own private storage, so it survives updates and shows up on the player's other devices. The first dot in the paint row (↺) puts an item's
original colour back. The arrow in
the menu takes back up to the last 50 changes.

The doll blinks and sways, and stars fly out of whatever just changed. The places
move too: clouds drift, snow falls, fish swim, city lights go on and off. All of it
is CSS in `src/index.css`, and it stays still for anyone whose device asks for
reduced motion.

## How the art works

Every item is hand-drawn SVG on one 600-wide stage, with the doll's soles at y = 641.
Drawings are plain strings built from a few helpers in `src/art/ink.ts`: `P` is a
shape with an ink outline, `F` a flat patch of colour and `L` a line. The head, body
and feet are each drawn at a comfortable size, then scaled to meet at the chin and the
hem (`HEAD`, `BODY`, `BACK` and `FEET` in `src/art/body.ts`), which gives her a big
head, a little body and big shoes. That step also evens out the ink, so every outline
is the same thickness.

The look: dark ink outlines, flat colour with a single shade, and big eyes that fade
from dark to bright. Dresses, skirts and pants are baggy and flare out over the shoes;
only leggings and tights hug the legs. Long hair makes room for hats, so buns and puffs
slide down under a brim or a hood. `src/art/grain.ts` lays a fine paper grain over the
finished picture. Nothing is generated or fetched while playing, so outfits change
instantly.

The buttons draw one piece at a time with nobody wearing it (`src/components/ItemSvg.tsx`);
`frame` on an item or category says which part of the drawing to show. The pictures on
the tabs and round buttons are in `src/art/icons.ts`.

Layers stack back-to-front in `src/components/DollSvg.tsx`:
back hair → wings and tails → legs and shoes → clothes → face → fringe → hat →
whatever is in her hand.

- `src/art/` — palette, drawing helpers, small motifs, body and hair, and
  `garments.ts`: the shared sleeves, skirts, bodices and shoes every costume
  is assembled from
- `src/data/themes.ts` — the 38 costumes and their palettes
- `src/data/` — one file per wardrobe category
- `src/data/looks.ts` — the hair and eye colours
- `src/data/index.ts` — what tapping an option does, and saving between visits
- `src/data/closet.ts`, `src/useCloset.ts` — the saved looks, and where they are kept
- `src/data/scenes.ts` — the places behind the doll, with notes on where she'd hide things
- `src/art/scenery.ts` — what the places are made of, and the helpers that make things move
- `src/App.tsx` — the kid-facing UI
- `src/sounds.ts` — the chimes and the sound switch, made with Web Audio rather than sound files
- `src/data/tunes.ts` — a tune for every place, written out as text
- `src/instruments.ts`, `src/music.ts` — the instruments, and what plays the tunes on them
- `src/recordings` — every place's tune played on real instruments.
  `tools/music/render.py` makes them from the scores in `tools/music/scores.py`
- `src/data/tricks.ts` — what each extra does when she is tapped: her move, the extra's, the sound, and what
  flies out. The moves are in `src/tricks.css`, the pictures in `src/art/tricks.ts` and the sounds in `src/sounds.ts`
- `src/components/WholeScreen.tsx` — tricks that fill the whole screen: ivy (`src/art/overgrowth.ts`), lightning
  (`src/art/storm.ts`) and nightfall (`src/art/night.ts`)
- `src/Showcase.tsx` — dev-only contact sheets of every item, and every hat on every hairstyle, at `/?showcase`

## Playing without internet

After one visit online, `src/service-worker.js` keeps a copy of the whole game on
the device, so it opens with no connection. With a connection it always opens the
newest version. Recorded music is kept the first time it's heard; without it the game
plays a simpler version of the tune itself. The build fills in the list of files (`offline` in
`vite.config.ts`). It can also be added to a phone's or tablet's home screen,
where it opens full screen with its own icon.

## Whose instruments

The recorded tunes are played on two free collections by Versilian Studios, the
[Versilian Community Sample Library](https://github.com/sgossner/VCSL) and
[VS Chamber Orchestra: Community Edition](https://github.com/sgossner/VSCO-2-CE), both
[CC0](https://creativecommons.org/publicdomain/zero/1.0/). The tunes are long out of copyright
or were written for the game.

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
