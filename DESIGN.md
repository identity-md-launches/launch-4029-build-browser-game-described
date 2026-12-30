# Nightjar Blackout: design

The implemented design of the game and its screens, taken from the source. Validation, with what was
and was not checked, is at the end.

## Overview

A third-person 3D game for one player in a browser. The player is the Nightjar, a line worker who flies the roofs on
a glider of feathers. Vesper City is dark and wet: blue moonlight, rain, mist in the streets, a storm that comes
nearer. What is warm is trouble or reward (red generator flares, torches, car headlights, carnival bulbs); what is
cold blue is power (the cells he carries, the charge on his back). Each generator restarted turns a third of the city
amber, block by block, so progress is read from the skyline before the HUD.

The cast and the look are original. The hero is teal, saffron and barred rust feathers with round goggles and a
forked tail in flight. Professor Folly's crew wear papier-mache moon masks and fairground stripes. Balloons are
raspberry and cream with a sleeping moon. The Signal is a nightjar drawn in teal light inside two rings.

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
describe its contents: `dist/` is git-ignored, so only names already tracked are delivered.

## Colors

### Kit screens

| Token | Value | Job | Source |
| --- | --- | --- | --- |
| `theme.accent` (`--accent`) | `#ffb347` | lamp amber: meters, main touch button, tagline dot | `src/game/index.ts` |
| `theme.ink` (`--ink`) | `#eef2fb` | HUD text over the world | `src/game/index.ts` |
| `theme.surface` (`--surface`) | `#0b111c` | night behind the first paint of the menus | `src/game/index.ts` |
| `--t-ink`, `--t-mute`, `--t-card`, `--t-line` | `#232220`, `#6b6862`, `#f8f7f4`, `#dcdad4` | menu card text, quiet text, buttons, borders | `src/platform/shell.css` |

### Overlay (`src/game/overlay.ts`, markers set in `src/game/index.ts`)

| Colour | Means |
| --- | --- |
| `rgba(255, 120, 92)` | a generator still to restart |
| `rgba(142, 244, 220)` | the Signal, once it burns |
| `rgba(124, 178, 255)`, a block | a power cell |
| `rgba(255, 170, 84)` | a jammer |
| `rgba(150, 226, 255)` | the ledge the grapple will take, and words for what he has just earned |
| `rgba(255, 208, 96)` with `?` | a goon getting suspicious; the ring fills |
| `rgba(255, 84, 64)` with `!` | a goon or a drone hunting him, or a balloon drifting after him |
| ring at the crosshair, amber then red, with "Searchlight" or "Caught in the light" | how nearly the beam has him |
| red arc at the crosshair | the side the last blow came from |
| pink edge | laughing gas in the lungs |
| red edge | hurt, or low health |

Meaning never rests on colour alone: shape (diamond, bracket, ring), a letter or a distance goes with it.

### World

- Night: fog `0x0b1420`, moonlight `0xb4ccff`, sky fill `0x7f9ad0` over `0x2a3342` (`skyline.ts`).
- Lit: fog warms to `0x201b20`; windows are painted amber with some cool ones (`textures.ts`, `facadeMaps`).
- District colours: Tannery Row `0xffa04d`, Glasshouse `0x7fd4ff`, Old Vesper `0xffd98a` (`city.ts`, `DISTRICTS`).
- Power, his or stolen: cell and shock blue `0x3f8cff` and `0x6fb4ff` (`cells.ts`, `shock.ts`).
- Drones: teal hull `0x2b6a6c`, orange rings `0xe07a2c`, amber eye that reddens before a lunge (`drones.ts`).
- The Nightjar (`hero.ts`): jacket `0x3d7a7c`, leather `0x5a4032`, brass `0xc98a45`, scarf `0xf09a34`, goggles
  `0x7ff0dc`; cloak feathers umber, rust and cream (`featherMaps` in `textures.ts`).
- Folly's side: raspberry `0xb83258` and cream `0xf0dcbc` for thugs, mustard `0xc98c2a` and navy `0x2c3f66` for
  gunners (`foes.ts`); balloons `#c62a5c` and `#f6e3c8`; gas is pink. The airship is dark plum with big-top stripes,
  brass and two chasing strings of bulbs (`airship.ts`).
