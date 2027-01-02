<img src="docs/media/icon.png" alt="CabinCrew Sim icon" width="96" align="right">

# CabinCrew Sim

**A top-down cabin crew game for Microsoft Flight Simulator 2020 and X-Plane 12.** Walk the cabin, serve passengers and answer call buttons while your real flight, or a built-in demo flight, plays out outside, from gate to gate.

![One flight from gate to gate](docs/media/flight.gif)

> **[Join the official Discord](https://discord.gg/jZm7jyBZ8R)** for help, crews and news.

> The game is free. If you like it, you can [buy me a coffee ☕](https://ko-fi.com/cmdrgreen).
>
> Public beta (0.9.x). This release covers everything listed here; what is still to come is in the [roadmap](ROADMAP.md). Latest version and what changed: [CHANGELOG.md](CHANGELOG.md).

## Download

Get the installer or the portable app from **[Releases](../../releases/latest)**.

| File | What it is |
| --- | --- |
| `CabinCrew Sim Setup x.y.z.exe` | Installer |
| `CabinCrew Sim x.y.z.exe` | Portable, no install |

Windows may warn about an unsigned app. Click **More info**, then **Run anyway**.

**You need:** Windows 10 or 11 and a graphics card with WebGL2. To fly with a simulator:
- **MSFS 2020 with FSUIPC 7, with its WebSocket server running.** The game needs FSUIPC to read your aircraft, so real flights do not work without it. GSX Pro is optional.
- **or X-Plane 12.1.1 or newer** (experimental). Nothing to install: the game uses X-Plane's built-in web API.

No sim? Use **Demo mode**, or join a friend's flight as crew.

## Documentation

Full guides are in the **[documentation](docs/guide/index.html)** (also on the project site under **Docs**): [Requirements](docs/guide/requirements.html), [Simulators](docs/guide/simulators.html), [Playing](docs/guide/playing.html), [Ranks & scoring](docs/guide/ranks.html), [Online network](docs/guide/online.html), [Airlines & friends](docs/guide/airlines.html), [Settings](docs/guide/settings.html), [Companion tools](docs/guide/tools.html), [Troubleshooting](docs/guide/troubleshooting.html), [All features](docs/guide/features.html) and the [Roadmap](docs/guide/roadmap.html). [Live map](docs/map/index.html) on the web. Legal: [Terms of Service](TERMS.md) and [Privacy Policy](PRIVACY.md).

## Online features (opt-in)

Off by default, nothing is sent until you switch it on. Leaderboards, recent flights, a satellite live map (CabinCrew players, VATSIM, IVAO and friends), a friends list, and **airlines**: create or join one (up to two per account; open, by application or by invitation), give it a logo, plan duty rosters, see your flying crew on a map, compare airlines in the rankings, and fly for it. The live map updates planes every few seconds and glides them between updates. When you fly for an airline, the trip's money goes to the airline's shared account. Airlines are ranked by trips and revenue. Your rank (Newbie to Crossfield) follows your XP.

## Updates

The installed app checks for a new version when it starts, downloads it in the background and installs it when you close the game. The portable app tells you when a new version exists and opens the download page. The web edition is always the newest.

## Play in the browser

No install: open **`/play`** on this project's GitHub Pages site (the address is `https://<owner>.github.io/<repo>/play/`). It works on phones, tablets and PCs. Two choices: **Join a flight** with the 6-letter code from a pilot who runs the Windows app, or **Play demo flight**. Hosting, the sim link, SimBrief and flight setup are only in the Windows app.

## How it works

1. **Plan the flight.** Import a SimBrief plan or type the flight in. Pick the aircraft and the seating.
2. **Connect, or don't.** With FSUIPC the game follows your real aircraft: ground services, seatbelt sign, take-off, landing. With GSX it follows boarding and doors. Without a sim, Demo mode flies the whole trip.
3. **Work the cabin.** Passengers have needs. Serve, help and keep them seated when the sign is on. Your score and pay follow how well you do.
4. **Watch the world.** The outside scene follows the aircraft all the way: apron, taxiways, runway, climb, cruise, descent and landing, without cuts.

<p align="center"><img src="docs/media/flight-setup.jpg" alt="Flight setup, four short steps" width="560"><br><sub>Flight setup, four short steps</sub></p>

## What you get

### The cabin
Passengers with their own needs (thirsty, kids, seniors, nervous flyers, VIPs), a galley and tray, call buttons, catering and restocking, and an automatic crew if you would rather watch. Online mode lets friends join as crew.

<p align="center"><img src="docs/media/gate.jpg" alt="The cabin at the gate" width="640"><br><sub>The cabin at the gate</sub></p>

### A clean, modern screen
Flat dark panels, scrollable side columns for small screens and our own icons. The pause button sits at the top left with a small arrow that slides the tool buttons (Share, Demo, Crew, Map, Terrain, Ground, Follow, Fit, Sound) in and out. The Map button opens the full live map inside the game.

<table><tr><td width="50%" valign="top"><img src="docs/media/hud-tools-open.jpg" alt="Tool buttons open"><br><sub>Tool buttons open</sub></td><td width="50%" valign="top"><img src="docs/media/hud-tools-closed.jpg" alt="Tool buttons folded away"><br><sub>Tool buttons folded away</sub></td></tr></table>

### A live map of everyone flying
The same map runs in the game (press M, or open the Location tile) and on the website: CabinCrew pilots, friends, VATSIM and IVAO traffic, ATC coverage drawn on the real sector and approach areas (VATSpy data and the SimAware TRACON Project, CC BY-SA 4.0) with a colour for each station type, weather radar and a full Settings page. Pick where you start from on the Location page.

<table><tr><td width="50%" valign="top"><img src="docs/media/live-map-location.jpg" alt="Location page"><br><sub>Location page</sub></td><td width="50%" valign="top"><img src="docs/media/live-map-settings.jpg" alt="Live map settings"><br><sub>Live map settings</sub></td></tr></table>

### A 3D world outside
Apron, terminal, taxiways and runway in real-time 3D: sun and moon shadows, glowing night lights, smoke at touchdown. The picture adapts to your frame rate.

<table><tr><td width="50%" valign="top"><img src="docs/media/world-day.jpg" alt="Terminal by day"><br><sub>Terminal by day</sub></td><td width="50%" valign="top"><img src="docs/media/world-night.jpg" alt="Terminal by night"><br><sub>Terminal by night</sub></td></tr></table>

### Take-off to landing in one scene
No scene switch at lift-off. The ground becomes generated terrain: hills, lakes and forests of real 3D trees, with clouds and cloud shadows. It never repeats, and it scales with altitude.

<table><tr><td width="50%" valign="top"><img src="docs/media/take-off.jpg" alt="Take-off"><br><sub>Take-off</sub></td><td width="50%" valign="top"><img src="docs/media/climb.jpg" alt="Climb"><br><sub>Climb</sub></td></tr></table>
<table><tr><td width="50%" valign="top"><img src="docs/media/approach.jpg" alt="Approach"><br><sub>Approach</sub></td><td width="50%" valign="top"><img src="docs/media/landing.jpg" alt="Landing"><br><sub>Landing</sub></td></tr></table>

### Make it yours, share it
Editors for seats and aircraft (copy any library aircraft as a new one; the built-in originals are never replaced), cabins (walkways, galleys, toilets, crew seats, stairs and up to three decks), paint for any library aircraft (side and top view match) and audio. The seat plan only sets classes, rows and pitch; who sits where is set in Pre-flight setup when you play. Airlines get a logo and uniform. Publish packs to the [Marketplace](https://trko0045.github.io/CabinCrew-Sim/market/) or install what others made.

<table><tr><td width="50%" valign="top"><img src="docs/media/editors-cabin.jpg" alt="Cabin editor"><br><sub>Cabin editor</sub></td><td width="50%" valign="top"><img src="docs/media/editors-paint.jpg" alt="Paint editor"><br><sub>Paint editor</sub></td></tr></table>
<table><tr><td width="50%" valign="top"><img src="docs/media/career-brand.jpg" alt="Airline logo and uniform"><br><sub>Airline logo and uniform</sub></td><td width="50%" valign="top"><img src="docs/media/market-web.jpg" alt="Marketplace"><br><sub>Marketplace</sub></td></tr></table>

### Built for the sim
Audio panel with announcements, ambient sound and Stream Deck keys. Optional Discord status (Windows app: Full shows the flight phase and aircraft, passengers, alternate and route on hover; Limited shows airline and route; or Off) and spoken cabin announcements. Seat creator in the Editors menu. Live link to FSUIPC 7 (MSFS 2020) or the X-Plane 12 web API (experimental), GSX boarding and ground services, SimBrief import, and the real runway from the airport database on your flight.

### Clean menus
<p align="center"><img src="docs/media/main-menu.jpg" alt="Main menu" width="480"><br><sub>Main menu</sub></p>

<table><tr><td width="33%" valign="top"><img src="docs/media/aircraft.jpg" alt="Aircraft library"><br><sub>Aircraft library</sub></td><td width="33%" valign="top"><img src="docs/media/seats.jpg" alt="Seat layouts"><br><sub>Seat layouts</sub></td><td width="33%" valign="top"><img src="docs/media/settings.jpg" alt="Settings"><br><sub>Settings</sub></td></tr></table>

## Controls

| Key | Action |
| --- | --- |
| `W A S D` | Walk (or click a seat, passenger or the minimap) |
| `E` | Serve, help, tell someone to sit, pick up or drop crates |
| `1`-`9` | Load the tray at a galley. `Tab` category, `Q` empty |
| `C` / `V` | Camera follow or free / fit the whole plane |
| `M` / `B` | Big map / seatbelt sign (manual mode) |
| `Esc` | Pause menu |
| `F6` | Announcements |
| `F7` | Pilot tools (checklists, wind, airport lookup) |
| `F8` | Report a bug |
| `F10` | Check for app updates (Windows app) |
| `F11` | Fullscreen |

## Your saves

Saves live in the app's own storage. **Save session to file** in the pause menu makes a backup you can load from the main menu.

## Help, bugs and ideas

What might come next is in the [roadmap](ROADMAP.md).


- [Report a bug](../../issues/new?template=bug_report.yml)
- [Request a feature](../../issues/new?template=feature_request.yml)

Please include your game version (bottom of the main menu).

## About this project

CabinCrew Sim is built, tested and supported by its author, **cmdrGreen**. This repository holds the releases, the changelog and the issue tracker. The source code is not published, and outside builds, forks and pull requests are not accepted. See [LICENSE](LICENSE).
