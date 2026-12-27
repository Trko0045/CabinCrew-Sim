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
