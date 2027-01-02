# Changelog

All notable changes to CabinCrew Sim. Newest first.
Version numbers look like `0.4.0.0`. The web edition adds `.1.web`, for example `0.4.0.0.1.web`. Earlier beta builds were numbered `0.3.0.2.0.x.BETA`.

## 0.9.8.175

- Fix: the checksum list (SHA256SUMS.txt) now also lists the game files themselves (the PC and web html), so "Verify this app" can confirm your copy instead of saying that no checksum is published.
- ATC areas now follow the real boundaries, like the big radar sites: approach and departure areas come from the SimAware TRACON Project (CC BY-SA 4.0), centre sectors from the VATSpy data. Where an airport has no boundary of its own, a thin ring shows the radio range that the controller reports, instead of a made-up size.
- Approach areas show their own short name (for example S46) and only appear from zoom 5, so the big map stays clear.
- Fix (game and web map): the VATSIM and IVAO controller layer is readable now. Each airport is one small marker with its ICAO code and a coloured bar for every open position (Delivery, Ground, Tower, Approach and so on), like the big radar sites. The huge overlapping range circles are gone.
- Centre sectors are drawn as soft outlines with one plain label each. Labels never overlap, and small airports show up as you zoom in.
- Aircraft icons get smaller when zoomed out, so busy areas stay clear.
- Pressing an airport lists all its open positions with their frequencies.
- Fix (game): on the Location page the map panels (layers, filters, weather, networks) now end above the place strip, so the last options in the list can be reached.

## 0.9.8.171
- **Full-screen in-game map.** The in-game Map button and M key now open the live map full screen instead of the small picture-in-picture map. It uses the same top bar, button rail, panels and Settings page as the website map, showing your own aircraft, route and trail. Follow keeps your aircraft in view. Back to game or Esc returns to the game.
- **New map appearance controls.** The moon and sun buttons switch the entire map interface between dark and light, including the map style and surrounding panels. Changing the base map no longer changes the interface appearance. The selected appearance and map choice are remembered on the device.
- **Location page redesigned.** The Location page on the main menu now uses the full-screen map, with a slim place picker along the bottom for airport codes, last landed and load me here.
- **Live map redesigned (game and website).** New top bar with search, dark/light appearance controls, Discord, guide and Settings. A left-side button rail provides quick access to Filters, Map layers, Weather and Networks. A bottom bar shows live counts and Map last update (UTC). The plane card is positioned on the right.
- **Full Settings page for the live map.** Settings are organised into Interface, Filters, Layers and weather, Networks and ATC, Aircraft, Save and reset, with a search function. Every setting is defined once; the old duplicate gear panel and side panel have been removed.
- **Base map selection.** Available maps include Satellite, Topographic, Streets, Voyager, Light, Dark and OpenStreetMap in the app, with supported options in the website map. New Protomaps vector maps include Light, Dark, White, Grayscale and Black. They load only when selected and fall back to the Dark map if the map library cannot load. Project-specific public keys are used for the app and website.
- **Fixed map tile API errors.** Dark and Light maps no longer depend on CARTO tiles requiring an API key. They now use Esri's free grey maps. Voyager has been removed; old saved Voyager choices open Streets instead. Satellite, Topographic, Streets and OpenStreetMap remain unchanged. The fix also applies to the game, website and airline crew map.
- **Map settings remembered.** Map choices and interface appearance are saved on the device and on the website.
- **ATC station colours.** Every station type has its own configurable colour under Settings → Networks and ATC → Station colours: Delivery, Ground, Tower, Approach, Departure, Centre, FSS and ATIS. Reset marker colours also resets these colours.
- **Location fallback.** If the online map cannot load because there is no internet connection, the game keeps using its simple built-in chart map.
- **Aircraft and network filters.** The map supports place names, radar opacity and filters for hiding aircraft on the ground, showing only flights with a plan, showing pilots looking for crew and searching.
- **Aircraft cards on the live map.** Clicking any aircraft, CabinCrew aircraft, friend, VATSIM aircraft or IVAO aircraft opens a card showing pilot, progress, speed, altitude, heading, squawk, livery and flight plan, with Track, Focus and Route buttons.
- **Improved external network aircraft movement.** Aircraft no longer fly back and forth. Their position is calculated from their last real position, heading and ground speed. Repeated feed positions no longer restart the movement clock, and newer positions never move an aircraft backwards. The fix also applies to the website map and CabinCrew aircraft.
- **Crew map.** Each airline has a live map showing its pilots who are currently flying and sharing their flights. Requires the new database function `air_live`. Run the supplied SQL file once.

- **Modern in-game interface.** The game screen now uses the same clean, modern visual style as the live map and Settings, with flat dark panels, calmer buttons and soft borders.
- **New tool-button rail.** The pause button is positioned on the left of the top bar. A small arrow next to it slides the tool buttons in and out from left to right. The buttons are Share, Demo, Crew, Map, Terrain, Camera, Fit and Sound. The expanded or folded state is remembered.
- **Custom line icons.** The game buttons and panels now use our own line icons instead of emoji, including pause, tools, share, demo, crew, map, ground, camera, fit, sound, seatbelt, bank and link.
- **Improved panel scrolling.** The right column, containing ground services and announcements, now scrolls like the left column. Both columns fit smaller screens and follow the top bar when it wraps.

- **Airline suite reorganised (game and web).** The front page is now a lobby with two tabs: Airlines and Rankings. Your airlines are pinned at the top with Open panel. The airline directory includes search and Join or Apply options. Opening an airline shows its suite: Overview, Jobs, Roster, Crew, Fleet, Routes, Rules and Crew map, with ← All airlines to return to the directory.
- **Airline rankings.** Rankings use a table like the player leaderboard, showing medals for the top three, airline, type, pilots, trips and revenue. Your airlines are highlighted. Rankings also support comparing airlines by position, most trips or most revenue, across all time or this week.
- **Crew map database support.** The `air_live` database function provides the live airline crew map. Run the SQL file once.

