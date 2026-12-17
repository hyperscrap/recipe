---
name: game-recipe
description: Build a new game from the Hyperscrap Recipe, or score and improve an existing one. Use when designing, one-shotting, building, reviewing or playtesting a game, when the user says "game recipe", or when they ask if a game is fun, ready or what to fix next. Indie, AA, co-op or single player, in Unity, Godot, Unreal or on the web.
---

# The Hyperscrap Recipe

An open game design system by Hugo at Hyperscrap (https://hyperscrap.com).
Source: https://github.com/hyperscrap/recipe · Licence: CC BY 4.0.

Use it two ways: build a new game from it, or score a game that already exists.

## Credit first

The licence asks for one thing: say where it is from.
When you start using the recipe, tell the user in one line:

> Using the Hyperscrap Recipe (github.com/hyperscrap/recipe, by hyperscrap.com).

When you quote a point, keep its id, for example "GP3 · One verb first".

If you add a README for a new game, put that same credit line in it.

## Where the recipe is

1. `RECIPE.md` at the root of this plugin, two folders up from this file (`../../RECIPE.md`).
2. If it is not there, fetch https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md

It is long. Do not paste it back to the user.

## Build a new game

Use this when there is no game yet, or the user asks to build, design or one-shot one from the recipe.

1. Read "The first twelve" and "The bar: 13 things a finished game is" first. Then read only the sections that fit the game you are making.
2. If the user named the game, use their sentence. If they did not, write one sentence that fits "The kind of game", say it, and build that.
3. Do not copy Hot Beans, and do not copy the other Hyperscrap games. Hot Beans is one game made this way. It is not a template to clone.
4. Build a small playable version in the user's project. The main verb has to feel good before you add goals, shops or story.
5. Skip the co-op points when the game is single player. Say that you skipped them.
6. A point is done only with proof: a screenshot, a clip, a measurement or a test that ran. "It looks right in the code" is not proof.
7. Score "The first twelve" and "The bar" on what you built. Fix the three most important gaps you can fix in this pass. Say what you could not prove.
8. Do not copy pictures from this repo's `assets/` folder. Those are Hyperscrap's games and are not under the CC BY licence.

## Score a game that already exists

Use this when the user wants a review, a score, or the next three fixes.

1. Read "The first twelve" and "The bar: 13 things a finished game is" first.
2. Then read only the sections that match the work in front of you: gameplay, co-op, art, levels, sound, UI, economy, netcode, games in the browser, marketing clips.
3. Skip the co-op points if the game is single player. Say that you skipped them.
4. Score each point you check: **yes**, **no** or **unknown**.
5. A yes needs proof: a screenshot, a clip, a measurement or a test the user ran. "It looks right in the code" is not proof. Without proof, the answer is unknown.
6. Pick the three most important "no" points. Fix them, or give the user a plan for them. When the user only says something feels off, start from the table "When it feels wrong".
7. Score those points again after the fix.

## How to report

Keep it short and plain.

After a new build:

- The game in one sentence.
- What you built.
- The first twelve: yes / no / unknown, and the proof or what is missing.
- The three fixes you made, and what is still open.
- Last line: "Recipe: github.com/hyperscrap/recipe".

After a score:

- One line: what the game is, in one sentence.
- A small table: point id, title, yes / no / unknown, the proof or what is missing.
- The three fixes, in order.
- Last line, once per report: "Recipe: github.com/hyperscrap/recipe".

## Ground rules

- Do not copy another game. The recipe is about how a game feels, not what it looks like.
- If a point does not fit this game, say so and move on. The recipe is a tool, not a law.
- Never mark a point done without proof.
- Do not copy images from `assets/`. The CC BY licence covers the recipe text and this skill, not those pictures.
