# Roadmap

Ideas that are **possible but not built**. Nothing here is a promise or has a date.
If you use the app and want one of these, say so by opening a [feature request](../../issues/new?template=feature_request.yml) or adding a thumbs-up to an existing one. What people ask for most gets built first.

Already shipped is in the [changelog](CHANGELOG.md).

## Ideas

### Seasons in the 3D world
The outside world changes with the time of year, using the date of the flight and the hemisphere of the airport.
- Spring: fresh green, blossom, wet ground
- Summer: strong green, dry fields, long days
- Autumn: orange and brown trees and fields
- Winter: bare trees, snow on fields and roofs, snow banks at the runway, shorter days

Status: not started.

### Other flight sims
Today the sim link is made for **MSFS 2020 with FSUIPC 7** (required for MSFS), with **X-Plane 12** as an experimental second option.

| Sim | Idea | Status |
| --- | --- | --- |
| MSFS 2024 | Should work the same way through FSUIPC 7. Needs testing. | Not tested |
| X-Plane | Built-in web API link (X-Plane 12.1.1+) | Experimental (0.5.0), needs real-world testing |
| Prepar3D / FSX | Depends on whether their FSUIPC version offers the same connection | Not checked |

The cabin, the 3D world and the web edition do not depend on the sim. Only boarding that follows GSX and a few MSFS-specific values would need their own mapping on another sim.

### More of the world
- Weather in the 3D world (rain, fog, cloud cover from the real weather)
- Real airport layouts for the biggest airports

### The web edition
- Install it to the home screen and play offline
- A short intro for first-time players

## Cargo flights (planned)
- Cargo airlines will share one airline account, the same as passenger airlines.
- A Cargo mode next to Passenger in the Play section: cargo planes, loading the hold, weight and balance, and delivering on time.
- It is shown as "Coming soon" in the app until it is ready.

## X-Plane support (experimental, shipped in 0.5.0)
- Done: link through X-Plane 12's built-in web API (12.1.1+, no plugin).
- Next: test with real X-Plane, then ground services without GSX. X-Plane 11 has no web API; an XPUIPC route may come later.

## Airline management (planned)
- Company mail, route planning and crew assignment, rank-based permissions for managers (for example recruiting), a social feed, a view of all active flights, and a flight history that shows each flight on the map.

## Online network (opt-in, shipped in 0.4.11 to 0.4.13)
Needs a small shared database. Off by default; nothing is sent unless a player turns it on.
- Done: crew leaderboard, recent flights (SimBrief flights finished in a real simulator), a live map on satellite imagery with CabinCrew, VATSIM and IVAO traffic, ask to be crew, friends and airlines with rankings.
- Next: more airline tools (members, roles) and friend notifications.

## How to ask
1. Open a feature request and say which idea you want and why.
2. Say which sim and aircraft you fly if it is about a sim.
3. Add a thumbs-up on ideas you want, so they can be counted.

## Accounts, Workshop and supporter tiers
- **Accounts first.** Real sign-in accounts so profile, friends, airlines and flights follow you between devices. Required wherever someone else's content or identity matters (Workshop, airline management, supporter perks). Plain playing will not need one.
- **Marketplace** (Editors → Marketplace): everything people make (seat plans, aircraft, liveries, route packs, scenarios); browse, rate, download, publish. Known author, reporting and removal. The tab exists today as a locked placeholder.
- **Supporter tiers**: donating a set amount adds a tier to your account. Amounts and perks are not decided; perks will be cosmetic or convenience, never required to play or rank.
- **Studio** (Editors → Studio): Seats, Aircraft and Installed work today. Planned: a Cabin tab (galleys, toilets, doors and exits, crew stations) and a Livery tab (paint scheme, airline logo on the aircraft).
- **Airline management**: managers set up the airline for the whole crew: route network, service rules (menu, prices, profit share) and boarding passes they can see and cancel. The route book (Career → Routes) and the rules (Career → Airline rules) work on this device today; sharing and manager permissions need accounts.
- **Audio packs on the Marketplace**: share announcement and ambient packs per airline.

## More live networks
PilotEdge and SimToolkitPro flights on the live map and for friends. VATSIM and IVAO already work. SimToolkitPro offers a personal API key with a live flight endpoint; no public PilotEdge traffic feed was found.

## Planned next
- **Cabin editor** (galleys, toilets, doors, crew stations) and **logos on the aircraft**. Paint colours and the Marketplace are done (0.8.0.2).
- **Verified accounts:** online features (live map presence, crew requests, friends, airlines, the full leaderboards) will need a Discord sign-in. Without it you play with local storage and the basic leaderboards.
- More simulators: MSFS 2024, FSX, FSX:SE, Prepar3D v4 and v5 (once they can be tested). X-Plane 11 is not supported.
- SimBrief dispatch with flight and route editing for airline managers. The fleet manager is done; sharing it with the whole crew comes with airline management.
- ActiveSky weather source.
- FIR boundaries and ATC on the live map for VATSIM and IVAO.
- Advanced touchdown telemetry (pitch, bank, airspeed).
- Cloud backup for supporters (needs accounts). Everything else stays on your device.
- Real-world charts are not planned as a built-in (licensed data); Pilot tools has a list for your own chart links.
