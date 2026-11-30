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

<img width="1818" height="834" alt="224835" src="https://github.com/user-attachments/assets/49063ffb-3aa4-4b5e-9fc8-b10640d26be3" />
<img width="1176" height="669" alt="224843" src="https://github.com/user-attachments/assets/8e27e9a5-eecb-40ef-b2ca-761fb4c70341" />
<img width="1501" height="867" alt="224859" src="https://github.com/user-attachments/assets/c6620b37-b2d6-4782-b5e4-009cecb2cb98" />
<img width="1408" height="720" alt="cabincrew_2" src="https://github.com/user-attachments/assets/0114c0ec-783e-45a9-b4b9-10af31908716" />
<img width="1523" height="889" alt="CAbincrew_" src="https://github.com/user-attachments/assets/a2fe4317-884d-49ba-8e61-0b8a79cc6cd7" />
