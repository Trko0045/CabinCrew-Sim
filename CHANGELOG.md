# Changelog

All notable changes to CabinCrew Sim. Newest first.
Version numbers look like `0.4.0.0`. The web edition adds `.1.web`, for example `0.4.0.0.1.web`. Earlier beta builds were numbered `0.3.0.2.0.x.BETA`.

## 0.4.12.0 - 2026-12-27
### Added
- **Friends.** Every player has a friend code. Add friends in the Online screen (F9) and accept requests there. Friends who share their flight are shown separately, in gold, on the live map (switch: Settings -> Multiplayer -> Online network).
- **Airlines.** Create an airline (real-world or fantasy style) with your own name, code, colour, description and logo or picture, join others, and choose which airline you fly for. Finished simulator flights count for it.
- **Airline rankings:** best airlines by trips and by revenue, all time and this week.
- Needs the second Supabase setup script (part 2). Everything stays opt-in.

## 0.4.11.0 - 2026-12-27
### Added
- **Online network (opt-in, off by default).** Settings -> Multiplayer -> Online network. Open the screens with F9 or the "online" link on the title screen: Leaderboard (all time and this week), Recent flights (only SimBrief flights finished in a real simulator) and a Live flights map.
- **Live map on real-world satellite imagery** with switches for CabinCrew players, VATSIM and IVAO traffic. Sharing your own flight is a separate opt-in, and so are showing your route and letting players ask to be your crew.
- **Ask to be crew:** pick a plane on the map, the pilot accepts or declines, and you join with a code.
- Crew scores are sent by the host of the flight, never by the guest. Demo flights are never recorded.

## 0.4.10.0 - 2026-12-27
### Added
- **Language packs: Danish (Dansk) and Polish (Polski).** Pick the language in Settings -> General -> Language, or on the web menu (the web edition starts on Auto and follows your browser language). It covers the menus, flight setup, settings, profile and the in-game panels and buttons. Cabin messages and announcements are still English for now. English stays the default on the Windows app.

## 0.4.9.9 - 2026-12-27
### Fixed
- **Taxi in no longer drives onto grass after the runway.** In the faster demo taxi-in (5 minutes) the game removed the new taxiway as soon as it appeared, so the runway pavement ended with nothing after it. The taxiway now starts exactly where the runway pavement ends, for every demo length and gate type.

## 0.4.9.8 - 2026-12-27
### Changed
- **Report a bug is now just a link to GitHub.** The in-game report form is gone (its text did not copy over reliably). Settings -> App info, F8, the link under the version line and the web menu button all open the GitHub issues page in your browser.

## 0.4.9.7 - 2026-12-27
### Fixed
- **Report a bug now keeps what you wrote.** The GitHub link is kept short enough that Windows hands it to your browser intact (long ones could arrive without your text), and your answers are filled into the issue form. The full report is always on your clipboard too. If you close the window before sending, your text is still there when you open it again.

## 0.4.9.6 - 2026-12-27
### Changed
- **The app icon everywhere.** The official icon is now the browser tab and home-screen icon, the logo inside the game and the web menu, the README and the project page. (The Windows app and installer already used it.)

## 0.4.9.5 - 2026-12-27
### Added
- **Report a bug from inside the game** (all editions): Settings -> App info -> Report a bug, the F8 key, or the link under the main menu version line (web: the menu button). Describe it, see exactly what is attached (version, device, graphics, recent game messages and errors; never names or ids), and a ready-made GitHub issue opens with everything filled in. The full report is also copied, and can be downloaded as a text file.
- **Web crew profile.** The web menu has *My crew profile*: your name, XP and crew pay stay on your device, and *Export profile file* / *Import profile file* move them to the Windows app.
### Fixed
- Importing a profile now also takes over its name, and asks before it replaces a profile that already has flights.

## 0.4.9.4 - 2026-12-27
### Fixed
- **5 min demo: smooth arrival.** The taxi-in scene now scrolls at the aircraft's real speed (the 5 min flight runs faster than the scene did), the old runway pavement is dropped and the stand is built well ahead, and the taxiway pavement is trimmed ahead of the stand. No more pavement-to-grass flip when parking.
- **5 min demo: faster taxi-in.** Quicker turn-off and taxi-in; the extra time goes to the flight, total stays 5:00. The 10 and 15 min flights are unchanged.
- **GSX stand type.** `FSDT_GSX_JETWAY` and `FSDT_GSX_STAIRS` mean 1 = the gate has one, 2 = none, 4 = moving, 5 = connected. The game now reads them that way, and the jetway / stairs stand is chosen from them.

