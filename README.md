<p align="center">
  <a href="https://hyperscrap.com/"><img src="assets/hero.jpg" alt="Six co-op games built with the Hyperscrap game development recipe" width="100%"></a>
</p>

<h1 align="center">The Hyperscrap Recipe</h1>

<p align="center">
  <b>497 game design checks, each with a test. Give it to Claude and it tells you what to fix next.</b><br>
  A free, open game development recipe for indie games, AA games, and any project you want to be really good.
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

**Paste this into Claude** (Claude Code, claude.ai, or any AI coding agent), inside your game's project:

```text
Use the Hyperscrap Recipe to score my game: https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md Mark each point yes, no or unknown, and only say yes with proof. Then fix the three most important gaps.
```

That is it. Nothing to install.

**Want it always on in Claude Code?** Install it as a plugin:

```text
/plugin marketplace add hyperscrap/recipe
/plugin install game-recipe@hyperscrap
```

Then just say *"use the game recipe on my game"*. Claude scores each point yes, no or unknown, asks for proof, and fixes the first three gaps.

---

Hi, I'm Hugo. I run [Hyperscrap](https://hyperscrap.com/), a small game studio in Malmö, Sweden.

We make co-op games for one to four friends. We build them with Claude, and one written recipe that every game has to pass.

This is that recipe. All of it. It is free.

If it helps you, a ⭐ helps us. It is how other developers find it.

## What it is

A long checklist. Each point says one thing a good game does, and how to prove it.

> **GP3 · One verb first.** The main verb is fun in an empty room with nothing to win. Other verbs come only after that.
> *Test: 30 seconds of only the verb, and you want to go on.*

A point only gets a yes when the test is proven with a picture, a clip or a measurement. "It looks right in the code" does not count.

It covers the idea, gameplay, co-op, characters, art, levels, story, sound, menus, money, netcode, clips, and what makes someone press buy.

**New: the trailer recipe.** [`TRAILERS.md`](TRAILERS.md) is what we learned from 112 trailers of games like ours: how long, what goes in the first second, how to write the few words on screen, four templates (co-op chaos, loops, horror, cozy) and a checklist an AI can follow to cut a trailer from your gameplay recordings.

## What we have built with it

Every game here is held to the same recipe. They are all in development. Click a picture to see more.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://hyperscrap.com/#game=hot-beans"><img src="assets/hot-beans.jpg" alt="Hot Beans, a co-op farming game"></a>
<h3>Hot Beans</h3>
Work the farm by hand, load the plane, chase off the thieves, buy the next machine.<br><br>
<img src="assets/hot-beans.gif" alt="Hot Beans gameplay" width="100%">
</td>
<td width="50%" valign="top">
<a href="https://hyperscrap.com/#game=tivolit"><img src="assets/tivolit.jpg" alt="Tivolit, a co-op physics game"></a>
<h3>Tivolit</h3>
Take down a whole funfair in one night. Every ride still runs while you unbolt it.<br><br>
<img src="assets/tivolit.gif" alt="Tivolit gameplay" width="100%">
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://hyperscrap.com/#game=meteorite"><img src="assets/meteorite.jpg" alt="Do Not Feed the Meteorite, a co-op mining game"></a>
<h3>Do Not Feed the Meteorite</h3>
A meteorite landed in the park. Your crew had the cheapest bid to remove it.<br><br>
<img src="assets/meteorite.gif" alt="Do Not Feed the Meteorite gameplay" width="100%">
</td>
<td width="50%" valign="top">
<a href="https://hyperscrap.com/#game=mild-panic"><img src="assets/mild-panic.jpg" alt="Mild Panic, a party game"></a>
<h3>Mild Panic</h3>
Four grown men in cheap onesies compete in tiny, stupid minigames.<br><br>
<img src="assets/mild-panic.gif" alt="Mild Panic gameplay" width="100%">
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://hyperscrap.com/#game=multi-planetary"><img src="assets/multi-planetary.jpg" alt="Multi-Planetary, a co-op space game"></a>
<h3>Multi-Planetary</h3>
Dig up scrap, build a rocket with your crew, and try to leave the planet.<br><br>
<img src="assets/multi-planetary.gif" alt="Multi-Planetary gameplay" width="100%">
</td>
<td width="50%" valign="top">
<a href="https://hyperscrap.com/#game=spearfishing"><img src="assets/spearfishing.jpg" alt="Spearfishing Simulator, a co-op diving game"></a>
<h3>Spearfishing Simulator</h3>
Freedive between islands with a harpoon. Catch fish, sell them, buy better gear.<br><br>
<img src="assets/spearfishing.gif" alt="Spearfishing Simulator gameplay" width="100%">
</td>
</tr>
</table>