- **One item per pack.** All Create pack buttons in the designers have been removed. Studio → Packs → Create a pack… is the only way to create a pack. Select one item: a seat plan, cabin, paint scheme, airline brand, aircraft, whole plane or sound pack. A whole plane includes its aircraft and all seat plans, cabins and paints made for it. Seat plans can be packed separately from cabins.
- **Aircraft and add-ons.** A plane is one item. Its seat plans, cabins and paints are add-ons made for that plane.
- **Required pack information.** Every pack requires a title and description. Descriptions must contain at least 10 characters. This requirement applies in the game, on the website and in the database.
- **Marketplace publishing.** Packs are published only through the Marketplace website, where an admin reviews them before approval.
- **Studio Packs.** Studio → Installed has been replaced by Studio → Packs. My packs appear above subscribed packs and support rename, Publish pack, save as file and delete.
- **Sound packs use Discord links.** Sound packs contain links rather than uploaded sound files. Each sound is a link to a Discord attachment. The server accepts only Discord attachment links, and an admin opens every link before approving a pack. When subscribed, the game downloads and saves the sounds on the device. Your own recordings always play first. Unsubscribing removes downloaded pack sounds.
- **One ZIP link per sound pack.** Sound packs use exactly one Discord ZIP link. The game downloads and unpacks it when you subscribe. Sound files must be named after their slots, with `-da` or `-pl` added for other languages.
- **Sound pack creation guidance.** The pack picker explains how to create the required Discord post.
- **Marketplace subscriptions and previews.** The game and website support Subscribe and Unsubscribe, display pack contents (for example, "2 paints · 3 sounds"), filter by contents and show paint previews on pack cards. The admin review page lists every sound link with an open button.
- **Marketplace SQL update.** Run the new setup SQL once to update the Marketplace table. Marketplace previews no longer carry hand-painted artwork. Re-run the setup SQL once for this change.

- **Modular aircraft profiles.** The side view of aircraft made in the aircraft builder is calculated from each aircraft's own length, width, wing and engine choices. Every custom aircraft receives a fitting fuselage, nose, tail cone, fin, landing gear and winglets.
- **Aircraft side profiles redrawn.** The Paint editor and Marketplace previews now show proper side profiles for each aircraft family instead of one generic shape. Supported families include A320, 737 and 737 MAX, A220, E-Jets, CRJ with rear engines and T-tail, ATR 72 and Dash 8 Q400 with high wing, propellers and T-tail, 787, A350, 777, 747 with upper-deck hump, A330 and A340.
- **Realistic aircraft proportions.** Each profile uses the real aircraft type's length, fuselage diameter and fin height, with details including nose droop, upswept tail cone, cockpit windows, passenger doors, cargo doors, belly fairing, winglets or raked tips, engine nacelles and landing gear. Livery colours for the top, band, tail, belly, wing, engine and pattern remain supported.
- **Original aircraft drawings.** These are original drawings made for the game, not copies of third-party blueprints.
- **Engine placement improved.** Engines on the side view now sit like they do on real aircraft, under the wing on a pylon. The nacelle extends well ahead of the wing's leading edge and stays clear of the ground.
- **New engine configuration.** The aircraft builder supports two jet engines above the wings, drawn on pylons over the wings in both side and top views.
- **2D hand painting.** The Paint editor has a Paint mode on the side view. Paint freely or lock painting to the fuselage, tail, wings or engines. Includes eraser, undo and clear. Paint is stored as small strokes and included in saved schemes and packs. 3D painting has been dropped.

- **Smaller web build.** The live-map interface and paint editor are no longer included in the web file, reducing its size by approximately 60 KB. The website still supports joining a flight, playing the demo and displaying your crew profile.

- **Documentation updated.** New guide sections cover the game screen, flat panels, scrolling side columns, the pause button and sliding tool buttons, the full-screen in-game map, the Location tile, updated map settings, ATC station colours and how shared flights handle incoming messages.
- **Real game screenshots.** Documentation pictures now show the live map on the Location and Settings pages using real game screens. The main menu picture uses a real map tile and a generic profile. No real player names or bank figures appear.
- **Screenshots and flight GIF updated.** All pictures and the flight GIF were recaptured from this version, including main menu, flight setup, aircraft, seats, settings, cabin designer, paint, airline brand, Marketplace, gate, take-off, climb, approach, landing and night. New pictures also show the tool buttons open and folded away.
- **Danish and Polish translations.** Missing live-map Settings text, station colour labels, paint editor text, Marketplace messages, bank hints and other smaller items have been translated. Every screen was checked for untranslated sentences. Only names, codes and international terms remain in English.

- **Second security pass on multiplayer communication.** Every message between the host and a crew member is size-capped, rate-limited and checked field by field. Flooding guests are ignored. Prototype keys (`__proto__`, `constructor`, `prototype`) are stripped, and fields such as names, IDs, positions and item names are validated.
- **Consistent input validation.** The same cleanup and validation apply to information sent from the host to guests, saved session files, profile files and pasted invite codes. Session files, profile files and invite codes also have size limits.
- **Safer shared GSX Remote.** Pages received by guests from the host now run inside a sandboxed frame and cannot access the game, its saved data or the desktop app.
- **Code cleanup.** Removed five unused pieces of code: an old window-list builder, a map card helper, two leftover variables and an unused list.



## 0.9.8.151
- Live map, other networks (VATSIM, IVAO): the pilot lists are read every 10 seconds instead of 20, and the planes glide along their heading at their ground speed between updates (about once a second), in the game and on the website's live map page. The website map also reads the networks every 10 seconds now.

## 0.9.8.150
- Documentation brought up to date: README, roadmap (hiring, rosters, route planner, touchdown telemetry and the Discord details are now listed as ready), privacy notes (what the Full Discord status sends), security notes (GSX tunnel limits, two-airline limit), and the guide pages (Discord status, live map, web edition).
- The live map page on the website now reads CabinCrew flights every 5 seconds instead of 10.