## 0.4.9.3 - 2026-12-27
### Added
- Uses more GSX L:Vars (from the GSX 4.1.3 notes): `REPOSITIONING` (the scene re-anchors when GSX warps the aircraft), `DEICING_STEP`, `UNDERGROUND_REFUELING` and cargo per hold with train and trips. Small additions to the GSX service rows; nothing else changed.

## 0.4.9.2 - 2026-12-27
### Changed
- **GSX + FSUIPC monitor updated to 1.0.0** (developer mode). Built on the latest GSX documentation and FSUIPC: more GSX L:Vars with readable names (crew and pilots, cargo per hold, vehicle states, de-icing steps), the GSX Remote API with automatic handshake finder, a simulator registry, event feed, L:Var filter, and session / log export.

## 0.4.9.1 - 2026-12-27
### Fixed
- Release files are now named by the build exactly as `latest.yml` expects (`CabinCrew-Sim-Setup-<version>.exe`, `CabinCrew-Sim-<version>-portable.exe`), so a release can be uploaded as built.

## 0.4.9.0 - 2026-12-27
### Fixed
- **Update check could miss a new release.** The app compared the release tag to its own number literally, so a release named after the game number (0.4.8.0) looked older than the app number (0.4.400). Both spellings now mean the same version, the title of the release is checked too, and installed copies ask the updater first (which reads the update file) and fall back to the release list. F10 now also shows the latest release it found.

## 0.4.8.0 - 2026-12-27
### Added
- **Developer mode on demand.** The app is a Production build. To get support tools: Settings > App info > tap **Developer** seven times. A **Developer mode** switch then appears in App info to go back to production, and tapping seven times turns it on again. The web edition has no developer mode.
- **Fuller diagnostics.** The activity log now starts with a diagnostic block (graphics card and WebGL, CPU cores, RAM, screen, network, memory use, 3D quality and frame time, link mode, sim and demo-flight state, online-play state), records a performance line every 10 seconds, and logs connection and online-play events. Settings > Developer > Activity log: Download / Copy / Clear. Attach the file to a bug report.

## 0.4.7.0 - 2026-12-27
### Changed
- **Web edition, deeper cleanup.** The code for the local sim link, the GSX remote, the airport database and the location picker is removed from the web page, and the settings only list what the web edition can use (no sim, map, GSX, host or developer options).

## 0.4.6.0 - 2026-12-27
### Changed
- **The web edition is now truly basic.** The flight setup screen (SimBrief, sim connection, flight options), the map, the window menu and the GSX remote panel are no longer part of the web page at all, and the code that talks to SimBrief and to a local sim is removed. The web page only does what it is for: play a demo flight, or join another player's flight.

## 0.4.5.0 - 2026-12-27
### Changed
- **Demo flight lengths are now 5 / 10 / 15 minutes** (the 3 minute flight was too fast for the transitions). A saved 3 minute choice becomes 5.
- **Web edition: no flight setup.** After a flight, the report button is now "Back to menu" and leads to the web menu (join or demo). The flight setup, SimBrief and sim connection screens are not reachable on the web.

## 0.4.4.0 - 2026-12-27
### Changed
- **Update notice that always speaks up.** The desktop app now checks the project's releases itself, 6 seconds after start. If a newer version exists you always get a message: installed builds download it and offer "Restart now"; if the automatic update cannot work, or for the portable app, you get a button to the download page.
- **F10 = check for updates now**, with a clear answer ("You are up to date" or the error).
- Every check is written to `update.log` in the app's data folder (`%APPDATA%\CabinCrew Sim`).
- Note: copies older than 0.4.0.3 look at the wrong project and can never update; install a current version once by hand.

## 0.4.3.0 - 2026-12-27
### Fixed
- **Trees on the runway.** The forest seen on approach is no longer placed on the runway or its verge, so landing no longer shows trees sticking out of the tarmac (seen on phones, where the view is close to the runway).
- **Flat, washed-out grass on final.** Close to the ground the terrain lost its colour variation and looked like one flat green; it now keeps its patches and tones all the way down.

