# Gotham Blackout: design

The implemented design of the game and its screens, taken from the source. Validation, with what was
and was not checked, is at the end.

## Overview

A third-person 3D game for one player in a browser. Gotham is dark: blue moonlight, wet roofs, and only
three warm things to steer by (red generator flares, torches, car headlights) and one cold one (the blue of a
power cell). Each generator restarted
turns a third of the city amber, block by block, so progress is read from the skyline before the HUD.

Two layers, two owners:

- **The world and the canvas overlay** are the game's: `src/game/**`. This is what this work built.
- **The title, pause, settings, controls and end screens, the HUD text and the touch buttons** are the
  platform kit's (`src/platform/kit/kit.ts`, `src/platform/shell.css`). They are read-only. The game gives
  them words and three colours through `gameDefinition` in `src/game/index.ts`.

One idea carries it: light is the score. New work should add light where the player has won something and
keep everything else dark.

## The run

| Part | What happens | What it teaches or adds |
| --- | --- | --- |
| Opening | One blue light on the low roof ahead, one guard on it | leap, glide, take a cell on the wing |
| First district | Two cells, then hold Power at a generator | grapple, torches, the noise a restart makes |
| Second district | Balloons drift, drones hunt | charge: skim, strike, shock |
| Last district | Three cells, and the airship's searchlight is on | carrying light under a light |
| The last fight | The airship jams the signal and drains the grid against the clock | everything at once |
| Ending | The airship burns and limps off; reach the lamp | |

Mechanics that act on each other: **cells** are needed for every generator, heal a little, and make torches and the
searchlight find him sooner. **Charge** is earned by risk (skimming balloons, silent takedowns, drones struck in the
air, fast dives) and spent on a **shock** (stuns goons, drops drones, bursts balloons, puts the searchlight out,
cracks jammers) or on starting a generator twice as fast. **Drones** call goons and lunge; a strike in the air
throws him back up, and a lunge into a wall wrecks them. **Jammers** take one from a throw, two from a shock and
three from a strike, which means leaving the roof. All numbers are in `rules.ts`.

Difficulty changes damage, enemy pace, guards, stray goons, drones, drifting balloons, when the searchlight starts,
jammer strength and grid time (`LEVELS` in `rules.ts`).

## Install, preview, rebuild

```bash
npm install
npm run dev      # preview while editing
npm run build    # source check, then the production export in dist/
```

`dist/` uses relative asset URLs and can be served from any folder of a static host. The publisher rebuilds
from `src/game` and ignores the committed `dist/`.

`index.html` is protected and holds only a bare title, so the committed `dist/index.html` has one addition
made after the build: title, description, favicon and the `og:` tags. A new `npm run build` removes them.
The two files in `dist/assets/` keep the names they were first committed under, so the hash in a name does not
describe its contents.

## Colors

### Kit screens

| Token | Value | Job | Source |
| --- | --- | --- | --- |
| `theme.accent` (`--accent`) | `#ffd35c` | signal yellow: meters, main touch button, tagline dot | `src/game/index.ts` |
| `theme.ink` (`--ink`) | `#eef2fb` | HUD text over the world | `src/game/index.ts` |
| `theme.surface` (`--surface`) | `#0a0f1a` | night behind the first paint of the menus | `src/game/index.ts` |
| `--t-ink`, `--t-mute`, `--t-card`, `--t-line` | `#232220`, `#6b6862`, `#f8f7f4`, `#dcdad4` | menu card text, quiet text, buttons, borders | `src/platform/shell.css` |

### Overlay (`src/game/overlay.ts`, markers set in `src/game/index.ts`)

| Colour | Means |
| --- | --- |
| `rgba(255, 120, 92)` | a generator still to restart |
| `rgba(255, 226, 140)` | the Bat-Signal, once it burns |
| `rgba(124, 178, 255)`, a block | a power cell |
| `rgba(255, 170, 84)` | a jammer |
| `rgba(150, 226, 255)` | the ledge the grapple will take, and words for what he has just earned |
| `rgba(255, 208, 96)` with `?` | a goon getting suspicious; the ring fills |
| `rgba(255, 84, 64)` with `!` | a goon or a drone hunting him, or a balloon drifting after him |
| ring at the crosshair, amber then red, with "Searchlight" or "Caught in the light" | how nearly the beam has him |
| red arc at the crosshair | the side the last blow came from |
| green edge | laughing gas in the lungs |
| red edge | hurt, or low health |

Meaning never rests on colour alone: shape (diamond, bracket, ring), a letter or a distance goes with it.

### World

