<img src="docs/media/icon.png" alt="CabinCrew Sim icon" width="96" align="right">

# CabinCrew Sim

**A top-down cabin crew game for Microsoft Flight Simulator 2020.** Walk the cabin, serve passengers and answer call buttons while your real flight, or a built-in demo flight, plays out outside, from gate to gate.

![One flight from gate to gate](docs/media/flight.gif)

> Beta. Latest version and what changed: [CHANGELOG.md](CHANGELOG.md).

## Download

Get the installer or the portable app from **[Releases](../../releases/latest)**.

| File | What it is |
| --- | --- |
| `CabinCrew Sim Setup x.y.z.exe` | Installer |
| `CabinCrew Sim x.y.z.exe` | Portable, no install |

Windows may warn about an unsigned app. Click **More info**, then **Run anyway**.

**You need:** Windows 10 or 11 and a graphics card with WebGL2. To fly with the sim: MSFS 2020 with FSUIPC 7 (its WebSocket server running). GSX is optional. No sim? Use **Demo mode**.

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

### A 3D world outside
Apron, terminal, taxiways and runway in real-time 3D: sun and moon shadows, glowing night lights, smoke at touchdown. The picture adapts to your frame rate.

<table><tr><td width="50%" valign="top"><img src="docs/media/world-day.jpg" alt="Terminal by day"><br><sub>Terminal by day</sub></td><td width="50%" valign="top"><img src="docs/media/world-night.jpg" alt="Terminal by night"><br><sub>Terminal by night</sub></td></tr></table>

### Take-off to landing in one scene
No scene switch at lift-off. The ground becomes generated terrain: hills, lakes and forests of real 3D trees, with clouds and cloud shadows. It never repeats, and it scales with altitude.

<table><tr><td width="50%" valign="top"><img src="docs/media/take-off.jpg" alt="Take-off"><br><sub>Take-off</sub></td><td width="50%" valign="top"><img src="docs/media/climb.jpg" alt="Climb"><br><sub>Climb</sub></td></tr></table>
<table><tr><td width="50%" valign="top"><img src="docs/media/approach.jpg" alt="Approach"><br><sub>Approach</sub></td><td width="50%" valign="top"><img src="docs/media/landing.jpg" alt="Landing"><br><sub>Landing</sub></td></tr></table>

### Built for the sim
Live link to FSUIPC 7, GSX boarding and ground services, SimBrief import, and the real runway from the airport database on your flight.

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
