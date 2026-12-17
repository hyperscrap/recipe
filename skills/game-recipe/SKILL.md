---
name: game-recipe
description: Playtest, rework or prototype a game with The Game Recipe. Use when designing, one-shotting, building, reviewing or playtesting a game, when the user says "game recipe", or when they ask if a game is fun, ready or what to fix next. Indie, AA, co-op or single player, in Unity, Godot, Unreal or on the web.
---

# The Game Recipe

An open game design system by Hugo at Hyperscrap (https://hyperscrap.com).
Source: https://github.com/hyperscrap/recipe · Licence: CC BY 4.0.

## Start with one playable moment

Read `../../RECIPE.md` in this plugin. If it is missing, use [the current source](https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md). Credit The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe). When sharing or adapting the text, include the licence and note your changes. Preserve point IDs so others can find the test. The pictures in `assets/` are excluded.

Choose one game, one target platform and one question. Respect the project owner’s boundaries for changes, builds and release. A review can end in a finding. An implementation task needs the change and a check that it works.

## Improve an existing game

1. Open the version a player gets. Record the build and how to reach the moment. If it cannot run, keep that limitation in the result.
2. Read “When it feels wrong” and the relevant sections. Time the wait for control separately from the first meaningful action. Record what someone tried, what they expected and what happened.
3. Protect the ability to start, keep control, recover and keep progress. Then choose the decision that most affects enjoyment. Avoid adding unrelated systems to satisfy a checklist.
4. Predict an observable result. Compare one change on the same route, with the same reward and difficulty. Test a miss, pause and return. Keep or reject the change based on the result.
5. For a one-day rework, finish one tested sequence and record what still needs people, another device or a later visit.

## Build a new game

1. Write the player’s decision in a sentence. Use the supplied idea when there is one. Work out what could make the idea fail and let a player try it early.
2. Build the smallest sequence with familiar controls, a visible consequence and a second approach. Use your own setting, material and interaction. Hot Beans is a case study.
3. Test the smallest promised group. Add a second person when the game offers shared play. Each should be able to change the other’s next choice.
4. Add depth when replaying reveals a skill, curiosity or a new plan. Test whether people choose another turn when they can stop without losing work.

## Choose evidence

- Use LT1 through LT6 and PF14 for movement through light, day and night, object contact and cost at the actual render size.
- For a browser port, start with WB18. Compare both playable builds on the same route. Use W4 for movement at the edges and QA8 for the first minute.
- Use DX1 through DX3 for installations and switching devices. Test each advertised connection with two clients.
- Use QA2 through QA5 for conflicting saves, dropped input and shared outcomes. Use disposable synthetic worlds when loss is part of the test.
- Treat a still as evidence for composition, a clip for motion, a measurement for timing and code as evidence of implementation. Questions about learning, enjoyment or retention need people playing and sometimes a later visit.

## Report

Give the game, version, platform and result first. For each relevant point, give the ID, observed behaviour, proof and a verdict of yes, no, differs or unknown. Explain deliberate differences and omit irrelevant modules. Report the most useful next test and any failures left open. Keep the recipe text in its source file.