## 0.9.8.149
- Live map: planes are updated about every 4-5 seconds instead of 8-10 (pilots send their position every 4 s, the map reads every 5 s) and glide smoothly between updates along their heading at their ground speed, instead of jumping. Markers are kept between updates (no flicker, open popups stay open). Friend list and pilot names are refreshed less often to keep the database load small.
- Translations (Danish, Polish): fixed a wrong entry that showed "No recording yet" as "Oplæsningsstemme"/"Głos lektora", filled an empty entry, removed 41 duplicate entries, translated the side and gust parts of the wind lines (for example "from the left", "gusts"), and added the missing texts (Rookie, Build, Back to the flight, Stops the session for good and more).
- Security: the GSX Remote tunnel (host side) now rejects paths with control characters, spaces or backslashes, limits path and body size, forwards only content-type and accept headers, and allows at most 8 open sockets per host; the page inside the tunnel only accepts messages from the game window. Crew counters are forced to numbers before they are shown.
- Web edition slimmed to the bare minimum (join and play with the Windows host, demo flight, crew profile, bug report, language): simulator adapters, logbook, landing recorder, fleet manager, airline suite, taxi overlay and connection tools are no longer in the web page (about 200 kB smaller). Airlines are on the website's Airlines page.
- Discord status (full mode): the card now shows the flight phase (At gate, Climbing, Cruise...) and the hover text lists aircraft, registration, passengers, alternate, crew and route. Needs the new Windows app build.
- **Career → Routes:** the three add-route boxes (by hand, route planner, SimBrief) are now one card with a drop-down, and the choice is remembered.
- **Plan in SimBrief now loads back.** After you press Plan in SimBrief and come back to the game, the plan you just made is fetched and added to the route book by itself (it waits for a plan newer than the click). Needs your SimBrief username under From SimBrief.
- **Fix: the 2-airline limit could be beaten** by sending several join, accept or create requests at the same moment (a test got 7 airlines). The database now enforces the limit where the membership is written, one pilot at a time. Needs the new SQL file.
- Stress tested: parallel joins/accepts/creates, wrong secrets, other airlines' applications and roster entries, hostile text in names and notes, and 400 roster rows / 150 applications / 100 search results in the game. Nothing else found.
- The roster only clears old duties when there are any (fewer database writes).
- **Hiring.** The owner picks how pilots join (Crew tab → Hiring): open, by application, or invitation only. Pilots apply with a short message and managers accept or decline; managers can invite friends. Invitations and your own applications are listed at the top of Rankings. Still at most 2 airlines per account.
- **Duty roster.** A new Roster tab: managers, dispatchers and chief pilots give pilots duty days (date, flight, route, departure). Every pilot sees the next duty and can start it with Fly this.
- **Route planner.** Career → Routes: two airports and an aircraft give distance, block time and a fuel estimate (trip, taxi, contingency, alternate, reserve) drawn on the map. A rough guide; SimBrief makes the real plan.
- Needs the new SQL file (run it once in Supabase). The airlines website has the same hiring and roster screens.
- **Advanced touchdown telemetry.** Each recorded landing now also stores the pitch, bank and indicated airspeed (IAS) at touchdown, for MSFS (FSUIPC) and X-Plane. They show in the Logbook's landing list and in the CSV export. Older landings simply have no values.
- **Airlines: search and stats.** Search every airline by name or code and see its crew numbers (pilots, trips, revenue), in the game and on the airlines website.
- **Pinned airlines.** The airlines you are in sit at the top of the list with an **Open panel** button that opens that airline's own panel (crew, fleet, routes, jobs, rules).
- **Two airlines per account.** You can join any airline, but an account can be in at most 2 (owned or joined). Needs the new SQL file (run it once in Supabase).
- Career → Routes and Logbook: a **Show all on map** button (on by default). Switch it off to clear the map, then use **Show on map** on each route to draw only the ones you pick.
- The import panel in the Logbook can be minimized (remembered).
- Clicking a route line on the map no longer shows an orange selection box.
- Web edition: the title screen no longer has the Airlines and Docs buttons (airlines live on the website).
- **Fixes the "HTTP 405" on Airlines, friends and other signed-in screens.** The database recorded "last seen" while checking your sign-in, but the server runs read-only calls in a read-only mode, so every signed-in read failed. Those calls are now normal (writing) calls. **Run the new SQL file once** to apply it; the game itself did not need changing.
- The SQL file has a new check line, "read-only safe (no 405)", that must say ok.

## 0.9.8.139
- Housekeeping for the public repository: the database admin notes are kept in the private package only, and the changelog no longer names internal database functions or private file paths.
- Windows app: the Pilot tools pop-out now opens as its own normal window (it was always refused before, which showed "the browser blocked the pop-out window"). In a web browser you still need to allow pop-ups for the page.
- The connection test moved from App info to the Developer tab (Settings → Developer, visible when developer mode is on).
- Connection test now also tries the calls the Airlines page makes (my_airlines, profile_claim, sb_has, air_perms, friend_list) with harmless dummy values and shows the status of each, to find which one answers with an error.
- Verify this app: GitHub releases tagged with the Windows app number (for example v0.9.935) are now understood as game version 0.9.8.135, so the app no longer says a newer version exists when you are up to date. It reads the version from the release's file names or title first, then from the tag.
- The same "retry without the version header on HTTP 405" safety net now also covers the online airlines, marketplace and map pages and the web edition's sign-in.
- Pause menu: the profile chip at the top right opens your friends list and requests (with a Back button).
- Online network: if the server answers HTTP 405 (or blocks the request) because of the version header, the app retries without it and keeps working. Other errors now say which request failed.
- New Settings → App info → Connection test: tries the same public request with and without the version header and shows the status of each, so a connection problem can be pinned down.
- Pilot tools: when the browser blocks the pop-out window the message shows once (it used to pile up on every click), and the checklist rows are laid out properly again (box beside the text, left aligned). The panel is no longer see-through.

