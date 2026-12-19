# Eden — A Demiurge Simulator

[Play Eden](https://stared.github.io/advent-of-slop-19-your-own-sims/) · Day 19 of [Advent of AI Slop](https://advent-of-slop.quesma.com/)

Select Adam or Eve, then click a flower. They fetch water from the pond and help each other. Keep all three flowers blooming and click the gate to escape before the sun crosses the garden. Each morning lasts 90 seconds. Click the laptop to start another.

Red apples make you run faster. Golden apples hold two drops of water. Pomegranates refresh the blooms. Grapes call the sheep, rabbit and duck over to the vine.

Run locally with `pnpm install` and `pnpm dev`. Use `pnpm build` for the static site.

## Sources

- The two supplied Demiurge memes and [Le Sad Demiurge](https://knowyourmeme.com/memes/cultures/gnosticism) inspired the original SVG drawings.
- [The Sims Horror Movie](https://www.youtube.com/watch?v=MMXME2pm83c) inspired the idea of seeing ordinary game controls from inside the simulation.
- [Patrick Hand](https://fontsource.org/fonts/patrick-hand) is bundled locally.

## How it was made

Codex using GPT-6 wrote the TypeScript simulation, SVG artwork and CSS, then tested the game in Chrome with Playwright. Exact token usage was unavailable.