- Night: fog `0x0b1420`, moonlight `0xb4ccff`, sky fill `0x7f9ad0` over `0x2a3342` (`skyline.ts`).
- Lit: fog warms to `0x201b20`; windows are painted amber with some cool ones (`textures.ts`, `facadeMaps`).
- District colours: The Narrows `0xffa04d`, Diamond District `0x7fd4ff`, Old Gotham `0xffd98a` (`city.ts`, `DISTRICTS`).
- Power, his or stolen: cell and shock blue `0x3f8cff` and `0x6fb4ff` (`cells.ts`, `shock.ts`).
- Drones: teal hull `0x2b6a6c`, orange rings `0xe07a2c`, amber eye that reddens before a lunge (`drones.ts`).
- The airship: near-black hull with pale bands, brass fins, lamp `0xfff0cc`, jammers `0xff7a20` (`airship.ts`).
- The Joker's side: gas green `#7ed348`, purple coat `0x6d3aa0`, green coat `0x2f8a4a`, grin red `#c2132b`.

## Typography

- Menus: Rubik, embedded in the kit's stylesheet, weights 500, 600 and 800. Measured on the title screen:
  58px heading at 1440 wide and 39px at 390, body 15px, segments 14px, labels 13px.
- HUD: the kit's system stack; the objective, meters, counters and touch buttons are capitals set by the kit.
- Canvas overlay: one style, `600 13px system-ui`, for compass letters, distances and warnings.
- Rooftop neon is a texture (`signTexture`), not interface text.
- Copy is sentence case, plain, and names the control in the device's own words (`KEYS` in `index.ts`):
  "Left click", "RT" or "Tap Grapple" for the same action.

## Layout

The kit reports its layout every frame through `kit.hud.layout()`. `hudroom.ts` turns that into boxes and
`overlay.ts` places everything from them; no sizes are copied from the kit.

| Shape | Compass | Markers |
| --- | --- | --- |
| wide | top centre, up to 360px | free within 46px of the edges; off-screen ones become edge arrows |
| upright phone | under the objective and pause button, full free width | inside the free box; arrows and distances step clear of each other |
| phone on its side | in the gap between objective and counters | inside the free box |

The ledge bracket and the warnings are clipped to the free area with `keepClear`. On an upright phone the
camera stands up to half as far back again and nearer the middle, and the title view tips down so the
signal shows above the menu (`placeCamera` and `idle` in `index.ts`).

## Elevation & Depth

- World depth comes from fog, moon shadows, a bloom pass (off at low quality) and one generated sky that
  every surface reflects (`reflections` in `skyline.ts`).
- The overlay is flat. A dark backing under the bracket, ring, compass and warnings keeps them readable.
- The menu card's shadow and border are the kit's.

## Shapes

Diamonds mark places, upright blocks mark power cells, square brackets mark ledges, rings show progress or suspicion. Menu cards and pills
use the kit's radii.

## Components

| Piece | Source | Notes |
| --- | --- | --- |
| City plan and collision | `city.ts`, `City` | 9 by 9 blocks, seeded, the same every night; `ground`, `resolve`, `ray`, `ledge` |
| City drawing and district lights | `skyline.ts`, `buildSkyline` | `light(district)` starts the wave of windows |
| Batman | `hero.ts`, `player.ts` | look and movement kept apart; modes ground, air, glide, reel, strike |
| Goons | `foes.ts`, `Foes` | thugs rush, gunners aim along a red line that stops 0.3s before they fire; at most two attack at once |
| Laughing gas | `balloons.ts`, `Balloons` | tied balloons, drifting ones after the first district, clouds that also work on goons |
| Batarangs, line, generators, signal | `gear.ts` | |
| Rules | `rules.ts` | the numbers and what each difficulty changes |
| Power cells | `cells.ts`, `Cells` | nine a night, seven needed; different roofs each run |
| Drones | `drones.ts`, `Drones` | roam, chase, glare, lunge, dazed; they stay on the far side of him from the camera |
| Airship and jammers | `airship.ts`, `Airship` | circle, search, moor, jam, flee; soft-edged beam shader |
| Shock and flashes | `shock.ts`, `Shock` | one lamp serves every flash, so no light is ever added in play |
| HUD read-outs | `index.ts` | meters: health, batarangs, charge, and grid in the last fight; counters: districts, score, and cells or jammers |
| Overlay | `overlay.ts`, `drawOverlay` | states: ledge or none, suspicion, found, hurt, gas, restarting |
| Sound | `audio.ts`, `createSound` | wind by speed, strings by districts lit, drums when hunted |

Focus rings, keyboard order and button states on the menus are the kit's.

## Do's and Don'ts

