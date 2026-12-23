# Sweet Talk 💜

An English-learning app made for Mom: levels, reels, songs, movies, speaking practice and sentence games, with Arabic help everywhere.

- App: https://saeedaskar.github.io/sweet-talk/
- Progress page for family: https://sweet-talk-inas.netlify.app/parent.html

Progress and family messages are saved by small Netlify functions (sweet-talk-inas.netlify.app/api/*).

## Practice and family reports

The learner page and family dashboard share the curriculum in `data/worlds.js` with `data/more.js` and `data/journeys.js`. Keep these files and the media under `reels/stories` together with the pages. The live dashboard needs the same Netlify site as the sync and messaging functions. Their sources are in `netlify/functions/` (`sync.mjs`, `msg.mjs`), and `netlify/build.mjs` builds the Netlify site. Back up the stored progress before changing them.

For an offline report, use **Me → Save a progress report** on the learner device. Open **Open a progress report from her phone** on the family page and select the downloaded JSON. It contains learning data. Keep it private. No family code, message history, transcripts or recordings are included.

Practice records keep 28 active dates, the last 12 sessions per date, and 16 recent missed targets. First answers exclude automatic retries. Speech matches are estimates based on browser recognition. Self-reported turns and later-day recall are counted separately. Older saves have no per-skill history.

Run the DOM tests with Node and jsdom 26 available to the test process using `node tests/progress.cjs` `node tests/polish.cjs`, `node tests/safety.cjs [saved-progress.json]`, `node tests/puzzles.cjs` and `node tests/phone.cjs [saved-progress.json]`. They use simulated data, network responses, media and speech recognition.

## Puzzle room and the extended map

Level identifiers are per world, so new worlds never move earned stars. `data/salon.js` inserts the eight-lesson Salon chapter after Italy (levels 37–44); the last 20 levels come from `data/journeys.js`. The map and report read the same ordered list. Puzzle Room works independently of level locks. Games award practice candies and best stars without unlocking main levels. Travel stamps are earned by answering the corresponding city question correctly.

The phone and messaging games are simulations. They do not place calls or send messages. Finish My Sentence also offers choices when speaking is inconvenient. New prompts use device speech synthesis when a recorded clip is unavailable.

## Phone training

`data/phone-calls.js` holds the calls, rescue phrases and real-life missions; `data/phone.js` runs them. Each call has three steps (with help, ears only, real call) and its details change on every step. Spoken answers are matched by meaning words, so imperfect grammar is understood. Results are stored only in `S.phone`. Recorded lines are in `audio/phone/`, indexed by `audio/phone.js`; a line without a clip uses the device voice, so re-record after editing text.
