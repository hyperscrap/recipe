<p align="center">
  <a href="https://hyperscrap.com/"><img src="assets/hero.jpg" alt="Six co-op games built with the Hyperscrap game development recipe" width="100%"></a>
</p>

<h1 align="center">The Hyperscrap Recipe</h1>

<p align="center">
  <b>An open game development recipe: 476 checks for making a game people want to buy.</b><br>
  Every check has a test. Use it for indie games, AA games, or any project you want to be really good.
</p>

<p align="center">
  <b>Works with Claude.</b> Add one file to your project and ask Claude to check your game against it.
</p>

<p align="center">
  <a href="RECIPE.md"><b>Read the recipe</b></a> ·
  <a href="https://hyperscrap.com/">See the games</a> ·
  <a href="https://x.com/hyperscrap">Follow on X</a>
</p>

---

Hi, I'm Hugo. I run [Hyperscrap](https://hyperscrap.com/), a small game studio in Malmö, Sweden.

We make co-op games for one to four friends. We build them with AI coding agents, and one written recipe that every game has to pass.

This is that recipe. All of it. It is free.

If it helps you, a ⭐ helps us. It is how other developers find it.

## What it is

A long checklist. Each point says one thing a good game does, and how to prove it.

> **GP3 · One verb first.** The main verb is fun in an empty room with nothing to win. Other verbs come only after that.
> *Test: 30 seconds of only the verb, and you want to go on.*

A point only gets a yes when the test is proven with a picture, a clip or a measurement. "It looks right in the code" does not count.

It covers the idea, gameplay, co-op, characters, art, levels, story, sound, menus, money, netcode, clips, and what makes someone press buy.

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

## Use it with Claude

It is one file. There is nothing to install.

1. Copy [`RECIPE.md`](RECIPE.md) into your game's folder.
2. Open the folder in [Claude Code](https://claude.com/claude-code).
3. Paste this:

```text
Read RECIPE.md. Score this game against every point: yes, no or unknown.
A yes needs proof: a picture, a clip or a measurement.
Then fix the first three "no" points and score again.
```

That is the whole setup. Claude now builds your game against the same checks we use.

Want it on every time? Add one line to your `CLAUDE.md`:

```text
Before you say a feature is done, check it against RECIPE.md and show the proof.
```

It is plain text, so it works the same way in Cursor, Codex and other coding agents.

**No AI?** Read "The first twelve" above, then the part that fits what you are building this week.

## Is it only for co-op games?

We wrote it for small co-op games, because that is what we make. Those parts are marked.

Most of it is not about co-op. One clear job, a verb that feels good, a first purchase that matters, proof before you say done. That holds for an indie game, an AA game, or any project where quality matters.

Take what fits. Skip the rest.

## A fair warning

None of these games is released yet. The recipe is how we work, not a promise that it sells. We will share real numbers here when we have them.

## Licence

The recipe is free to use under [CC BY 4.0](LICENSE). Copy it, change it, use it in your own games, even commercial ones. Just mention Hyperscrap with a link back here.

## Say hi

- Website: [hyperscrap.com](https://hyperscrap.com/)
- X: [@hyperscrap](https://x.com/hyperscrap)
- Steam: [Hyperscrap group](https://steamcommunity.com/groups/hyperscrap)
- Mail: hi@hyperscrap.com

Found a point that is wrong, or one we missed? Open an issue. We read all of them.

Thank you for reading.

Hugo
