# Off by One

Flash cards for LeetCode problems. There are four kinds: name the complexity, fill the blank, pick the approach and find the bug. Each card carries its LeetCode difficulty (Easy, Medium or Hard).

## Run it

Needs Node 24 or newer.

```
npm install
npm run dev      # http://localhost:5180, reloads as you edit the front end
npm test         # API, scheduling and card checks
```

For production, run `npm run build` and then `npm start`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `5180` | Port to listen on |
| `DATABASE_URL` | `data/app.db` | `file:...` for a SQLite file, or the `libsql://...` address of a hosted Turso database |
| `DATABASE_TOKEN` | none | Access token for the Turso database. Keep it secret |
| `TRUST_PROXY` | off | Set to `1` behind one HTTPS proxy, so cookies are marked secure and rate limits see real addresses |
| `CLIENT_IP_HEADER` | none | Header the host uses for the visitor’s address. Set it only if the host always overwrites it |

`render.yaml` sets this up on Render’s free plan. Free servers wipe their files on every restart, so accounts live in a Turso database.

## Where things are

- `server/`: Express API, sign-in and SQLite storage
- `shared/cards/`: the cards, one file per type. The format is described in `index.js`
- `shared/progress.js`: grading and the review schedule, used by server and browser
- `client/`: React front end. `src/sync.js` keeps answers on the device until the server has them
- `test/card-checks.js`: a Python check for each card with code

## Add a card

Add it to a file in `shared/cards/`, with the right answer first in `options`. If it has code, add a check with the same id to `test/card-checks.js`. `npm test` runs the code in Python: the right answer has to pass, and every wrong option has to fail.

## Offline

In the production build a service worker (`client/sw.js`) keeps the app on the device, cards included, so after one visit it opens without a connection. Answers given offline are sent when the connection is back. Signing up, logging in and logging out still need the server. After a deploy, people get the new version the second time they open the app.

Browsers allow this only over HTTPS or on `localhost`, and `npm run dev` leaves it off.

## How review works

A right answer moves a card up a step, and it comes back after 1, 3, 7, 16 and then 35 days. A miss, or "I guessed", makes it due again now. Guests' answers stay in the browser and move to their account when they sign up or log in.