## 0.9.8.132
- Settings tidied: every section appears once and in a sensible order (General: Interface, Sound, Simulator, Discord; Multiplayer: Shared flights, Online network, Live map; Graphics: 3D world, Quality, Scale). The duplicate "On-screen panels" row in General is gone; the Windows page has them.
- Live map layers and ATC channels have their own section under Multiplayer.
- Pause menu now looks like the main menu: brand, tabs, fullscreen button and your profile chip at the top right, and picture tiles (Resume shows the blurred game, Main menu, End flight at the gate, Save to file).
- The save-file picture is also used on the Load session file tile.
- Security check of every database function: sign-in and permission checks, locked tables, fixed search paths. One fix: the codes used to link the game to Discord are now made with cryptographically random bytes.
- Old versions stay turned away once the lock is switched on (now from 0.9.8.131).
(Builds .128 and .129 were never published; everything from them is included here.)
- **SimBrief is the base planning tool.** Flight setup, the Career route book and the airline jobs and routes all have **Plan in SimBrief**; airline jobs and routes (game and website) can be **filled from your latest SimBrief plan**, or typed in yourself. **An airline needs a SimBrief account**: to create, join or take jobs you save your SimBrief username or Pilot ID first (checked against SimBrief; stored on your profile, visible only to you).
- **Settings → App info → Verify with GitHub**: compares this copy with the newest GitHub release and the published SHA-256 checksum (`SHA256SUMS.txt`).
- **Older versions are turned away** by the online network (switch in the database, see `SQL-COMMANDS.md`). The game and website send their version with every request.
- **Privacy:** accounts unused for a year are deleted online (nothing on your PC is touched); no unverified accounts are kept.
- Career: the Routes page no longer needs a visit to the Logbook before it shows routes, and the two maps no longer share state.
- **Pause menu rebuilt like the main menu**: tabs (Game, Flight setup, Pilot tools, Controls, Options – which opens the main Settings), no emoji and no side toggles. The on-screen panel switches moved to Settings → General ("On-screen panels"); "Plane vs ground squash" is now in Settings → Graphics.
- Danish and Polish: a full pass over old and new screens (about 330 texts added); web pages are English only.
- Database: new `sb_set/sb_has/sb_get`, `check_build`, `purge_inactive`.
- **Airlines on the web** (`/airlines/`): run an airline from a phone or browser with your Discord account: overview, job board, crew with roles and positions, fleet, routes (with distance and flight-time estimates and "Plan in SimBrief"), shared money rules, and find / create / join airlines. Works with the same data as the game.
- Server: the airline functions also accept the website's Discord sign-in (no game secret needed); new `web_me` and `web_start` (a profile can now be created from the website, with the human check when it is on).

## 0.9.8.127
- **Human check (hCaptcha)** before creating or linking an online account, before deleting it and before publishing a Marketplace pack. It runs on the website pages; the server only accepts these actions with a one-time pass from the check. It ships switched off until the keys are set up (steps in the private package, `tools/edge/README.md`).
- The in-game "Delete my online data" button now opens the website Account page, where the check runs.
- Wrong link codes are limited to 10 per 10 minutes per account.
- Privacy and security pages describe hCaptcha.
- **Security check-up.** Windows app: runs sandboxed; only https/http links are ever opened in your browser; every permission request except full screen and copy is refused; its system calls are only answered for the game's own page; the update link is checked before it opens.
- Content Security Policy added to the game page (PC and web) and to the website: no plug-ins, no base-tag or form tricks, scripts only from the game and its three library hosts.
- Profile statistics are escaped before they are drawn.
- Website: security notes in SECURITY.md updated.

## 0.9.8.125
- **Phones:** the website no longer renders wider than the screen. The live-map frame on the home page now fits the phone, and the top links on the docs pages wrap instead of pushing the page wider. Tables and code blocks scroll inside the page.

## 0.9.8.124
- Code check-up: no unused functions, settings or dangling element ids found; nothing removed.
- Docs: new "Map settings" note describing the single settings panel on both live maps.

## 0.9.8.123
- **Live map in the app:** one settings panel instead of two. The ⚙ button opens and closes it, and it remembers whether you left it open. Show/hide switches, ATC channels and colours are all in it, and the ATC channel boxes line up properly.

## 0.9.8.122
- **Routes:** click any plane on the live map (web and app) and its route is drawn: flown part solid, the rest dashed, origin and destination marked. Works for CabinCrew, VATSIM and IVAO.
- **ATC channels:** Delivery, Ground, Tower, Approach, Departure, Centre, FSS and ATIS can each be switched on or off, on the web map and in the app (Settings → Multiplayer → Online network). New switches for ATC and radio and for the route in Settings too.

## 0.9.8.121
- **Code clean-up:** removed three leftovers nothing used (an old fleet save function and two unused variables) and escaped the GSX variable names shown in Settings. Nothing else changed.

## 0.9.8.120
- **Marketplace:** the Account tab now shows your account id with a copy button, so you can add yourself as an admin to review packs.

## 0.9.8.119
- **No computer voice:** announcements now only play recordings. The Windows text-to-speech fallback is gone. With no recording, nothing plays.
- **Announcement language:** recordings can be added per language (English, Dansk, Polski). The game plays the one for your language and falls back to English when it is missing.

## 0.9.8.118
- **One menu:** the Windows button is gone. The ☰ button and Esc open one clean menu: game buttons on the left, what to show on screen on the right (including the new **Announcements** and **Top buttons** switches), and Resume / Close at the bottom.
- **No pause while connected:** when the game is linked to your simulator, shared with crew or live online, the menu opens on top and the game keeps running. Pause only applies to offline and demo flights.
- **Map button** (top bar) now cycles Map off, Dark, Terrain, Street, Satellite and Light.
- **Announcements** card right under Ground services: all cabin announcements, chime and stop, one click each.

## 0.9.8.117
- **Live map:** CabinCrew pilots who are logged in are always shown, with or without a SimBrief plan. The "filed flight plan" filter now only applies to VATSIM and IVAO traffic.
- **Map library:** the Kort map now tries two backup addresses and retries, so a slow first load no longer leaves the map blank until a restart.

## 0.9.8.115
- **Job board** (Airlines → Jobs, also on the web). Owner, managers and dispatchers post flights; pilots take them (up to 3 at once, lowest rank respected), fly them and mark them done. Managers can assign, edit and cancel jobs. Pay goes to the pilot's own account. In the game a finished simulator flight marks the job done by itself.
- **Positions with rights:** dispatcher (jobs, routes), operations (fleet, routes), HR (remove pilots) and chief pilot (jobs, remove pilots), set by the owner and managers on the Crew tab.
- **SimBrief everywhere it fits:** "Plan in SimBrief" on jobs, routes and aircraft opens the SimBrief dispatch page with airline, flight number, airports, aircraft and registration filled in; "Load my SimBrief plan" on a job brings that plan into Flight setup.
- **Needs the new SQL file** (adds positions, rights and jobs). Run `CabinCrewSim_supabase_setup.sql` once in Supabase again.

