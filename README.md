# Eden — A Demiurge Simulator

[Play Eden](https://stared.github.io/advent-of-slop-19-your-own-sims/) · Day 19 of [Advent of AI Slop](https://advent-of-slop.quesma.com/)

Watch Adam and Eve look after themselves. Click either person to see their needs, talk, nap or give them free will. Click a tree, animal, flower or empty spot to direct the person with the green diamond. The laptop restarts the morning. The garden forgets. The people remember.

## A few experiments

- Leave them alone. Adam starts hungry and prefers red apples. Eve wants to play with the rabbit. Both choose again after five idle seconds. They refuse ordinary errands when exhausted or starving.
- Wake a sleeper or interrupt breakfast. Watch the Demiurge’s face. Try chatting with someone who needs a nap.
- Water all three flowers and click the gate before they wilt. Red apples boost speed, golden apples supply two drops, pomegranates refresh blooms and grapes attract animals.
- Eat golden apples or pomegranates and talk about what happened. When both reach 75 gnosis, they see through the gate. A full morning lasts 90 seconds. Resetting after at least 15 seconds also increases gnosis.

| Initial stat | Adam | Eve | What it changes |
|---|---:|---:|---|
| Fullness | 34 | 76 | Hunger drives food choices |
| Energy | 81 | 69 | Low energy slows movement and prompts sleep |
| Company | 45 | 58 | Loneliness prompts conversation |
| Fun | 70 | 36 | Boredom prompts play |
| Affection | 64 | 55 | Each person's opinion of the other affects conversation and help with watering |
| Gnosis | 5 | 18 | Awareness spreads through conversation and opens another escape route |

Run locally with `pnpm install` and `pnpm dev`. Use `pnpm build` for the static site. Run `node --test test/life.test.mjs` with Node 24+ for the decision scenarios.

## Sources

- Two user-supplied Demiurge images, the [Le Sad Demiurge comic](https://cryptotheism.tumblr.com/post/699989476286644224/wait-do-you-have-the-le-sad-demiurge-comic-its), a [Reddit remix](https://www.reddit.com/r/TwoBestFriendsPlay/comments/ltrai8/sad_demiurge/) and [Know Your Meme](https://knowyourmeme.com/memes/cultures/gnosticism) informed the original SVG drawings and jokes.
- [The Sims Horror Movie](https://www.youtube.com/watch?v=MMXME2pm83c) inspired the idea of seeing ordinary game controls from inside the simulation.
- [Patrick Hand](https://fontsource.org/fonts/patrick-hand) is bundled locally.

## How it was made

Codex using GPT-6 wrote the TypeScript simulation, SVG artwork and CSS, then tested the game in Chrome with Playwright. Exact token usage was unavailable.
