# CabinCrew-Sim
CabinCrew Sim - Windows app (Electron wrapper)

CabinCrew Sim - Windows app (Electron wrapper)

1. Install Node.js LTS from https://nodejs.org (once).
2. Double-click RUN-TEST.bat to try the game in its own window.
3. Double-click BUILD.bat to make the installer. Output goes to the "dist" folder:
     CabinCrew Sim Setup 0.3.0.exe   (installer)
     CabinCrew Sim 0.3.0.exe         (portable, no install)

To update the game later: replace index.html with the new CabinCrewSim HTML (rename it to index.html) and run BUILD.bat again.

Notes
- The game loads from a local file, so the FSUIPC WebSocket (ws://localhost) works exactly as it does in Chrome.
- F11 toggles fullscreen. Ctrl+Shift+I opens the developer tools.
- Windows SmartScreen may warn about an unsigned app the first time. Click "More info" > "Run anyway".
- Saves live in the app's own browser storage (not the same one as Chrome), so export/import your saved session file once if you want to carry progress over.
