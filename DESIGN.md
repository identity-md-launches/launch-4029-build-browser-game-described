# Gotham Blackout: design

The implemented design of the game and its screens, taken from the source. Validation, with what was
and was not checked, is at the end.

## Overview

A third-person 3D game for one player in a browser. Gotham is dark: blue moonlight, wet roofs, and only
three warm things to steer by (red generator flares, torches, car headlights). Each generator restarted
turns a third of the city amber, block by block, so progress is read from the skyline before the HUD.

Two layers, two owners:

- **The world and the canvas overlay** are the game's: `src/game/**`. This is what this work built.
- **The title, pause, settings, controls and end screens, the HUD text and the touch buttons** are the
  platform kit's (`src/platform/kit/kit.ts`, `src/platform/shell.css`). They are read-only. The game gives
  them words and three colours through `gameDefinition` in `src/game/index.ts`.

One idea carries it: light is the score. New work should add light where the player has won something and
keep everything else dark.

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
| `rgba(150, 226, 255)` | the ledge the grapple will take |
| `rgba(255, 208, 96)` with `?` | a goon getting suspicious; the ring fills |
| `rgba(255, 84, 64)` with `!` | a goon hunting him, or a balloon drifting after him |
| green edge | laughing gas in the lungs |
| red edge | hurt, or low health |

Meaning never rests on colour alone: shape (diamond, bracket, ring), a letter or a distance goes with it.

### World

- Night: fog `0x0b1420`, moonlight `0xb4ccff`, sky fill `0x7f9ad0` over `0x2a3342` (`skyline.ts`).
- Lit: fog warms to `0x201b20`; windows are painted amber with some cool ones (`textures.ts`, `facadeMaps`).
- District colours: The Narrows `0xffa04d`, Diamond District `0x7fd4ff`, Old Gotham `0xffd98a` (`city.ts`, `DISTRICTS`).
- The Joker's side: gas green `#7ed348`, purple coat `0x6d3aa0`, green coat `0x2f8a4a`, grin red `#c2132b`.

## Typography

- Menus: Rubik, embedded in the kit's stylesheet, weights 500, 600 and 800. Measured on the title screen:
  58px heading at 1440 wide and 39px at 390, body 15px, segments 14px, labels 13px.
- HUD: the kit's system stack; the objective, meters, counters and touch buttons are capitals set by the kit.
- Canvas overlay: one style, `600 13px system-ui`, for compass letters, distances and warnings.
- Rooftop neon is a texture (`signTexture`), not interface text.
- Copy is sentence case, plain, and names the control in the device's own words (`KEYS` in `index.ts`):
  "Left click", "RT" or "Grapple" for the same action.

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

Diamonds mark places, square brackets mark ledges, rings show progress or suspicion. Menu cards and pills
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

Done on the worker's machine in headless Chromium 1248 with software rendering (SwiftShader), December 2026.

### Commands and results

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passes: "src/game is clean", 14 files, build ends without errors |
| `npx tsc --noEmit` | no errors |
| Design probe, `taste.mjs`, on the export with its head tags | 15 of 16 pass. `chrome` fails on the kit's menu card, which has a border and a shadow (`src/platform/shell.css`, protected) |
| Real export, keyboard, 640 by 360 | walk, jump, glide, look, grapple, pause (time stops) and resume; no console or resource errors |
| Real export, touch, 390 by 844 and 844 by 390 | stick moves him, the Glide button jumps, pause works; nothing overlaps; no horizontal scroll at these widths or at 960 |
| Real export, nobody plays | lost after 38.5 s of play on Patrol; the end screen shows the reason, score and results; Play again starts a fresh run |
| Dark Knight, nobody plays | lost after 34.2 s |
| Scripted player using only `InputState` | wins and loses on both difficulties. Winning runs took 83 to 114 s of play with perfect aim; a person will be slower |
| Falling to the street | loses the run |
| Every roof, by grapple alone | all 134 roof levels can be reached from the start, generators and signal included. From three spire tips no ledge is in reach: the way on is to glide |

For the probe and the real-time keyboard, idle and some touch checks, WebGL draw calls were stubbed in the test so
the frame loop could run at speed; the screenshots were drawn for real at the kit's low quality, and world
views at medium quality through a test harness. None of this test code is delivered.

### Review by Better Interface domain

| Domain | Coverage | Findings and fixes |
| --- | --- | --- |
| Accessibility | Checked: state is never colour alone; reduced motion drops shake, flicker, sway and pulses. Screen reader and forced colours not checked | none open in the game's code |
| Layout | Checked at 390, 844 and 960 wide in play, 320 and 390 on the title | Fixed, medium: the compass ran under the objective and markers under the notice line on a wide view (`src/game/overlay.ts`, now placed from `hudRoom`). Fixed, low: Batman stood at the left edge on an upright phone (`placeCamera` in `src/game/index.ts`) |
| Writing | Checked | hints name the control for the device in use |
| Typography | Probe | one overlay style, raised from 12px to 13px |
| Colors | Probe measured solid backgrounds only | text over the moving world was judged by eye, not measured |
| UI | Checked | Fixed, medium: a captured mouse could throw the first view at the sky (`src/game/index.ts`, look is held for 0.25 s and capped per frame). Fixed, low: the menu hid the signal on the title |

### Known limits

- Frame rate on a real graphics card was not measured. On this software renderer the game and the template's
  sample are both far below real time; at high quality the game draws 270,000 triangles in 320 calls, the
  sample 379,000 in 415.
- A physical controller, a real phone, WebKit and Firefox were not tried. Sound was confirmed as signal, not by ear.
- `og:image` is an embedded picture, because no image file may be added. Most sites that unfurl links want a
  hosted address, so whoever hosts the game should set one.
- `index.html` in the source is protected and has only a title, so a rebuild has none of the other head tags.