## 0.9.8.112
- **New main menu tab: Airlines.** Create or join airlines and run them from one place: Overview, Crew, Fleet, Routes, Rules and Rankings. The creator and the airline lists moved out of Career.
- **Crew and roles:** owner, manager and pilot. The owner makes managers; managers can remove pilots.
- **Fleet and routes are shared** through the online database (only the crew of an airline can read them; at most 100 aircraft and 200 routes). The old fleet page in Career is gone; a fleet saved on this device can be uploaded once.
- **Rules are shared:** owners and managers press "Share with the crew" and pilots get the prices automatically. Your own game's rules are now under Career → Game rules.
- **Also on the web.** The web edition has an Airlines button with the same tabs, so you can manage on the go (Discord sign-in; no menu, logo or uniform editing there).
- **Live maps:** ATC and radio now shows the area each station covers. VATSIM centres and FIRs use the real boundary shapes with their names; towers, grounds, approaches and others show a circle of their approximate range. The colour is green by default and can still be changed.
- **Needs the new SQL file:** run the updated `CabinCrewSim_supabase_setup.sql` once in Supabase (it adds the airline suite tables and functions).

## 0.9.8.107
- **Airline manager.** The fleet manager moved out of the main Career menu into Career → Airline manager (the old "Airline rules" page), next to the airline's rules. The page has two tabs, Rules and Fleet. Danish and Polish included.

## 0.9.8.106
Housekeeping release: no game changes. Ten unused screenshots removed from the guide, repository and builds re-synced.

## 0.9.8.105
Release candidate for the 0.9.x beta: everything built so far is in, documented and translated; the rest is on the roadmap.
- **Seat plan really is only classes, rows and pitch now.** (0.9.8.102 left the old passenger-type colours, the click-to-empty seats and the boarding-pass hover in the Studio; they are gone.) The cabin designer draws every seat in its class colour and no longer shows who is on board.
- **Flight setup.** The aircraft is picked on the Flight tab (taken from SimBrief, changeable by hand). The Cabin tab lists all seat plans and all cabins for it (standard, your own, pack cabins) and has the live "who sits where" map with kids, seniors, nervous flyers and VIPs. You choose which cabin the flight uses.
- **In-game How to play** now has Controls (with F6, F7, F8), Your job (with decks), Multiplayer, Editors and Tips tabs.
- **Settings guide** lists every tab of the Settings screen (General, Gameplay, Multiplayer, Graphics, World & maps, Sim & GSX, Windows, App info). The Playing guide has the full key list and the cabin mechanics.
- Danish and Polish for the new texts. Unused code removed. README, roadmap and all guide pages brought up to date.

## 0.9.8.102
- **Paint editor: pick the aircraft.** The same aircraft list as the plane editor. The side view is now built from the same shape data as the top view (length, wing position, engines, tail), so the two match. A scheme can be tied to one aircraft and then only shows on that aircraft in the 3D world, minimap, maps and live map.
- **Seat plan reworked.** It only sets classes (business, premium economy, economy), rows and pitch. The per-seat fill and passenger-type editing is gone from the Studio: who sits where is set in Pre-flight setup when you play. The cabin designer lost its Seats tool for the same reason.

## 0.9.8.101
- **Aircraft editor: copy from the library.** Pick any aircraft in the game and copy it into the form. A built-in aircraft is saved as a new aircraft with its own code; the original is never changed and always stays as the fallback.
- **Packs can no longer replace built-in aircraft.** A pack can only add new ones. Packs from older versions that tried to replace a built-in aircraft now skip that item.
- **Translations.** All of the new cabin designer, deck, stairs, aircraft editor, pack and online-error texts are now in Danish and Polish. A build step had silently left out part of the second language pack in earlier builds; that is fixed.
- **Web edition is smaller (about 1.1 MB instead of 2.5 MB).** It keeps only what cabin crew need: the editors and menu photos are gone and the sounds are lighter.
- Code clean-up and stricter checks on the text people can type into the editors.

## 0.9.8.1
- Online screens (airlines, friends, account) now say what really went wrong instead of "Network problem": not signed in, profile not confirmed, database missing a feature (old SQL), request refused, server timeout, or the server unreachable (for example a paused Supabase project).

## 0.9.8.0
- **Decks.** The cabin designer now has decks: a main deck plus up to two more (double or triple deck aircraft). Each deck has its own walkways, walls, galleys, toilets and crew seats, with a tab per deck. "+ Add a deck" sets one up with aisles, a galley, a toilet and stairs.
- **Stairs.** A new Stairs tool draws a stairwell that joins a deck with the deck above, shown at the same place on both. Passengers and crew take the stairs up and down (boarding, serving, toilets, deboarding). One stairwell can run through all three decks.
- You choose which rows of the seat plan sit on which deck. The seat plan itself still only sets rows, classes and pitch.
- In the game the upper decks are drawn below the main cabin and the camera follows people up and down.

## 0.9.7.3
- Cabin designer: "Floor" is now **Walkway** (and "Clear the whole floor" is "Open the whole inside").
- The seat plan now says what it is for: rows, classes and pitch only. Missions and passenger planning stay in Pre-flight setup.

## 0.9.7.2
- Cabin designer: floors and other things can be resized from any edge, including the bottom. A click just outside an edge now picks it up, the drag keeps working when the pointer leaves the canvas, and the box scrolls while you drag near its top or bottom.
- Fix: pulling the edge of a long floor (an aisle) could make it jump to a different place. Things are now anchored by their top edge.

## 0.9.7.1
- Fix: clicking a tool or button in the cabin designer (Wall, Floor, Remove...) no longer jumps the page back to the top. The scroll position stays where it was.

## 0.9.7.0
- Cabin designer: nothing is pre-made any more. On every aircraft the aisles and cross aisles open as plain floor you can select, move, resize or delete (including the cross aisle), and everything outside the floor is wall. "Clear the whole floor" starts from one open space.
- The old "Free fuselage: edit the walkways" button is gone; it is simply how every cabin opens now.
- Fix: floors were labelled "WC" in the designer.

## 0.9.6.0
- Cabin designer: **Free fuselage**. The dark area is now yours too. "Edit the walkways" turns the aisles and cross aisles into floor you can move, resize or delete. "Empty floor" opens the whole inside of the fuselage into one big floor to shape with walls, closets and corridors.
- Entrances: doors can be moved far along the fuselage (not just inside the cross aisle) and any width of opening is made by the floor and walls around it.
- Floors are drawn under the seats, and a floor or wall can now be as long as the whole cabin.
- Up to 80 things per cabin. "Back to the fixed aisles" returns to the standard walkways.