- Weather (`weather.ts`): rain `(0.3, 0.38, 0.5)`, mist `0x24344c` warming to `0x6a4a34` as the city lights.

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
| wide | top centre, up to 360px | 46px in from the edges of the free box; off-screen ones become edge arrows |
| upright phone | under the objective and pause button, full free width | inside the free box; arrows and distances step clear of each other |
| phone on its side | in the gap between objective and counters | inside the free box |

The markers and arrows start from the left edge of `layout().free`, so a notch never covers one. The ledge bracket and
the warnings are clipped to the free area with `keepClear`. The restart ring is moved instead of clipped: its centre
stays 24px inside the free area and below the compass, so it shows for as long as Power is held, wherever the camera
points. Notices stack under the crosshair, the newest on top, up to three rows 22px apart. They start 58px below the
centre, or higher where the free area ends sooner, and the oldest is left out rather than cut off or drawn on the
searchlight's ring. On an upright phone the
camera stands up to half as far back again and nearer the middle, and the title view tips down so the
signal shows above the menu (`placeCamera` and `idle` in `index.ts`).

## Elevation & Depth

- World depth comes from fog, moon shadows, mist, a bloom pass and one generated sky that every surface reflects
  (`reflections` in `skyline.ts`).
- Everything that stands on a roof has a dark patch under it at every quality (`shade.ts`), and the Nightjar's own
  falls straight down in a glide, to show where he would land.
- Columns of light share one soft-edged shader (`beams.ts`): flares, cells, torches and the Signal.
- Low quality drops post-processing, moon shadows, two of three mist layers and most of the rain.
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
| The Nightjar | `hero.ts`, `player.ts` | look and movement kept apart; modes ground, air, glide, reel, strike; the pack on his back glows with his charge |
| Weather | `weather.ts`, `Weather` | rain and mist on the graphics card, spray, lightning drawn in the sky shader, thunder after it |
| Ground patches | `shade.ts`, `Shade` | one still mesh for things, one instanced for people and drones |
| Goons | `foes.ts`, `Foes` | thugs rush, gunners aim along a red line that stops 0.3s before they fire; at most two attack at once |
| Laughing gas | `balloons.ts`, `Balloons` | tied balloons, drifting ones after the first district, clouds that also work on goons |
| Quills, line, generators, Signal | `gear.ts` | a wall stops every throw, and a balloon behind a building is never picked as the target |
| Drawing | `render` in `index.ts` | the composer works in drawing-buffer pixels (its own pixel ratio is 1) and is rebuilt when the quality changes |
| Title and end screens | `toPerch` and `idle` in `index.ts` | quitting, or Title on the end screen, returns him to the title perch; after a loss he falls if he was in the air, and goons and drones go back to their rounds; with reduced motion the camera holds still |
| Rules | `rules.ts` | the numbers and what each difficulty changes |
| Power cells | `cells.ts`, `Cells` | nine a night, seven needed; different roofs each run |
| Drones | `drones.ts`, `Drones` | roam, chase, glare, lunge, dazed; they stay on the far side of him from the camera |
| Airship and jammers | `airship.ts`, `Airship` | circle, search, moor, jam, flee; soft-edged beam shader |
| Shock and flashes | `shock.ts`, `Shock` | one lamp serves every flash, so no light is ever added in play; also the wave from a restarted generator |
| HUD read-outs | `index.ts` | meters: health, quills, charge, and grid in the last fight; counters: districts, score, and cells or jammers |
| Overlay | `overlay.ts`, `drawOverlay` | states: ledge ready (blue, moving), ledge while the line winds in (small, grey, still) or none, suspicion, found, hurt, gas, restarting |
| Answers to a refused press | `refuse` in `index.ts` | "Quills recharging", "Line winding in", "Not enough charge", with a sound; asking again brings the same words back to the first row; the Quills meter counts whole quills, so an empty bar means no throw |
| Sound | `audio.ts`, `createSound` | beds: wind by speed, rain by storm, strings by districts lit, drums when hunted, a steam-organ waltz near the airship, a heartbeat when badly hurt; 44 effects, panned to where they happen |

Focus rings, keyboard order and button states on the menus are the kit's.

## Do's and Don'ts

