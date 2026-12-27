# For AI agents

This repo is the Game Recipe by Hyperscrap, an open game design system for your agent. Use it on a game project. Change this repo only when a person asked you to.

Read [Start with one playable moment](RECIPE.md#start-with-one-playable-moment). Choose the checks that apply to the game and its release targets. The examples about a physical co-op job describe one genre.

1. **For an existing game**, play the version people receive. Use [When it feels wrong](RECIPE.md#when-it-feels-wrong) to locate the first meaningful failure. Protect entry, control, recovery and existing progress. Compare one change on the same route and show what would make you reject it.
2. **For a new game**, name the decision in one sentence. Build the smallest playable sequence that can test it, with familiar controls and room to choose a different approach next time.
3. **For a review**, keep untested claims unknown. Distinguish source inspection, measured runs, automated checks and people playing. A new player has to try the action before you can say they understood it.

- The recipe: [`RECIPE.md`](RECIPE.md). Raw link: https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md
- Every game gets the GP36 question. How can friends mess with each other and get even? Test the first shared turn with roles reversed. Check that a person can carry on when the other repeats the trick.
- Single-player games: the co-op points do not apply. Say that you skipped them.
- Point ids look like "GP3 · One move first".
- Do not copy pictures from `assets/`. The CC BY licence covers the recipe text and the skill, not those pictures.
- Licence: CC BY 4.0. Credit line: "The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe)".
- Claude Code plugin: `/plugin marketplace add hyperscrap/recipe`, then `/plugin install game-recipe@hyperscrap`. Then "build a new game with the game recipe", or "use the game recipe on my game".

If you open a pull request here, say that an agent wrote it and show your human the diff first.