- Do show success as light, and use `DISTRICTS[n].colour` for anything that belongs to a district.
- Do place overlay drawing from `hudRoom(layout)` and clip it with `keepClear`.
- Do scale particles and shadows by `kit.quality`, and drop shake, flicker and gas sway for `kit.reducedMotion`.
- Do not add a second accent to the menus or a new marker shape without a new meaning.
- Do not put goons' greens and purples on anything friendly.
- To add a rooftop object: a `PropKind` in `city.ts` with its solid box, its geometry in `furnish` in `skyline.ts`.

## Validation

Done on the worker's machine in Playwright's headless Chromium with software rendering (SwiftShader), December 2026,
for stage 2. None of the test code is delivered.

### Commands and results

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passes: "src/game is clean", 19 files |
| `npx tsc --noEmit` | no errors |
| Design probe, `taste.mjs`, on the export with its head tags | 15 of 16 pass. `chrome` fails on the kit's menu card, which has a border and a shadow (`src/platform/shell.css`, protected) |
| Export under a subpath, touch, 390 by 844, Normal | title, difficulty, play, pause, resume, loss with nobody playing (38 s of play), end screen, play again. No console or resource errors, no sideways scroll |
| Export under a subpath, keyboard, 800 by 520, Easy | the same path, with walking, leaping and gliding; walking off the roof ends the run as a fall |
| HUD with every meter and counter showing at once, 1280 by 720, 390 by 844, 844 by 390 | no kit piece overlaps another; the compass and markers keep to the free area |
| Nobody plays | loses after 46 s on Easy, 38 s on Normal and 31 to 32 s on Hard |
| Scripted player using only `InputState`, final tuning | Easy won in 203, 222, 232, 295 and 336 s among others; Normal won in 244 s; Hard won in 257 s. The last fight took 30 to 45 s on Easy |
| Each mechanic, seen in those runs | cells, close calls, silent takedowns, drones struck, drones wrecked on walls, shocks, caught by the searchlight, searchlight put out, jammers cracked and broken |
| Progress and numbers | progress never fell and nothing went out of range in any run |

The scripted player also loses. On the final tuning it won 1 of 5 runs on Normal and 1 of 5 on Hard in the last two
batches, dying mostly to gunners it does not dodge well, and by bad steering. On Easy it sometimes wanders in the last
fight until the grid fails: traced once, it was swinging between two ledges of a spire at the edge of the city. How
hard each level is for a person has not been measured.

For the export and probe checks WebGL draw calls were skipped so the page could run, so those screenshots show the
menus and HUD over black. World views were drawn for real, through a test harness at medium quality, and looked at.

### Review by Better Interface domain

| Domain | Coverage | Findings and fixes |
| --- | --- | --- |
| Accessibility | Checked: every new state has a shape or words as well as a colour; reduced motion drops shake, pulses, the jammers' throb and the rising captions, and dims flashes. Screen reader and forced colours not checked | none open in the game's code |
| Layout | Checked at 320, 390, 844 and 1280 wide | Fixed, medium: on an upright phone the button block covered the ends of the meters, because the label "Batarang" was too wide; it is now "Throw" (`actions` in `src/game/index.ts`). Fixed, medium: a third difficulty was cut off at 320 wide; the choices are now Easy, Normal and Hard (`options` in `src/game/index.ts`) |
| Writing | Checked | Fixed, low: touch hints read "Glide to leap"; they now read "Tap Glide to leap" (`press` in `src/game/index.ts`). Fixed, low: help lines cut each other off; they now wait their turn (`tell` and `teach`) |
| Typography | Probe | one overlay style, unchanged |
| Colors | Probe measured solid backgrounds only | text over the moving world sits on a dark backing where it is new, and was judged by eye, not measured |
| UI | Checked | Fixed, medium: drones hovered between the camera and the player (`src/game/drones.ts`). Fixed, medium: looking up on a roof dropped the camera over the parapet (`placeCamera`). Fixed, low: the searchlight had hard edges and the shock washed out the picture (`src/game/airship.ts`, `src/game/shock.ts`) |

### Known limits

- Frame rate on a real graphics card was not measured. At medium quality a view of the city costs about 280 to 420
  draw calls and 250,000 to 300,000 triangles.
- A physical controller, a real phone, WebKit and Firefox were not tried. The new sounds were not listened to.
- A goon standing right in front of the camera can still block the view for a moment.
- `og:image` is an embedded picture, because no image file may be added. Most sites that unfurl links want a
  hosted address, so whoever hosts the game should set one.
- `index.html` in the source is protected and has only a title, so a rebuild has none of the other head tags.