## 0.9.5.0
- Cabin designer: new **Floor** tool. Draw extra walking space (corridors, lobbies, ways round) anywhere in the cabin.
- Walls now really block the way. As soon as a cabin has a wall or extra floor, passengers and crew find their way with path finding instead of the fixed aisles. Seats under a wall are still removed.
- Toilet doors and queues follow the new walking space.

## 0.9.4.0
- Cabin designer without the grid. Draw galleys, toilets and walls anywhere in the cabin, at any size and position (half-unit precision), over the aisles too if you like. Select a thing to drag it, pull its edges or corners to resize it, nudge it with the arrow keys (Shift for bigger steps), or type exact numbers (left, from the nose, width, length) and change its type.
- Crew seats go anywhere the crew can reach (within a short step of an aisle or cross aisle), up to 12; drag to move, double-click to remove. Doors move freely along their cross aisle.
- Anything drawn over a seat removes that seat. A toilet's door is the nearest aisle. A red outline warns when the crew or passengers could not reach something from an aisle.
- Things follow the seat plan: items near the rear are measured from the rear, so changing the rows does not drag them across the cabin. Grid cabins from 0.9.2.0 and older are converted automatically.
- Not yet: free seat positions (seats still come from the aircraft's seat plan), rotation, and decks above or below.

## 0.9.3.0
- Livery everywhere you look down on the plane: the active paint scheme now colours the aircraft on the minimap, the vector map, the top-down cabin view (wings, engines, tail, and the fuselage edge) and a new from-above preview in the paint editor.
- Web live map and the in-game live map: CabinCrew Sim flights are drawn as a small top-down airliner in the pilot's own paint (upper fuselage, livery colour and pattern, tail and winglets, wings, engines), sized by aircraft type. Switch it off with "Show pilots' own livery". No database change: the paint was already sent.

## 0.9.2.0
- Cabin designer is now free-form. Drag galleys, toilets and walls of any size on a snap grid in the free areas (front bay, rear bay, rear wall); aisles always stay open. Put crew seats on any cell of the two cross aisles (up to 8). Move the two doors. Erase with the Erase tool.
- Toilets always face a cross aisle, so passengers can reach them. A cabin keeps at least one galley and one crew seat. Walls show in the game.
- Seat plans can only use what the aircraft provides: no more rows than it has and no more seats per block than it has. The built-in high-density plan now packs the same rows tighter instead of adding rows.
- Cabins from 0.9.0.0 and 0.9.1.0 are converted automatically. Packs and the Marketplace carry the new cabins.
- Next: decks above and below (double-deckers), and aircraft paint on the maps.

## 0.9.1.0
- Cabin designer: the Seats and Cabin tabs in Editors → Studio are now one tool. You see the real shell of the chosen aircraft and place things on it: galleys and toilets in a snap grid of bays (one per seat zone at the front and rear, plus the rear wall), crew seats on or off, and both doors moved along the cabin. Seats are filled or emptied by clicking them. The seat plan (classes, rows, pitch) sits under it.
- Crew seats follow the doors when you move them. Cabins saved with 0.9.0.0 still work.
- Cabins in packs and on the Marketplace now carry the door positions too.
- Next: aircraft paint on the minimap, the in-game live map and the web live map.

## 0.9.0.0
- Marketplace finished: publish seat plans, aircraft, paint, cabins and airline brands (logo and uniform) straight from the editors. Installed packs show "Installed · Remove".
- Editors: the Overview tab is gone (it lives on the roadmap now). Tabs are Studio, Audio and Marketplace.
- Friends and airlines are locked until you sign in with Discord and the account is confirmed. Locked tabs show "Needs an account" and nothing is sent to the database.
- Support link: a Ko-fi button in the app (Settings → Community) and at the bottom of every web page.
- Clean-up: unused code, styles and a dead feature table removed. Every setting is in use.
- Danish and Polish text added for the new screens (native-speaker review still welcome).
- Docs, README and all pictures retaken from this version. New pictures for the cabin editor, paint editor, airline brand and Marketplace.

## 0.8.0.3
- Verified accounts: online features (leaderboards, airlines, live map sharing, crew requests) need a Discord sign-in. Without sign-in you only get local play and basic leaderboards.
- One account works on one device at a time. Linking a new device moves the account.
- Live map: names are hidden when you are not signed in. Paint colours show on CabinCrew Sim flights.
- Web edition: sign in with Discord from the join screen to ask a pilot to join. Joining with a code still works without sign-in.
- Windows app: Play as cabin crew now matches the web edition (name, optional code, live map of pilots who want crew). The Online account row is on Settings → Multiplayer.
- Live map (web and in the game): a small ⚙ menu with marker colours and a button that hides all controls; a tiny ⚙ stays to bring them back. New "ATC and radio operators" layer: towers, ground, approach, centre and ATIS of the selected network (VATSIM, IVAO).
- Airline Rules → Logo & uniform (airlines only): your airline logo and the crew coat colour and hat, for you and the NPC crew.
- Studio → Cabin editor: galleys and toilets in five places per aircraft, and which crew seats exist. Cabins go in packs and on the Marketplace.
- Delete my data: in the game (Settings), on the web join screen and on the Marketplace Account tab.
- Marketplace page: Account tab with "Link a game" and delete.
- Server: run the new SQL file. Older game versions can no longer write online data.

## 0.8.0.2
- **Marketplace.** Editors → Marketplace lists seat plans, aircraft and paint schemes made by players; press Install. Publishing, rating and reporting are on the new Marketplace web page (sign in with Discord). New packs are reviewed first; three reports hide one. Needs the updated Supabase script (see MAINTAINERS).
- **Paint editor** (Studio → Paint): colours and a pattern for your own aircraft, seen in the 3D world (not in the cabin). Save, use, export, publish. Paint schemes are part of content packs.
- Packs can now hold paint schemes; the "My creations" export includes your schemes.

## 0.8.0.1
- **Fixed: the Editors tile picture did not show** in the main menu (a general tile rule hid it). It now shows the Editors logo scene.

## 0.8.0.0
- **Web edition: "Join a flight" opens the live map** of pilots who want crew. Your name and an optional flight code sit above the map; click a pilot, press "Ask to be crew", and when they accept you are connected. No tabs, no extra screens.
- **Editors tile:** the main menu tile now has a picture (the new Editors logo scene) instead of a plain colour.

## 0.7.9.0
- New **Editors logo** (plane, seat, wrench) on the Editors tile and page.
- Danish and Polish translations for the crew finder, "I want crew", automatic accept, the Discord row and the radar toggle (still worth a native-speaker check).

## 0.7.8.0
- **I want crew.** Pilots can switch on "I want crew" (off by default) and show as taking crew on the live map. New option "Accept crew requests automatically" (off by default).
- **Web edition: find a pilot who needs crew.** Press "Ask to join" on a pilot, and when the pilot accepts you are connected to their cabin with no code to type. The web edition stays cabin crew only: demo, join code, or find a pilot.
- **Live map:** new filter "Only pilots who want crew", and a link in the flight popup that opens the web edition with the request ready. The map can also be embedded (`?embed=1`).
- **Main page:** a live map view, a "New in the app" section and a new FAQ entry. Docs updated.
- **Code review:** the web finder uses the same checks as the rest of the app (text and number limits, ids and join codes validated, no HTML from the network).

## 0.7.7.0
- **Fixed: the web edition 0.7.6.0.1 did not start.** A piece of the pilot-tools pop-out page contained a style tag that the web build's style step matched by mistake, which cut a script in half. The tag is no longer written out in full, and the web build now checks that every script still parses and stops with an error if not.
- **Official Discord** (CabinCrew - Sim): link on the project page, README, docs, live map and in the game (Settings, next to Report a bug).

## 0.7.6.0
- **Live map much faster with networks on**: VATSIM and IVAO aircraft (thousands) are drawn on one canvas instead of one map marker each, and each network feed is downloaded at most every 20 seconds (typing in the search box or switching a filter no longer downloads anything). Applies to the web live map and the in-game map. Hidden tabs pause refreshing.
- **Web live map**: Esri Satellite is now the default map style, with place names on. Other styles stay in the list.
- **Weather radar button** on both maps (web live map and in-game map): latest rain and snow radar from RainViewer (free, no key). Off by default, refreshed every 10 minutes.
- **GSX + FSUIPC Monitor 1.2.1** is built into the game (link check, online services test, pop-out window).

## 0.7.5.0
- **Small database**: the online database now keeps only what the rankings and airlines need. All-time crew totals and airline totals are kept as one small row each; finished flights are kept 30 days (route line 7 days, stored with at most 150 points), crew scores per flight 14 days, tokens 2 days. Older installs are upgraded and their existing rankings are filled in once. Everything else stays on the player's PC. The script ends by showing the database size.

## 0.7.4.0
- **SimBrief in your profile**: enter your SimBrief username or Pilot ID once in Profile. Flight setup and Routes use it automatically (changing it in either place updates the other).
- **Code review for network and input safety**: one shared set of checks for everything that comes from outside. Plan files and SimBrief answers are cleaned and limited before use (flight number, airports, aircraft, route, coordinates); imported profile files are checked; simulator host and port are validated; every online request has a time limit, a size limit and only allows https (or your own computer); text from other players is cleaned and escaped where it is drawn; the web live map has a content security policy.
- **One SQL script** for the online network (`CabinCrewSim_supabase_setup.sql`, replaces setup, part 2 and part 3): cleans and limits every value on the server, checks routes, limits crew requests, tidies unfinished flights, hides private columns, and ends with a self-check. Tested twice in a row on PostgreSQL 16.

## 0.7.3.0
- **Live map on the web** (`/map` on the project site): everyone flying with the app who chose to show their flight, plus VATSIM and IVAO at the same time. Seven map styles (CARTO Voyager, Positron and Dark Matter, OpenStreetMap, Esri Streets, Topographic and Satellite) and an optional place-names overlay. Filters: only flights with a filed flight plan (on by default), hide aircraft on the ground, search by callsign or airport, show the route of a selected flight. Only what each pilot allows is shown.
- **Language**: Danish and Polish for the new screens (Career, Fleet, Logbook, Airline rules, Editors, Audio, Pilot tools, settings and more).

## 0.7.2.0
- **Fleet manager** (Career → Fleet, for airlines you own): each aircraft has a registration, type, name, seat plan, home base, status (active, maintenance, stored) and optional weights (OEW, MZFW, MTOW, MLW, fuel, passengers) for a custom SimBrief airframe. **Fly this** loads the aircraft and its seat plan into Flight setup. Import and export the fleet as a file. Saved on this device; sharing with the crew comes with airline management.

## 0.7.1.0
- **Pilot tools** (pause menu, or F7): checklists you can edit, import and export; a **wind calculator** that looks up the METAR (VATSIM or NOAA) and gives headwind and crosswind per runway; an **airport lookup** with live METAR; and a list for your own chart links. **Pop out** puts it in its own window.
- **Landing recorder**: every landing flown in a connected simulator is recorded (touchdown rate, peak G, speed, runway, bounces) in Career → Logbook, with CSV export.
- **Logbook**: add a flight by hand, and SimBrief plans are now archived with their route (fly again, export).

## 0.7.0.0
- **Taxi and apron overlay** (Settings → World & maps → Moving map, off by default): runways, taxiways with their letters, aprons, terminals, stands and holding points from OpenStreetMap, drawn on the moving map when you zoom in on an airport. Works for any airport OpenStreetMap has mapped, on the satellite map only or on all map styles. Data is cached on your device for 30 days. If an airport is not mapped or the free Overpass service cannot be reached, nothing is drawn and the game is unaffected.

## 0.6.9.0
- **Career → Logbook**: import your flight history from **SimToolkitPro, Volanta or Little Navmap** (CSV export). The flights fill a logbook and map, can be added to your route book, and never give XP or score or count on leaderboards. Stored on your device only. Showing them to friends is planned (needs accounts).
- **Flight setup → Cabin** now has an aircraft picker and seat plan cards for that aircraft: the standard plans, plans from installed packs and your own named plans. The aircraft from SimBrief is pre-selected and can be changed by hand; if SimBrief's aircraft is not in the library the step says so.
- You can save several **named seat plans** per aircraft (up to 12) from Editors → Studio → Seats; the old single "my layout" still works.
- The Cabin step has an **Edit seats and cabin** button that opens the Studio.

## 0.6.8.0
- **Routes** can now be added from **SimBrief**, the same way as in Flight setup: your latest plan (username or Pilot ID) or a plan file. Route, aircraft, passengers, gate, alternate, cruise level and block time come with it.
- **Save current flight setup** puts the flight you are setting up into the route book. **Fly this** now loads the whole saved route into Flight setup.

## 0.6.7.0
- The boarding ambient slot is now **Boarding music** (calm waiting music). It loops and plays together with the passenger chatter, each with its own on/off button and Stream Deck key.

## 0.6.6.0
- Built-in **passenger chatter** ambient sound (people talking), looped. It plays until you add your own recording in the audio panel.

## 0.6.5.0
- Added the **Terms of Service** and **Privacy Policy** (docs pages and `TERMS.md` / `PRIVACY.md` in the project), for the Discord application.

## 0.6.4.0
- **Airline rules** is now in pages instead of one long list: Money, Menu (Cold drinks, Hot drinks & bar, Meals, Snacks, Comfort items) and Luxury items.
- **Luxury (duty free) items** can be switched on or off and priced with a luxury price level.
- **Currency** per airline: EUR, USD, GBP, DKK, SEK, NOK, PLN, CHF, JPY, AUD or CAD (fixed approximate rates). Leaderboards always count in euro.
- All money settings (ticket price, profit, GSX conversion and dollar rate) moved from Settings to Airline rules.
- Pick which airline you manage (owner) to set its rules, or choose your own game.

## 0.6.3.0
- Editors has an **Overview** tab listing every editor and tool, what is ready or planned, and where it lives (Studio, Audio, or Career for airline features), with links that jump there.

## 0.6.2.0
- Editors reorganised: one **Studio** with tabs Seats, Cabin, Aircraft, Livery and Installed, next to Audio and the Marketplace. The aircraft builder and seat creator now live together.
- **Content packs** (`.ccpack.json`): install, switch on or off, remove and export. A pack can add aircraft and seat layouts, and can replace a built-in aircraft; removing it brings the original back.
- **Airline rules** (Career → Airline rules): menu, price level and profit share per airline, applied when a flight loads. Route network and catering belong to airlines, so they are no longer planned as editors.
- Cabin and Livery tabs are shown as planned.

## 0.6.1.0
- Discord status is now connected to the CabinCrew Sim Discord application.

## 0.6.0.0
- Discord status (Windows app): Full, Limited or Off. Full shows airline, route, crewed or auto crew and a menu status. Limited shows only airline and route while flying. Off by default.
- **Audio panel** (Editors → Audio, or F6 in the game): announcement buttons, boarding audio, seatbelt chime (built-in Airbus-style chime), ambient loops for boarding, chatter and ATC, volume, airline packs with your own recordings, and Mini mode.
- Keys for every audio action, for Stream Deck and other devices. System-wide in the Windows app. Keep-on-top option.
- Optional automatic cabin announcements (boarding, seatbelt, descent, arrival).
- New **Editors** tile in the main menu (not in the top bar) with Seat creator, Tools and Marketplace tabs. The aircraft library and the seat layout editor moved there from the flight setup, which now has three steps.
- **Aircraft builder** (Editors): make your own aircraft with a live preview, or import and export `.ccplane.json` files made outside the game. They appear in the aircraft library with a star.
- Marketplace tab is a locked placeholder: it needs accounts, which are planned first.
- Route planner: Flight setup shows the planned route on a map with distance and time. Career → Routes is a company route book (saved on this device) with a map and a Fly this button.
- Boarding pass loading screen with your airline's logo, or ours. One template; hover a seat in the seat creator to see its pass. Can be turned off in Options.
- Docs: setup guides for MSFS 2020, X-Plane 12, SimBrief and Discord, plus a page on accounts and supporter plans.

## 0.5.1.0
- Profile tab reworked to the same full-width layout as Career: identity header with logo, rank and progress bar, then identity/data and appearance side by side.

## 0.5.0.0 - 2026-12-27
### Added
- **X-Plane 12 support (experimental).** Choose the simulator in Settings -> General. It uses X-Plane's built-in web API (12.1.1 or newer), so there is nothing to install. Not tested against a real X-Plane yet. GSX stays MSFS only.
- **Shared airline accounts.** When you fly for an airline, the trip result (also a loss) goes to the airline's account instead of your own, as if the airline were the player. Needs the third Supabase setup script.
- **Documentation site** under Docs: requirements (FSUIPC 7 is needed for MSFS), simulators, playing, ranks, online network, airlines and friends, settings, tools, troubleshooting, all features and the roadmap. The web edition menu links to it.
### Changed
- Simulator adapters are now a small registry, so more simulators can be added in one place.
- A feature registry lists what is ready, experimental or planned.
- Cleaned out about 25 unused functions and constants.
- READMEs and roadmap updated.

## 0.4.14.0 - 2026-12-27
### Added
- **Ranks.** Your total XP now gives you a rank, from Newbie up to Crossfield. It shows on your badge and in Career, with a progress bar to the next rank. Levels (item unlocks) stay as they were.
- **Career reworked:** rank progress, personal stats, the airlines you are in with their latest flights, and your last flights. Click a flight to see its route on the map. A Ranks & scoring tab lists all ranks and what earns XP. The same is on the [docs page](https://github.com/Trko0045/CabinCrew-Sim) under docs/ranks.
### Changed
- Coming soon is gone from the top menu. Cargo is shown in Play.

## 0.4.13.1 - 2026-12-27
### Changed
- The Resume flight tile is gone from the main menu. Resume and Load session now live only in the Play section.

## 0.4.13.0 - 2026-12-27
### Changed
- **Hub reworked.** Profile now holds your profile and look, the online leaderboard and recent flights. Career holds your stats, airline account and history, plus your airlines and the airline rankings. Click your player badge at the top right to open Friends.
- **One map.** The Location tile opens a single satellite map where you pick your start location and see live flights (CabinCrew, VATSIM, IVAO, friends in gold).
- **Play** is split into Passenger and Cargo. Cargo is marked as coming later, and a new Coming soon tab shows cargo planes. Load session now only appears in Play.
- Friends and airlines ask you to switch on the online network first. Nothing is sent before that.
- New proprietary license text.
### Fixed
- F8 opened the GitHub bug page in two tabs. It now opens one.
### Removed
- F9 and the separate online window.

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