## 0.4.2.0 - 2026-12-27
### Added
- **Host decides what each crew member may do.** In the Share panel: "New crew can: work as crew and call services / only work as crew", plus a button per connected crew member to change it at any time. Crew-only members can still serve passengers, help and walk the cabin, but cannot call ground services or press the host's buttons. They see a "crew only" note and the service list is greyed out.
- **Flight status for the crew.** A crew member who joins another player's flight now sees speed and altitude in the top bar, and in the web edition also the status panel, the sim and GSX state and the SimBrief info.

## 0.4.1.0 - 2026-12-27
### Added
- **Demo flight length: 3, 5 or 15 minutes**, from pushback to arrival (the default is 5). Choose it on the web menu, in the demo panel, or in Settings. The short flights also run the pushback, taxi and roll legs faster, which were the longest part before.
### Changed
- Phones (web edition and the app in touch mode): lighter on the graphics. The 3D world starts at a light quality, the panels are solid instead of blurred glass, and if the frame rate is still low the game limits itself to 30 fps for an even picture.

## 0.4.0.3 - 2026-12-27
### Fixed
- Automatic updates looked for new versions in the wrong GitHub project, so they never found any. They now use the right one (`Trko0045/CabinCrew-Sim`). Anyone on 0.4.0.1 or 0.4.0.2 has to install this version by hand once; after that updates come by themselves.

## 0.4.0.2 - 2026-12-27
### Changed
- The demo flight controls now sit at the bottom middle of the screen, and a new **✈ Demo** button in the top row (next to Crew, Follow and the sound button) opens and closes them. They close by themselves after you press "Fly the simulated flight". Same on the PC app and the web edition.

## 0.4.0.1 - 2026-12-27
### Fixed
- The Windows app showed "A JavaScript error occurred in the main process" on start (reading 'publish'). The update check no longer reads the build settings, which are not available inside the installed app.

## 0.4.0.0 - 2026-12-27
The version number restarts at 0.4.0.0 on the way to 1.0. Everything from the 0.3.0.2.0.x beta builds is included.
### Added
- Web edition `0.4.0.0.1.web`: join a flight with a code or play a demo, on any screen size.
- Automatic updates for the installed app; a notice with a download link for the portable app.
### Fixed
- Top buttons and side panels no longer cover each other on narrow windows.
- Phone: the joystick and action buttons step aside when a panel is open.
- Turning off "Satellite ground" no longer switches off the 3D world.

## 0.3.0.2.0.114.1.BETA - 2026-12-27
### Added
- Automatic updates. The installed app checks the project's Releases when it starts, downloads a newer version in the background and installs it when you close the game. The portable app shows a notice with a link to the download page.
### Changed
- The Windows app no longer opens the developer tools.

## 0.3.0.2.0.114.BETA - 2026-12-27
### Fixed
- Phone: with the side panels open (the ☰ button), the joystick and action buttons were drawn on top of them. They now step aside while a panel is open, and the panels start below the top bar.

## 0.3.0.2.0.113.BETA - 2026-12-27
### Fixed
- On a narrower window the top buttons (Map, Ground, Follow, Fit, sound, menu) wrapped to a second line and were hidden behind the side panels and the boarding prompt. The panels now start below the top bar, so every button stays visible.
### Changed
- README pictures: different sizes and side-by-side layouts instead of all the same size.

## 0.3.0.2.0.112.BETA - 2026-12-27
### Fixed
- Turning off "Satellite ground" in Settings also switched off the 3D world. The 3D world no longer depends on that switch.

## 0.3.0.2.0.111.BETA - 2026-12-27
### Added
- **Web edition** (`/play`, version `0.3.0.2.0.111.01.BETA`): runs in the browser on any screen size. A simple menu with two choices, join a flight with a code or play a demo flight. No sim link, map, flight setup or hosting.
### Fixed
- On a slower computer the automatic performance mode could switch the ground off, which blanked the 3D world. It now leaves the 3D world alone and the world lowers its own detail.

