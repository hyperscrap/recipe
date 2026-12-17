<p align="center">
  <a href="https://hyperscrap.com/"><img src="assets/hero.jpg" alt="Hyperscrap key art: Hot Beans, Tivolit, Do Not Feed the Meteorite, Mild Panic, Multi-Planetary and Wreck the House" width="100%"></a>
</p>

<h1 align="center">The Game Recipe</h1>

<p align="center"><i>for your agent · by Hyperscrap</i></p>

<p align="center">
  <b>An open-source game design system for making games that are actually fun.</b><br>
  The hard part is not building one. It is making it fun.<br>
  Paste it into Claude, ChatGPT, Cursor, Gemini or Codex and build a new one straight from it.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-CC%20BY%204.0-2ea44f" alt="Licence CC BY 4.0"></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/works%20with-Claude%20Code-d97757" alt="Works with Claude Code"></a>
  <a href="https://hyperscrap.com/"><img src="https://img.shields.io/badge/made%20by-hyperscrap.com-ff6a00" alt="Made by hyperscrap.com"></a>
</p>

<p align="center">
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="RECIPE.md">Read the recipe</a> ·
  <a href="#what-we-have-built-with-it">Our games</a> ·
  <a href="https://hyperscrap.com/">hyperscrap.com</a> ·
  <a href="https://x.com/hyperscrap">X</a>
</p>

---

## Quick start

Nothing to install. Works in Claude, ChatGPT, Cursor, Gemini, Codex, or any AI coding agent.

### The one-liner

```text
Use the Game Recipe and help me make my game: https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md
```

Want more control? Use one of these two.

### 1) Build a new game from scratch

```text
Build a new game from the Game Recipe: https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md

Read "The first twelve" and "The bar" before you write code. Write the game in one sentence, then build a playable first version in this folder. Do not copy Hot Beans or any existing game. Skip the co-op points only if I asked for single player. Show proof before you call a point done: a screenshot, a clip or a measurement.
```

Put your own one-sentence idea on the first line if you already have one.

### 2) Upgrade an existing game

Paste this inside the game's project:

```text
Use the Game Recipe to score my game: https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md
Mark each point yes, no or unknown, and only say yes with proof. Then fix the three most important gaps.
```

### 3) Prepare a game for Hyperscrap

