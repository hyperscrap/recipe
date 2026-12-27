---
name: game-recipe
description: Playtest, review or improve a game, or turn a game idea into a first playable decision. Use for game feel, confusing controls, co-op handoffs, game readiness or requests for the Game Recipe.
---

# The Game Recipe

An open game design system by Hugo at Hyperscrap (https://hyperscrap.com).
Source: https://github.com/hyperscrap/recipe · Licence: CC BY 4.0.

## Start with one playable moment

Ask GP36 for every game. How can friends mess with each other? In each shared mode, [let a friend get even](references/field-tests.md#let-a-friend-get-even) with an ordinary move during the first round. Check that either player can opt out and carry on. Skip the pair test for solo-only games.

For a specific symptom, start with [the short playtests](references/field-tests.md). They travel with the skill and work offline. Pick the relevant test for a floating prop, a late join, a slow start, a jump, a double input, a hard-to-read face, lost work or a new idea. For help and settings, [hold H while moving](references/field-tests.md#hold-for-help-during-play) and [compare graphics on the same route](references/field-tests.md#try-each-graphics-step).

[Close the game from pause](references/field-tests.md#close-the-game-from-pause) and reload each player's own save. If the game has voice chat, [hold to talk nearby](references/field-tests.md#hold-to-talk-nearby) and check who hears it.

For a crew working on a moving vehicle, try one decision. [Check the same fault twice](references/field-tests.md#check-the-same-fault-twice) or [walk away from the wheel](references/field-tests.md#walk-away-from-the-wheel). For a handoff, [serve the last drink](references/field-tests.md#serve-the-last-drink), [fit the spare from the shop](references/field-tests.md#fit-the-spare-from-the-shop) or [take the crew home](references/field-tests.md#take-the-crew-home).

For a music player in the world, [walk up to the radio](references/field-tests.md#walk-up-to-the-radio). Check the live song, the controls and the point where they return to the game.

For other questions or a wider review, read the relevant sections of [the full Game Recipe](https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md). In a full Hyperscrap recipe checkout the same file is at `../../RECIPE.md` relative to this skill. If neither copy is available, use the bundled tests that fit and identify what remains unchecked. Credit The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe).

Choose one game, one target platform and one question. Respect the project owner’s boundaries for changes, builds and release. A review can end in a finding. An implementation task needs the change and a check that it works.

## Improve an existing game

1. Open the version a player gets. Record the build and how to reach the moment. If it cannot run, keep that limitation in the result.
2. Use a matching short playtest or the “When it feels wrong” table. Time the wait for control separately from the first meaningful action. Record what someone tried, what they expected and what happened.
3. Protect the ability to start, keep control, recover and keep progress. Then choose the decision that most affects enjoyment. Avoid adding unrelated systems to satisfy a checklist.
4. Predict an observable result. Compare one change on the same route, with the same reward and difficulty. Test a miss, pause and return. Keep or reject the change based on the result.
5. Check GP36 on the same route in shared games. Record both the prank and what the other player could do about it.
6. For a one-day rework, finish one tested sequence and record what still needs people, another device or a later visit.

## Build a new game

1. Write the player’s decision in a sentence. Use the supplied idea when there is one. Work out what could make the idea fail and let a player try it early.
2. Build the smallest sequence with familiar controls, a visible consequence and a second approach. Use your own setting, material and interaction. Hot Beans is a case study.
3. Test the smallest promised group. Add a second person when the game offers shared play. Have each person try one move to help and again to make trouble (GP36). Swap roles and check recovery.
4. Add depth when replaying reveals a skill, curiosity or a new plan. Test whether people choose another turn when they can stop without losing work.

## Choose evidence

- For a shared action, record the invitation, control and first useful choice separately. A guest who connects after the host finishes has missed the task. Distinguish a test that starts too early from a game that loses the action.
- For a handoff, compare the last held frame and first free frame from the normal camera and the side. If the object looks wrong, check ownership and the landing spot independently of the pose.

- Use LT1 through LT6 and PF14 for movement through light, day and night, object contact and cost at the actual render size.
- For a browser port, start with WB18. Compare both playable builds on the same route. Use W4 for movement at the edges and QA8 for the first minute.
- Use DX1 through DX3 for installations and switching devices. Test each advertised connection with two clients.
- Use QA2 through QA5 for conflicting saves, dropped input and shared outcomes. Use disposable synthetic worlds when loss is part of the test.
- Treat a still as evidence for composition, a clip for motion, a measurement for timing and code as evidence of implementation. Questions about learning, enjoyment or retention need people playing and sometimes a later visit.

## Report

Assess each check against its own test. Separate a step you observed from a verdict on the whole check. Missing timing, a missing role swap or a missing human observation leaves that part unknown. Use “differs” for a deliberate design choice. Report inconsistent runs with their conditions separately.

Give the game, version, platform and result first. For each relevant point, give the ID, observed behaviour, proof and a verdict of yes, no, differs or unknown. Explain deliberate differences and omit irrelevant modules. Report the most useful next test and any failures left open. Keep the recipe text in its source file.