## 0.3.0.2.0.110.BETA - 2026-12-26
### Changed
- The runway now comes into view during the descent and slides in from ahead, instead of appearing at the moment of landing. After take-off it slides away behind you.
- Live sim link: the real runway is looked up in the airport database (OurAirports) and tracked, so it slides in on final and sits exactly under the aircraft on departure. Needs the airport data to have been downloaded once (it downloads by itself the first time the map is used).
- Taxi-in: the runway no longer slides sideways. The pavement simply ends ahead and the taxiway carries on from there, so the view never jumps.
- Same lighting on the ground and in the air, so there is no brightness change at lift-off or touchdown.
### Fixed
- Frame spikes while rolling and at low altitude: the game copied the whole picture every frame for a dissolve that the 3D world no longer needs.
- Town lights at night showed as lit squares; they are now small points.
- Rubber streaks on the runway looked like stripes.

## 0.3.0.2.0.109.BETA - 2026-12-26
### Fixed
- Terminal lights: the lit office windows were hidden inside the building and the canopy bulbs sat inside the roof. Both now show at night, and the skylights glow warm.
- Shimmer on the terminal: the glass front and the building body shared a face and flickered. They no longer overlap.
- Shimmering streaks on the car park and other asphalt at a distance.
- The terminal roof was too bright and blue at night.

## 0.3.0.2.0.108.BETA - 2026-12-26
### Changed
- Flight setup, Settings, How to play and the pause menu now use the same look as the main menu: flat dark panels, letter-spaced underline tabs and the blue accent.
- How to play is now three tabs: Controls, Your job and Tips.

## 0.3.0.2.0.107.BETA - 2026-12-26
### Changed
- New pause menu: big Resume button, four tiles (Settings, Controls, Flight setup, Save to file) and a separate row for Main menu and End flight.

## 0.3.0.2.0.106.BETA - 2026-12-26
### Changed
- Flight setup is less overwhelming: SimBrief import comes first, saved flights and layout editor are folded away, and the last step starts with a big **Start cabin game** button next to **Demo mode**. The simulator connection and cabin crew options are folded under it.
- Settings rows are quieter: descriptions show as one line and expand when you hover.
- How to play shows the controls as key cards.

## 0.3.0.2.0.105.BETA - 2026-12-26
### Fixed
- The ground flowed the wrong way in the air, so the plane looked like it was flying backwards in cruise.
### Changed
- The world no longer zooms out dramatically on the climb, so climbing reads as flying forward over the land.
- No dissolve between the ground and air scenes with the 3D world on. On landing the air terrain stays for a few seconds while the runway scene fades in.
- Fixed a flat-ground bug at the lowest altitudes that could paint the ground as water at lift-off.

## 0.3.0.2.0.104.BETA - 2026-12-26
### Added
- New flying scene in 3D: procedural hills and mountains with sun shadows, lakes, forests of real 3D trees, field patterns that blend smooth with height, soft clouds with moving cloud shadows. The world is generated, so it never repeats.
- The take-off scene is now the same world as the ground, with no switch at lift-off.

## 0.3.0.2.0.103.BETA - 2026-12-26
### Fixed
- The original hand-made aircraft and vehicle sprites are back in the outside world; the 3D versions only cast shadows.
- Shimmering textures on the taxiways and the terminal building.

## 0.3.0.2.0.102.BETA - 2026-12-26
### Added
- 3D outside world (apron, terminal, taxiways, runway): PBR materials, procedural models, instancing, sun and moon shadow maps, bloom and colour grading, emissive night lighting, particles (tyre smoke at touchdown, dust). Quality adapts to your frame rate.
- Settings: **3D world** on/off and **3D quality** (Auto, High, Medium, Low). Falls back to the classic 2D world if WebGL2 is missing.
- Clean on/off transitions between gate, taxi, runway and air.

## 0.3.0.2.0.101.BETA - 2026-12-26
### Added
- Phone edition (the PC number with `.01` added): offline game and online crew, no sim links, options behind tabs.
- Two lamp posts on the parking stands, lit at night like at the gate.
### Changed
- Passengers walk to the closest toilet.
- Removed the "saved in browser" text from the menus.

## 0.3.0.2.0.100.BETA
- Base for the changes above.

## Earlier versions
Builds before 0.3.0.2.0.100 are not listed here.