Made a browser game and want it on [hyperscrap.com](https://hyperscrap.com/)? Paste this inside the game's project first:

```text
Prepare my game for Hyperscrap, using the Game Recipe: https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md

Read "Games in the browser" (WB1 to WB17). Make the game a web build that runs from its own folder with relative paths and no server of its own. Connect it to the Hyperscrap portal with the SDK described at https://hyperscrap.com/docs: report loading, await Hyperscrap.ready() and use the name and room it gives you, save and load through Hyperscrap.save and Hyperscrap.load, register the room with Hyperscrap.room and open Hyperscrap.party() for "Play with a friend" (Hyperscrap.invite() outside the portal), save on "saveNow" and pause on "pause", and call Hyperscrap.quit() when the player leaves. Keep it working on its own when there is no portal. Then check WB1 to WB17 and show proof for each: raw mouse, input lag, fullscreen with Esc, invite link, save on another computer.
```

The full contract and the SDK are in the [portal docs](https://hyperscrap.com/docs).

**Want it always on in Claude Code?** Install it as a plugin:

```text
/plugin marketplace add hyperscrap/recipe
/plugin install game-recipe@hyperscrap
```

Then say *"build a new game with the game recipe"*, or *"use the game recipe on my game"*.

---

Hi, I'm Hugo. I run [Hyperscrap](https://hyperscrap.com/), a small game studio in Malmö, Sweden.

We make free co-op games for one to four friends that run in the browser at [hyperscrap.com](https://hyperscrap.com/). No install: send a link and your friends are in the game. We build them with Claude, from one written recipe.

This is that recipe. All of it. It is free. Paste it in and build a new game, or run it over a game you already have.

If it helps you, a ⭐ helps us. It is how other developers find it.

## What it is

The system we use to make a game fun, from the first sentence to the clip that sells it.

Each point says one thing a good game does, and how to prove it.

> **GP3 · One verb first.** The main verb is fun in an empty room with nothing to win. Other verbs come only after that.
> *Test: 30 seconds of only the verb, and you want to go on.*

A point only gets a yes when the test is proven with a picture, a clip or a measurement. "It looks right in the code" does not count.

It covers the idea, gameplay, co-op, characters, art, levels, story, sound, menus, money, netcode, games in the browser, clips, and what makes someone press buy.

## Games in the browser

New in December 2026. We put our games on the web, and the browser has its own traps. The recipe now holds a browser game to the same bar as a game on Steam:

- **Input that feels right.** Raw mouse with no smoothing, input that lands in the next frame, even frame pacing.
- **Fullscreen as a game mode, not a video.** One click gives fullscreen, a locked mouse and a locked keyboard. Tap Esc to pause, hold Esc to leave.
- **Co-op in one step.** One button copies an invite link. Your friend opens it and lands straight in your game.
- **A portal that guards the player.** An age limit per game, saves that follow you to any computer, and game files on their own domain away from your account.

- **Ready for the portal.** One small script: ready (name and room), save and load, an invite link, and quit. See the [portal docs](https://hyperscrap.com/docs).

Every point has a test, like the rest of the recipe. See "Games in the browser" (WB1 to WB17) in [`RECIPE.md`](RECIPE.md).

## What we have built with it

Every game here is held to the same recipe. These six are in development, and playtests run free in the browser at [hyperscrap.com](https://hyperscrap.com/). Click a clip to see more.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=hot-beans"><img src="assets/hot-beans.gif" alt="Hot Beans gameplay" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=hot-beans">Hot Beans</a></b><br>
Work the farm by hand, load the plane, chase off the thieves, buy the next machine.
</td>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=tivolit"><img src="assets/tivolit.gif" alt="Tivolit gameplay" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=tivolit">Tivolit</a></b><br>
Take down a whole funfair in one night. Every ride still runs while you unbolt it.
</td>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=meteorite"><img src="assets/meteorite.gif" alt="Do Not Feed the Meteorite gameplay" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=meteorite">Do Not Feed the Meteorite</a></b><br>
A meteorite landed in the park. Your crew had the cheapest bid to remove it.
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=mild-panic"><img src="assets/mild-panic.gif" alt="Mild Panic gameplay" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=mild-panic">Mild Panic</a></b><br>
Four grown men in cheap onesies compete in tiny, stupid minigames.
</td>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=multi-planetary"><img src="assets/multi-planetary.gif" alt="Multi-Planetary gameplay" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=multi-planetary">Multi-Planetary</a></b><br>
Dig up scrap, build a rocket with your crew, and try to leave the planet.
</td>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=spearfishing"><img src="assets/spearfishing.gif" alt="Spearfishing Simulator gameplay" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=spearfishing">Spearfishing Simulator</a></b><br>
Freedive between islands with a harpoon. Catch fish, sell them, buy better gear.
</td>
</tr>
</table>

### On the way

<table>
<tr>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=wreck-the-house"><img src="assets/wreck-the-house.jpg" alt="Wreck the House" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=wreck-the-house">Wreck the House</a></b>
</td>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=find-the-ring"><img src="assets/find-the-ring.jpg" alt="Find the Ring" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=find-the-ring">Find the Ring</a></b>
</td>
<td width="33%" valign="top">
<a href="https://hyperscrap.com/#game=snaplings"><img src="assets/snaplings.jpg" alt="Snaplings" width="100%"></a><br>
<b><a href="https://hyperscrap.com/#game=snaplings">Snaplings</a></b>
</td>
</tr>
</table>

## The first twelve

If you read nothing else, read these. They decide if a game is fun, in this order.

1. **One sentence.** The whole game in one line that makes people smile.
2. **One job you can see.** A pile, a house, a lawn. It shrinks or grows as you work.
3. **The verb feels good with no goal.** Thirty seconds of only digging or carrying, and you want to go on.
4. **Bare hands first, then a ladder of tools.** Each step is a new way to play.
5. **A character you smile at.** Standing still, alone, in an empty room.
6. **Your friend is a toy.** Grab, throw, real ragdoll, up again in five seconds.
7. **Something only two can do.** Carry it together, or one holds while one acts.
8. **No signs that explain.** Shape, colour, light and sound show the job.
9. **A mistake grows, and the mess stays.**
10. **Always something to buy, and it changes the feel.**
11. **One thing you see and can't reach.** The answer comes late.
12. **A clip in 15 seconds, a friend in the game in a minute.**

Then the last test: would we want to play it with our friends tonight?

## Other ways to use it

**Always check before "done".** Add one line to your project's `CLAUDE.md` or `AGENTS.md`:

```text
Before you say a feature is done, check it against https://github.com/hyperscrap/recipe and show the proof.
```

**Copy the file.** Put [`RECIPE.md`](RECIPE.md) in your repo. It is plain text, so it works the same in ChatGPT, Cursor, Gemini, Codex and other agents. Build from it, or score with it.

**No AI?** Read "The first twelve" above, then the part that fits what you are building this week.

## Is it only for co-op games?

We wrote it for small co-op games, because that is what we make. Those parts are marked.

Most of it is not about co-op. One clear job, a verb that feels good, a first purchase that matters, proof before you say done. That holds for an indie game, an AA game, or any project where quality matters.

Take what fits. Skip the rest.

## A fair warning

None of these games is on sale yet. Some you can play as free playtests in the browser. The recipe is how we work, not a promise that it sells. We will share real numbers here when we have them.

## Made a game with it?

Add this badge to your README. It links back here, so other developers can find the recipe too.

[![Made with the Game Recipe](https://img.shields.io/badge/made%20with-the%20Game%20Recipe-ff6a00)](https://github.com/hyperscrap/recipe)

```markdown
[![Made with the Game Recipe](https://img.shields.io/badge/made%20with-the%20Game%20Recipe-ff6a00)](https://github.com/hyperscrap/recipe)
```

Then tell us on [X](https://x.com/hyperscrap). We would love to play it.

## FAQ

**What is the Game Recipe?**
An open-source game design system from Hyperscrap, a small co-op game studio in Malmö, Sweden. Paste it into an AI coding agent and build a new game from it, or score a game you already have. Every point has a test you can prove with a screenshot, a clip or a measurement.

**How do I build a new game with it?**
Paste the [one-liner](#the-one-liner) or the [build prompt](#1-build-a-new-game-from-scratch) into Claude, ChatGPT, Cursor, Gemini, Codex, or any AI coding agent. It reads the recipe, writes the game in one sentence, and builds a playable first version. In Claude Code you can also install the plugin and say "build a new game with the game recipe".

**How do I upgrade a game I already have?**
Paste the [score prompt](#2-upgrade-an-existing-game) into the game's project, or say "use the game recipe on my game" after you install the plugin. It marks each point yes, no or unknown, and fixes the three biggest gaps.

**Does it work with ChatGPT, Cursor, Gemini or other AI agents?**
Yes. `RECIPE.md` is plain Markdown, so any AI that can read a link or a file can use it.

**Does it work for browser games?**
Yes. One part is only for them: raw mouse and input lag, fullscreen as a game mode, co-op by invite link, age limits, saves and where the game files live.

**How do I get my game onto hyperscrap.com?**
Paste the [prepare prompt](#3-prepare-a-game-for-hyperscrap) into your game's project. It connects the game to the portal with the [SDK](https://hyperscrap.com/docs) (ready, save and load, invite link, quit) and checks the browser points with proof.

**Does it work with Unity, Godot, Unreal or the web?**
Yes. The points are about what the player sees and feels, not about the engine.

**Is it free for commercial games?**
Yes. It is CC BY 4.0. Credit it as "The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe)".

**What games are made with it?**
Six co-op games in development: Spearfishing Simulator, Hot Beans, Do Not Feed the Meteorite, Tivolit, Multi-Planetary and Mild Panic. Three more are on the way: Wreck the House, Find the Ring and Snaplings. See [what we have built with it](#what-we-have-built-with-it). Made one yourself? [Tell us](#made-a-game-with-it).

## Help make it better

Found a point that is wrong, or one we missed? Open an issue or a pull request. Translations are very welcome.

## Licence

The recipe is free to use under [CC BY 4.0](LICENSE). Copy it, change it, use it in your own games, even commercial ones. Just say it is from the Game Recipe, with a link back here.

The licence covers the recipe text and the skill. The game pictures in `assets/` show Hyperscrap's own games and are not under CC BY: please don't reuse them.

## Say hi

- Website: [hyperscrap.com](https://hyperscrap.com/)
- X: [@hyperscrap](https://x.com/hyperscrap)
- Steam: [Hyperscrap group](https://steamcommunity.com/groups/hyperscrap)
- Mail: hi@hyperscrap.com

Thank you for reading.

Hugo
