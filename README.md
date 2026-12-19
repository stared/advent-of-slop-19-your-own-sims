# Eden — A Demiurge Simulator

[Play Eden](https://stared.github.io/advent-of-slop-19-your-own-sims/) · Day 19 of [Advent of AI Slop](https://advent-of-slop.quesma.com/)

Watch Adam and Eve look after themselves in a garden that repeats every 90 seconds. Click either person to see their needs, talk, nap or give them free will. Click a tree, animal, flower or empty spot to direct the person with the green diamond.

Drag or use the arrow keys to explore nine gardens at a fixed scale. Press Home or tap Garden to return. If someone wanders out of sight, tap their name to find them. Pan east to find the Demiurge. His laptop mirrors the current view of the garden. Click it to repeat the morning.

## Creating Eden

Choose **Create** to pause the morning. Plant red or golden apples, bananas, pomegranates, pears, figs or grapes. Pick **Animals** to bring a platypus, frog, snail, rabbit, sheep or duck to life. Try putting a platypus directly in a pond.

Choose **Resume** to return to the garden. Once you’ve made something, **Edit** appears next to **Create**. In Edit, tap a marked creation, then choose **Move** and tap its new spot, or choose **Remove** and confirm. **Cancel** backs out of either action and keeps Edit open.

Adam and Eve can eat fruit from planted trees and seek out new animals. Created animals wander from the spot where you placed them, returning there each morning. The browser saves your creations locally when storage is available.

There’s an extra set of objects hidden in the sky.

## A few experiments

- Leave them alone. Adam starts hungry and Eve wants to play with the rabbit. They choose again after five idle seconds. A spare red apple can feed a hungry companion during a chat or become a gift for the Demiurge.
- Interrupt a meal or wake a sleeper. Try it with a witness, then with the other person far away. They might believe each other when they talk. Check each person's memory under their stats.
- Try the fruit. Red apples boost speed, golden apples supply two drops of water, pomegranates refresh flowers and grapes call animals. Bananas improve fun. Pears restore energy. Figs help you remember.
- After a reset, go north. The pale figures retrace the previous morning in the central garden. Try catching up with one. Only the last morning is kept, and reloading the page starts a fresh game.
- Water all three flowers before they wilt or get either person to 75 gnosis. Click the open gate. Each person decides whether to leave, wait, eat, sleep or stay with the Demiurge. Try again after a conversation or an interrupted nap.

| Initial stat | Adam | Eve | What it changes |
|---|---:|---:|---|
| Fullness | 34 | 76 | Hunger drives food choices |
| Energy | 81 | 69 | Low energy slows movement and prompts sleep |
| Company | 45 | 58 | Loneliness prompts conversation |
| Fun | 70 | 36 | Boredom prompts play |
| Affection | 64 | 55 | Each person's opinion of the other affects trust, help with watering and waiting for a friend |
| Gnosis | 5 | 18 | Awareness spreads through conversation and opens another escape route |

Run locally with `pnpm install` and `pnpm dev`. Use `pnpm build` for the static site. Run `node --test test/life.test.mjs` with Node 24+ for the decision scenarios.

## Sources

- Two user-supplied Demiurge images, the [Le Sad Demiurge comic](https://cryptotheism.tumblr.com/post/699989476286644224/wait-do-you-have-the-le-sad-demiurge-comic-its), a [Reddit remix](https://www.reddit.com/r/TwoBestFriendsPlay/comments/ltrai8/sad_demiurge/) and [Know Your Meme](https://knowyourmeme.com/memes/cultures/gnosticism) informed the original SVG drawings and jokes.
- [The Sims Horror Movie](https://www.youtube.com/watch?v=MMXME2pm83c) inspired the idea of seeing ordinary game controls from inside the simulation.
- [Patrick Hand](https://fontsource.org/fonts/patrick-hand) is bundled locally.

## How it was made

Codex using GPT-6 wrote the TypeScript simulation, SVG artwork and CSS, then tested the game in Chrome with Playwright. Exact token usage was unavailable.
