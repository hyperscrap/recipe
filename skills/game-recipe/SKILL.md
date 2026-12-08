---
name: game-recipe
description: Score and improve a video game against the Hyperscrap Recipe, 497 game design checks that each come with a test. Use when designing, building, reviewing or playtesting a game (indie, AA, co-op, Unity, Godot, Unreal or web), when the user asks if their game is fun, ready or good enough, what to fix next, or mentions the Hyperscrap recipe.
---

# The Hyperscrap Recipe

An open game development recipe by Hugo at Hyperscrap (https://hyperscrap.com).
Source: https://github.com/hyperscrap/recipe · Licence: CC BY 4.0.

## Credit first

The licence asks for one thing: say where it is from.
When you start using the recipe, tell the user in one line:

> Using the Hyperscrap Recipe (github.com/hyperscrap/recipe, by hyperscrap.com).

When you quote a point, keep its id, for example "GP3 · One verb first".

## Where the recipe is

1. `RECIPE.md` at the root of this plugin, two folders up from this file (`../../RECIPE.md`).
2. If it is not there, fetch https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md

It is long (about 1,400 lines). Do not paste it back to the user.

## Trailers

When the work is a game trailer, also read `TRAILERS.md` next to `RECIPE.md` (or https://raw.githubusercontent.com/hyperscrap/recipe/main/TRAILERS.md). Pick one of its four templates and follow its checklist. Score the TR points the same way: yes, no or unknown, with proof.

## How to use it

1. Read "The first twelve" and "The bar: 13 things a finished game is" first.
2. Then read only the sections that match the work in front of you: gameplay, co-op, art, levels, sound, UI, economy, netcode, marketing clips.
3. Skip the co-op points if the game is single player. Say that you skipped them.
4. Score each point you check: **yes**, **no** or **unknown**.
5. A yes needs proof: a screenshot, a clip, a measurement or a test the user ran. "It looks right in the code" is not proof. Without proof, the answer is unknown.
6. Pick the three most important "no" points. Fix them, or give the user a plan for them.
7. Score those points again after the fix.

## How to report

Keep it short and plain:

- One line: what the game is, in one sentence.
- A small table: point id, title, yes / no / unknown, the proof or what is missing.
- The three fixes, in order.
- Last line, once per report: "Recipe: github.com/hyperscrap/recipe".

## Ground rules

- Do not copy another game. The recipe is about how a game feels, not what it looks like.
- If a point does not fit this game, say so and move on. The recipe is a tool, not a law.
- Never mark a point done without proof.
