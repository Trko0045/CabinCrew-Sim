# Security

If you find a security problem, please do not open a public issue.
Use **Security -> Report a vulnerability** on this repository's GitHub page
and describe what you found and how to reproduce it.

Only the latest release is supported.

## How the game protects you and the network

- The game and the live map only use the public (publishable) key of the online network. No secret or service key is ever in the game.
- Nothing is sent online unless you switch the network on. Everything you type or import (plan files, profile files, names, codes, host and port) is checked and cleaned before it is used or drawn.
- Network calls only go to https addresses (or to your own computer for the simulator link), time out, and have a size limit.
- On the server, nobody writes straight into a table. Every change goes through a function that checks a secret and cleans and limits every value, and the tables are locked with row level security.

## Hardening in the app and on the website (0.9.8.126)

- The Windows app runs the page in a sandbox with no access to the computer, opens only ordinary web links (https/http) in your browser, refuses every permission request except full screen and the copy button, and only answers its three system calls (Discord status, hot keys, always on top) for its own page.
- The game page and the website carry a Content Security Policy: no plug-ins, no base-tag or form tricks, and scripts only from the game itself and its three map/connection library hosts.
- Text from the network (names, callsigns, airline names, pack titles) is escaped before it is drawn.
- The GSX Remote tunnel on the host (0.9.8.148) rejects odd paths (control characters, spaces, backslashes), limits path and body size, forwards only the content-type and accept headers, allows at most 8 open sockets, and only answers guests who have the service permission. The page inside the tunnel only accepts messages from the game window.
- An account can be in at most two airlines. The limit is enforced in the database (a lock per account), so parallel requests cannot go around it.
- Creating or linking an account, deleting an account and publishing a Marketplace pack can require a quick human check (hCaptcha). The server refuses those actions without a one-time pass that only the check can create. Wrong link codes are limited to 10 per 10 minutes per account.