- Do show success as light, and use `DISTRICTS[n].colour` for anything that belongs to a district.
- Do place overlay drawing from `hudRoom(layout)` and clip it with `keepClear`.
- Do scale particles and shadows by `kit.quality`, and drop shake, flicker and gas sway for `kit.reducedMotion`.
- Do not add a second accent to the menus or a new marker shape without a new meaning.
- Do not put the crew's raspberry stripes on anything friendly, or the Signal's bright teal on anything hostile (the drones' hulls are a much darker one).
- To add a rooftop object: a `PropKind` in `city.ts` with its solid box, its geometry in `furnish` in `skyline.ts`.

## Validation

The first pass of stage 3, December 2026, on the worker's machine in Playwright's headless Chromium with software rendering
(SwiftShader). The build, typecheck, probe, export and mouse grapple checks ran on the final source. The other
checks ran on it or on builds that differ from it only in the wording of a few lines and the level of one sound.
None of the test code is delivered.

### Commands and results

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passes: "src/game is clean", 22 files; script 934 kB, styles 67 kB |
| `npx tsc --noEmit` | no errors |
| Design probe, `taste.mjs`, on the export, WebGL drawing skipped so it could finish | 15 of 16 pass. `chrome` fails on the kit's menu card, which has a border and a shadow (`src/platform/shell.css`, protected) |
| Export under a subpath in real time: 1280 by 720 with a mouse; 390 by 844, 844 by 390 and 320 by 640 with touch | Play starts the run, first objective shown, no sideways scroll, no HUD pieces overlapping or off the screen, no outside requests, no console errors |
| Mouse and keyboard events | walk, leap, glide, throw, grapple, pause and resume work |
| Touch events, 390 by 844 | stick, leap, stick and leap together, look, throw, grapple and pause work |
| Emulated controller | move, look, leap, glide, throw and grapple work |
| Nobody plays | loses after 45 s on Easy and 38 s on Normal; Hard was not repeated in this stage |
| Play again | later runs start clean, after a win, a loss with nobody playing and a loss in play |
| Scripted player using only `InputState` | won on Easy in 2:40 and 3:38, on Normal in 3:03, and on Hard in 2:36 |
| Progress and numbers | progress never fell and nothing went out of range in any finished run |

The scripted player loses more than it wins on Normal and Hard: one win in eleven finished Normal runs, and
several more cut off unfinished. It dodges badly, and it can swing between the same few ledges until time runs out. How hard each level is
for a person has not been measured.

Looked at as drawn pictures, before the last wording and sound-level changes: the title, the opening, a glide, a
view from above, a generator, goons, balloons, the lit city, the jammers, lightning and the ending at 1280 by 720 on
high quality; goons on low; the opening at 390 by 844; the title and last fight at 844 by 390.

### Revision after an independent review, December 2026

Each reported defect was first measured on the previous source, then again on this one, by driving the real kit
and game frame by frame in headless Chromium with software rendering. The test code is not delivered.

| Check | Before | Now |
| --- | --- | --- |
| Main render targets of the export at 390 by 844, pixel ratio 2 (drawing buffer 780 by 1688) | 1560 by 3376, 4 samples | 780 by 1688, 4 samples; 1688 by 780 after turning |
| Quality high, medium, low, high during a run | samples stayed as first made (read in the source) | 4 samples, none, composer dropped, 4 samples |
| Restart ring over 250 camera directions, with touch buttons up at 844 by 390 and 390 by 844, and at 1280 by 720 | crossed the Power button in the reported view | never touches a kit piece or the edge, always shown |
| Edge arrows with a 47px left inset, nearest centre | 34px | 81px |
| Throw at a target behind the Signal tower | passed through and hit | ends at the wall after 3.5 m, like any other; such a balloon is not picked |
| Quills meter with none ready, 3 s into the refill | 28% | 0%, and a press says why |
| Bracket while the line winds in | looked ready | grey, and a press says why |
| Loss in mid-air | stood on nothing | falls to a roof, or into the street |
| Goons and drones 3 s after a loss | 0 of 21 moved | 19 of 21 moved, none hostile |
| Camera travel over 2 s behind the menus with reduced motion | up to 1.14 | 0 on the title, after quitting and after a loss |

Also run on this source: `npm run build` and `npx tsc --noEmit` pass; the design probe is 15 of 16 as before (the
kit's menu card, with WebGL drawing skipped); the export in real time at 1280 by 720, 390 by 844 and 844 by 390
starts, throws, pauses, quits to the title and starts again with no errors, outside requests or sideways scroll; and
a run was taken through three districts, the jammers and the Signal to a win, with progress never falling. That run
moved the player from place to place by script and kept his health up: it checks the rules, not the difficulty.

Open, and not fixable in `src/game`: a touch tap that begins and ends between two frames is lost, because
`setTouchAction` in `src/platform/kit/input.ts` keeps no latch for touch as it does for keys. That file is protected.

### Second revision, December 2026

Old and new source were built with read-outs added and stepped frame by frame in headless Chromium, with the real kit
and its real buttons. The test code is not delivered.

| Check | Before | Now |
| --- | --- | --- |
| Title pressed on the end screen after a fall, a beating and a win | stayed on the ended run's scene; after a fall the camera never moved again | back at the title perch, twice in a row for each, and Play then starts a clean run |
| End screen left alone for 3.5 s with a notice due to run out, then the view turned upright and back | end scene | still the end scene |
| Three notices at 844 by 390, free area ending at 278 | second and third rows cut (text at 275 and 297) | rows at 222, 244 and 266, backing inside |
| The same at 667 by 375, free area ending at 246 | all three cut | the newest two shown, whole |
| Power refused a second time | words stayed on the third row | words move to the first row |
| 390 by 844 and 1280 by 720 | three rows, whole | the same places |

`npm run build` and `npx tsc --noEmit` pass on this source. The design probe on this export, with WebGL drawing
skipped, passes 15 of 16 (the kit's menu card again). Pictures were looked at of the three notices at 844 by 390,
390 by 844 and 1280 by 720, and of the title after a loss at 390 by 844. The full scripted run to a win was not repeated.
A marker's distance can still show faintly behind a notice.

The hero, villain, city and emblem are original by choice, so the title is not the one the commission used. See the README.

### Review by Better Interface domain

| Domain | Coverage | Findings and fixes |
| --- | --- | --- |
| Accessibility | Checked: keyboard start, pause and resume; focus ring seen on Play; touch targets by the probe; reduced motion measured behind the menus and read in the source (`src/game/index.ts:173`, `src/game/index.ts:1004`, `src/game/overlay.ts:90`), and it also stops the lightning flash (`src/game/weather.ts:165`). Not reviewed: screen reader, forced colours, 200% zoom | Open, medium: the page's viewport tag turns pinch zoom off (`index.html:5`). That file is the platform's and protected, so it was left. None open in the game's code |
| Layout | Checked at 320, 390, 844 and 1280 wide | Open, low: a marker's distance can sit under the searchlight ring for a moment (`src/game/overlay.ts:344`) |
| Writing | Checked: every line of help, warning and ending | Fixed, low: the Signal was written both with and without its capital (`src/game/index.ts:312`, `src/game/index.ts:344`, `src/game/index.ts:474`, `src/game/index.ts:952`). Left as it is: "Power" is a noun on a button, because the touch buttons take one short word and it has two uses |
| Typography | Checked by the probe and in pictures | one overlay style, 13px (`src/game/overlay.ts:50`), unchanged |
| Colors | Menu contrast passes in the probe. Not measured: text over the moving world | Fixed, low: the gas edge was green after the gas became pink (`src/game/overlay.ts`). Overlay labels sit on a dark backing (`src/game/overlay.ts:69`) and were judged by eye |
| UI | Checked in pictures | Fixed, medium: people and props seemed to float on the roofs; they now have a dark patch beneath them (`src/game/shade.ts`). Fixed, low: light columns had hard edges (`src/game/beams.ts`) |

### Known limits

- Frame rate on a real graphics card was not measured, so 30 frames a second on a mid-range laptop is not confirmed.
  A view of the city costs about 205 to 371 draw calls and 167,000 to 299,000 triangles, and the game's own logic
  takes about 1 to 3 ms a frame.
- Nobody has listened to the sound. It was measured offline: the beds sit between -26.6 and -18.0 dB, and every
  effect makes a sound. The airship's explosion went over full scale (peak 1.17), was turned down
  (`src/game/audio.ts:355`) and was not measured again.
- Changing quality in the middle of a run was checked for one frame at each level, not for a whole run.
- A physical controller, a real phone, WebKit and Firefox were not tried.
- A goon standing right in front of the camera can still block the view for a moment.
- `og:image` is an embedded picture, because no image file may be added. Most sites that unfurl links want a
  hosted address, so whoever hosts the game should set one.
- `index.html` in the source is protected and has only a title, so a rebuild has none of the other head tags.
