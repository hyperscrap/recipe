<p align="center">
  <a href="https://hyperscrap.com/"><img src="assets/hero.jpg" alt="Hyperscrap key art: Hot Beans, Tivolit, Do Not Feed the Meteorite, Mild Panic, Multi-Planetary and Wreck the House" width="100%"></a>
</p>

<h1 align="center">The Game Recipe</h1>

<p align="center"><i>for your agent · by Hyperscrap</i></p>

<p align="center">
  <b>An open-source game design system for making games that are actually fun.</b><br>
  Start with a move someone wants to try twice.<br>
  Try the same playable moment before and after one change.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-CC%20BY%204.0-2ea44f" alt="Licence CC BY 4.0"></a>
  <a href="#install-the-skill"><img src="https://img.shields.io/badge/works%20with-Codex-17644c" alt="Works with Codex"></a>
  <a href="#install-the-skill"><img src="https://img.shields.io/badge/works%20with-Claude%20Code-d97757" alt="Works with Claude Code"></a>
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

Open [the interactive guide](https://hyperscrap.com/recipe) or read [RECIPE.md](RECIPE.md). Choose the game, the platform and the shortest stretch that would tell you something useful. Work on one game at a time.

**How can I mess with my friends?** Ask this for every game. In the first shared round, let the same move help a friend or spoil their plan. Give them a chance to get even and a way to keep playing. Try [GP36](RECIPE.md#the-core).

### Try one test

In Hot Beans, the player was already holding a coffee sack. An outside camera showed a gap between both gloves and the bag. We attached the bag to the hands. Then a friend picked up the player, the arms flew apart and the bag went through the player’s face. Try **AS13** on your game.

```text
Pick up one object, turn and drop it. Repeat while another action interrupts the carry. Compare the last held frame with the first free frame from the side. Show where the hands touch. If the view is wrong, keep the original aim and landing spot. Tell me which parts you could actually run.
```

| What you saw | Try this first |
| --- | --- |
| I can’t mess with my friends | [Let a friend get even](skills/game-recipe/references/field-tests.md#let-a-friend-get-even) |
| My friend joined and stood still | [Time the first useful choice](skills/game-recipe/references/field-tests.md#a-friend-joined-and-stood-still) |
| The jump feels late | [Replay the same presses at two rates](skills/game-recipe/references/field-tests.md#the-jump-feels-late) |
| I forgot the controls | [Hold for help during play](skills/game-recipe/references/field-tests.md#hold-for-help-during-play) |
| The settings do not fit | [Try each graphics step](skills/game-recipe/references/field-tests.md#try-each-graphics-step) |
| I cannot find Close game | [Close the game from pause](skills/game-recipe/references/field-tests.md#close-the-game-from-pause) |
| Friends across the map can hear me | [Hold to talk nearby](skills/game-recipe/references/field-tests.md#hold-to-talk-nearby) |
| Esc opens another menu | [Close one layer](skills/game-recipe/references/field-tests.md#close-one-layer) |
| The radio steals my controls | [Walk up to the radio](skills/game-recipe/references/field-tests.md#walk-up-to-the-radio) |
| Four players skip the fun part | [When friends arrive](skills/game-recipe/references/field-tests.md#when-friends-arrive) |
| One click buys twice | [Hold confirm as the menu closes](skills/game-recipe/references/field-tests.md#one-click-buys-twice) |
| My friend said the plane was fine | [Check the same fault twice](skills/game-recipe/references/field-tests.md#check-the-same-fault-twice) |
| Everyone left the controls | [Walk away from the wheel](skills/game-recipe/references/field-tests.md#walk-away-from-the-wheel) |
| The cart looks full but I cannot take anything | [Serve the last drink](skills/game-recipe/references/field-tests.md#serve-the-last-drink) |
| We put the fire out and nothing works | [Fit the spare from the shop](skills/game-recipe/references/field-tests.md#fit-the-spare-from-the-shop) |
| Every arrival feels the same | [Take the crew home](skills/game-recipe/references/field-tests.md#take-the-crew-home) |
| We have an idea and no game yet | [Give one choice two outcomes](skills/game-recipe/references/field-tests.md#i-have-an-idea-but-no-game-yet) |

[All twenty-one short playtests](skills/game-recipe/references/field-tests.md) · [Install the skill](#install-the-skill) · [Find a check by symptom](RECIPE.md#when-it-feels-wrong)

### The one-liner

```text
Use The Game Recipe at https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md in this game project. Start with one playable moment. In shared play, check how friends can mess with each other (GP36). Find the first place a player hesitates, loses control or risks losing progress. Tell me what they tried, what happened and what you expect instead. Choose one change, test it on the same route and show the result. Mark anything you could not verify as unknown. Stay within the changes I have authorised.
```

### 1) Build a new game from scratch

```text
Use The Game Recipe at https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md. Start with my idea in one sentence. Build the smallest playable sequence where my idea could fail. Use familiar controls and an original decision. Give the player a second attempt, a visible result and a clean stop. Test the modes the game promises. Give friends a way to make trouble and get even in the first round (GP36). Tell me what needs a real player.
```

### 2) Upgrade an existing game

```text
Use The Game Recipe at https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md. Read “Start with one playable moment” and “When it feels wrong”. Describe a problem in the version a player gets. In shared modes, check how friends can spoil each other’s plans and recover (GP36). Keep the route and reward the same. Try one change that could prove your diagnosis wrong. Compare both attempts, check an interruption and a return, then keep, revise or drop the change. Preserve unrelated work.
```

### 3) Prepare a game for Hyperscrap

```text
Read “Games in the browser” in https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md and the current SDK contract at https://hyperscrap.com/docs. Check cold start, input, pause and resume, local saves, recovery and the exact modes advertised. In shared play, test an invitation with two clients and a prank in both directions (GP36). Verify account transfer on a second device before promising it. Prepare the game locally and report what is still unverified.
```

### Install the skill

**Codex** · In Codex, ask the skill installer to install the folder.

```text
$skill-installer install https://github.com/hyperscrap/recipe/tree/main/skills/game-recipe
```

Restart Codex and open your game project. For a project-local install, copy [the whole game-recipe folder](skills/game-recipe) into `.agents/skills/` in the game project. Keep the `references` folder with it. The short playtests work offline.

```text
$game-recipe My friend joins halfway through and just stands there. Check the first useful choice. Separate what two clients show from what needs a new player.
```

**Claude Code** · Install the plugin and open your game project.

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

Version 1.14.1 includes 680 individually named checks. Choose the ones that can change a decision in your game. The coffee farm is one case study. A short race, a quiet exploration game and a long co-op project need different evidence.

> **GP3 · One move first.** Let someone play with the main action before asking them to earn anything. A second attempt should leave room to try something different.
>
> Give the player thirty seconds with one object. Let them stop. Record what they tried and whether they start another attempt without a prompt.

A screenshot shows layout. A recording shows movement. A measurement shows timing. To see what players learn, let them play. Track a later visit separately when the question is whether they return.

## Games in the browser

For a browser port, start with WB18. Play the same action in the original and the browser. Check the first visible input, keyboard and pointer focus, Esc, controller support and recovery from interrupted loading. Compare the same route in a busy scene across the hardware the game supports. Lighting tests LT1–LT6 cover object contact, readable materials and movement between bright and dark places.

For games that also offer downloads, use DX1–DX3. A link should open a compatible version or explain the installation. A game might support the web directly, recommend an install for better graphics or need a download. Account support and shared rooms need a round trip on the promised devices.

## What we have built with it

The games below are in development. See the latest availability and test invitations at [hyperscrap.com](https://hyperscrap.com/). Click a clip to see more.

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

Use the first twelve for a physical co-op game. Keep only the questions that match the promise you made to the player.

1. **Describe the promise.** Say what the player does and why it might be fun. (A1)
2. **Show one change.** Let them see the job take shape without a progress panel. (GP1)
3. **Let the action carry a second turn.** Try the same move with the rewards off. (GP3)
4. **Make skill visible.** Give a returning player a faster or more expressive route. (GP21)
5. **Read the character.** Show what a friend is doing from a distance. (B1)
6. **Let friends mess with each other.** Try the same move to help, get in the way and get even. Let either player get back to the job. (GP36, D2)
7. **Change each other's plans.** Give both people a useful decision. (CO3)
8. **Show the way.** Use shape, light and motion before a long explanation. Keep accessible prompts available. (W5)
9. **Recover.** Let someone put a mistake right while they still understand what happened. (GP11)
10. **Feel progress.** Try the same task before and after an upgrade or a new technique. (F3)
11. **Leave a question open.** Let the player point out something worth a return trip. (F4)
12. **Prove it in the real game.** Start from a shared link or a fresh install, finish a short sequence and stop safely. (QA1, QA9)

Write down the point where someone wanted another try, or the reason they chose to stop.

## Other ways to use it

**Always check before "done".** Add one line to your project's `CLAUDE.md` or `AGENTS.md`:

```text
Before you say a feature is done, check it against https://github.com/hyperscrap/recipe and show the proof.
```

**Copy the file.** Put [`RECIPE.md`](RECIPE.md) in your repo. It is plain text, so it works the same in ChatGPT, Cursor, Gemini, Codex and other agents. Build from it, or score with it.

**Working by hand?** Try one action from a fresh start. Use the first twelve to choose a focused comparison.

## Is it only for co-op games?

We wrote it for small co-op games, because that is what we make. Those parts are marked.

Start with a clear action, an immediate response and evidence from play. If the game has a shop, check what changes after a purchase. That holds for an indie game, an AA game, or any project where quality matters.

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
Paste the [upgrade prompt](#2-upgrade-an-existing-game) into your game project. Record the version, the problem and the result of one change. Report missing evidence as unknown.

**Does it work with ChatGPT, Cursor, Gemini or other AI agents?**
Yes. `RECIPE.md` is plain Markdown, so any AI that can read a link or a file can use it.

**Does it work for browser games?**
Yes. The browser chapter covers mouse input, a lost connection, fullscreen, invitations and local progress. The desktop chapter covers install choices, interrupted updates and switching devices.

**How do I get my game onto hyperscrap.com?**
Paste the [prepare prompt](#3-prepare-a-game-for-hyperscrap) into your game's project. It asks the agent to compare the [SDK](https://hyperscrap.com/docs) with the game’s loading, input, saves, invitations and exit. Check the result in the browser before making a release claim.

**Does it work with Unity, Godot, Unreal or the web?**
Yes. The points are about what the player sees and feels, not about the engine.

**Is it free for commercial games?**
Yes. It is CC BY 4.0. Credit it as "The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe)".

**What games are made with it?**
See [the studio’s games](https://hyperscrap.com/#games) for the current line-up and playtest status. Made one yourself? [Tell us](#made-a-game-with-it).

## Thanks

Some checks in 1.11.0 (GP31, GP32, W27, W28, ST21, CH20, FX13 to FX15, PF15 to PF18, SN12, SN13, MU15, U47, U48, EC25, PL12, Q18, QA11, QA12) were prompted by [GameDev Craft](https://github.com/ndragun92/gamedev-craft) by Nemanja Dragun (MIT), a set of lessons from making two games. We rewrote them in our own words and tests.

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
