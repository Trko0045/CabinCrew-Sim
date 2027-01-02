# Privacy Policy

**CabinCrew Sim** (the game, the web edition and the CabinCrew Sim Discord application), by cmdrGreen.
Last updated: 27 December 2026.

Short version: the game works offline and keeps your data on your own device. Anything that leaves your device is optional and described below. We do not sell your data and we show no ads.

## What stays on your device
Settings, profile, career, saved layouts, custom aircraft, packs, airline rules and recorded audio are stored in your browser or app storage (localStorage and IndexedDB). Clearing the app's data deletes them. We do not receive them.

## Discord status (off by default)
If you switch it on, the game sends your airline, route, flight number, crew mode and, in Full mode, the flight phase and aircraft, registration, passenger count, alternate and route text (Limited sends only airline, flight number and route) **only to the Discord app on your own computer**, which shows it on your profile. We receive nothing, and we never see your Discord account, messages, friends or token. Switch it to Off and the status is cleared.

## Online network (off by default)
If you turn it on, the following is sent to our server (hosted on Supabase) and stored:
- your chosen display name and optional logo, and a random **profile proof** created on your device (only its hash is stored, so it is not tied to your real identity);
- your rank, XP and flight records you choose to publish (airline, route, score, time);
- airline name, logo and membership, and friend connections you create.

Leaderboards, airline pages and the live map show some of this to other players. The game uses only the public client key; it has no access to anything it should not. Real accounts, when they arrive, will add an email address or sign-in identifier, and this policy will be updated first.

## Multiplayer
Hosting or joining a flight uses PeerJS (WebRTC). The PeerJS broker and the other players can see technical connection data such as your IP address, as with any peer-to-peer connection. Flight codes are temporary.

## Other services the game contacts
Depending on what you use, your browser or app may request: map tiles (Esri), map library files (Leaflet, cdnjs), airport data (OurAirports), taxiway and apron data (OpenStreetMap, through the Overpass service, only if you switch the taxi overlay on and zoom in on an airport; it sends the map area you are looking at), weather reports (METAR from metar.vatsim.net or aviationweather.gov, only when you use the wind calculator or airport lookup, sending the airport code), your flight plan (SimBrief, using the username you type), and text-to-speech from your own browser or system. These services see your IP address and the request itself and have their own policies. The game does not use analytics or tracking cookies.

## The Airlines web page
The Airlines page (web) needs the Discord sign-in. It reads and writes only your airline data through the online network, and loads a public airport list (VATSpy data from raw.githubusercontent.com) to show distances. SimBrief opens in a new tab only when you press **Plan in SimBrief**. Your browser keeps the sign-in for that tab only.

## The airline crew map
The Crew map tab of an airline shows the live flights of the members of that airline who chose to show their flight on the live map. Only members of the airline can see it, and nothing new is stored: it reads the same short-lived live positions as the public live map.

## The web live map
The live map page on the project site loads map tiles (OpenStreetMap, Esri or Protomaps), the VATSIM and IVAO public data, the sector and approach-area outlines (VATSpy data and the SimAware TRACON Project, from raw.githubusercontent.com), and the CabinCrew flights that pilots chose to share. Your browser contacts those services directly, so they see your IP address. The page keeps your map settings only in your browser. It shows only what each pilot allows in the game. If you switch on the weather radar button (on the live map or in the game), your browser also contacts RainViewer (api.rainviewer.com and tilecache.rainviewer.com) for the radar images; they see your IP address.

## Children
The game is not aimed at children under 13, and online features are not meant for them.

## Your choices and rights
You can turn online features and the Discord status off in Settings at any time, clear the app's storage, and ask us to remove your profile, airline or flights from the online service by opening a GitHub issue (do not post private details; we will tell you what we need). Depending on where you live you may have further rights, such as access, correction and deletion, and you can contact us the same way.

## Retention
Local data stays until you delete it. Online, we keep only what the rankings and airlines need:
- your all-time crew totals (name, random id, points, flights, passengers served) and your airline's all-time totals, while your profile exists;
- finished flights for 30 days (the route line is removed after 7 days), and the per-flight crew scores for 14 days (used for the weekly ranking);
- live positions only while you are flying with live sharing on (removed a few minutes after you stop), and short-lived tokens and crew requests (removed within hours to 2 days).

Everything else stays on your device. Online data is deleted on request. Scores may be reset during beta.

## Changes
We will update this page and its date when things change.

## Contact
Open an issue on [GitHub](https://github.com/Trko0045/CabinCrew-Sim/issues/new/choose). Security problems: see [SECURITY.md](SECURITY.md). See also the [Terms of Service](TERMS.md).

## Online accounts (0.8.0.3)
Online features need a Discord sign-in. We store your Discord user id, display name and what you choose to share (scores, flights, airlines, Marketplace packs). Names on the live map are shown only to signed-in users. One account works on one device at a time. You can delete your account and all online data any time: in the game (Settings), on the web join screen, or on the Marketplace Account tab.

## Sound packs (Discord links)
A Marketplace sound pack contains links to sound files on the official CabinCrew Sim Discord. When you subscribe to such a pack, your game downloads those files directly from Discord's servers (cdn.discordapp.com or media.discordapp.net), so Discord receives the request and your IP address, under Discord's own privacy policy. The files are then kept on your device. Nothing is downloaded from Discord unless you subscribe to a pack that has sounds, or press Install on a pack file that has sounds.

## Human check (hCaptcha)
When you create or link an online account, delete it, or publish a Marketplace pack, the website asks for a quick check from hCaptcha (hCaptcha / Intuition Machines, Inc.). The check runs only on our website pages, never inside the game window, and only when you start one of those actions. hCaptcha loads its own script and may process your IP address, browser details and how you interact with the box, under its own privacy policy (https://www.hcaptcha.com/privacy). We receive only a yes or no, and store a one-time pass for a few minutes so the action can go through; the pass is deleted when used or after 10 minutes.

## SimBrief name, inactivity and unverified accounts
- **SimBrief name.** To make or join an airline you give your SimBrief username or Pilot ID. It is saved on your online profile so the website can fill jobs from your plan. Only you can read it back; other players never see it. The game and website look your plans up directly on SimBrief; CabinCrew Sim never sees your SimBrief password.
- **Accounts nobody uses are deleted.** If you have not used the online features (game or website) for one year, your online account and everything stored with it (profile, friends, airline memberships, scores, Marketplace packs) is deleted. Anything stored on your own PC is never touched.
- **No unverified accounts.** Online data is only kept for accounts verified with Discord. Anything without a verified account is removed.
- **Version header.** Every request carries the version number of the game or page so very old versions can be turned away. It contains nothing about you.
