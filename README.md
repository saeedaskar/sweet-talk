# Sweet Talk 💜

An English-learning app made for Mom: levels, reels, songs, movies, speaking practice and sentence games, with Arabic help everywhere.

- App: https://saeedaskar.github.io/sweet-talk/
- Progress page for family: https://sweet-talk-inas.netlify.app/parent.html

Progress and family messages are saved by small Netlify functions (sweet-talk-inas.netlify.app/api/*).

## Practice and family reports

The learner page and family dashboard share the curriculum in `data/worlds.js` and `data/more.js`. Keep both files and the media under `reels/stories` together with the pages. The live dashboard needs the same Netlify site as the existing sync and messaging functions. The function sources are external to this repository. Preserve those functions when publishing.

For an offline report, use **Me → Save a progress report** on the learner device. Open **Open a progress report from her phone** on the family page and select the downloaded JSON. It contains learning data. Keep it private. No family code, message history, transcripts or recordings are included.

Practice records keep 28 active dates, the last 12 sessions per date, and 16 recent missed targets. First answers exclude automatic retries. Speech matches are estimates based on browser recognition. Self-reported turns and later-day recall are counted separately. Older saves have no per-skill history.

Run the DOM tests with Node and jsdom 26 available to the test process using `node tests/progress.cjs`. They use simulated data, network responses, media and speech recognition.