More on the way: [Wreck the House](https://hyperscrap.com/#game=wreck-the-house), [Find the Ring](https://hyperscrap.com/#game=find-the-ring), [Snaplings](https://hyperscrap.com/#game=snaplings).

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

**Copy the file.** Put [`RECIPE.md`](RECIPE.md) in your repo. It is plain text, so it works the same in Cursor, Codex and other agents.

**No AI?** Read "The first twelve" above, then the part that fits what you are building this week.

## Is it only for co-op games?

We wrote it for small co-op games, because that is what we make. Those parts are marked.

Most of it is not about co-op. One clear job, a verb that feels good, a first purchase that matters, proof before you say done. That holds for an indie game, an AA game, or any project where quality matters.

Take what fits. Skip the rest.

## A fair warning

None of these games is released yet. The recipe is how we work, not a promise that it sells. We will share real numbers here when we have them.

## Made a game with it?

Add this badge to your README. It links back here, so other developers can find the recipe too.

[![Made with the Hyperscrap Recipe](https://img.shields.io/badge/made%20with-the%20Hyperscrap%20Recipe-ff6a00)](https://github.com/hyperscrap/recipe)

```markdown
[![Made with the Hyperscrap Recipe](https://img.shields.io/badge/made%20with-the%20Hyperscrap%20Recipe-ff6a00)](https://github.com/hyperscrap/recipe)
```

Then tell us on [X](https://x.com/hyperscrap). We would love to play it.

## FAQ

**What is the Hyperscrap Recipe?**
A free, open game design checklist: 497 checks, each with a test you can prove with a screenshot, clip or measurement. It is made by Hyperscrap, a small co-op game studio in Malmö, Sweden.

**How do I use Claude Code to make a better game?**
Paste the [quick-start prompt](#quick-start) into Claude Code inside your game project, or install the plugin with `/plugin marketplace add hyperscrap/recipe` and then `/plugin install game-recipe@hyperscrap`. Claude scores each point yes, no or unknown and fixes the three biggest gaps.

**Does it work with Cursor, Codex or other AI agents?**
Yes. `RECIPE.md` is plain Markdown, so any AI coding agent can read it.

**Does it work with Unity, Godot or Unreal?**
Yes. The checks are about what the player sees and feels, not about the engine.

**Is it free for commercial games?**
Yes. It is CC BY 4.0. Credit it as "The Hyperscrap Recipe (github.com/hyperscrap/recipe)".

**What games are made with it?**
Our own six co-op games: Spearfishing Simulator, Hot Beans, Do Not Feed the Meteorite, Tivolit, Multi-Planetary and Mild Panic. All are in development, see [what we have built with it](#what-we-have-built-with-it). Made one yourself? [Tell us](#made-a-game-with-it).

## Help make it better

Found a point that is wrong, or one we missed? Open an issue or a pull request. Translations are very welcome.

## Licence

The recipe is free to use under [CC BY 4.0](LICENSE). Copy it, change it, use it in your own games, even commercial ones. Just say it is from the Hyperscrap Recipe, with a link back here.

## Say hi

- Website: [hyperscrap.com](https://hyperscrap.com/)
- X: [@hyperscrap](https://x.com/hyperscrap)
- Steam: [Hyperscrap group](https://steamcommunity.com/groups/hyperscrap)
- Mail: hi@hyperscrap.com

Thank you for reading.

Hugo
