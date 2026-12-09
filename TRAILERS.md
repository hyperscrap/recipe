_The trailer recipe · version 9 Dec 2026_

# The Hyperscrap trailer recipe: how we cut a trailer that sells

> Part of **The Hyperscrap Recipe** by Hugo at [Hyperscrap](https://hyperscrap.com) · [github.com/hyperscrap/recipe](https://github.com/hyperscrap/recipe) · free under CC BY 4.0. Credit line: "The Hyperscrap Recipe (github.com/hyperscrap/recipe)".

Our own trailers were not good enough, so we went and looked at the ones that worked. We measured 112 trailers of games like ours: co-op chaos, horror with friends, shop and factory loops, cozy games and survival games. We watched 13 of them frame by frame. This file is what we learned, written so a person or an AI can cut a trailer from raw gameplay recordings and get it right the first time.

The clip rules in `RECIPE.md` ("Marketing clips", CL1 to CL16) still hold for short clips. This file is for the trailer: the 45 to 120 second video at the top of the Steam page, on YouTube and at a showcase.

Every point has a test, like the rest of the recipe. A yes needs proof: the exported file, a contact sheet or a measurement.

## How we looked
_So you can check us_

- **112 trailers.** For each game we took the most watched trailer on YouTube on 8 Dec 2026 and wrote down its length, views and channel. The full list, with links, is at the bottom.
- **13 frame by frame.** One frame per second, laid out as a contact sheet: PEAK, R.E.P.O., Lethal Company, Content Warning, Schedule I, Dave the Diver, RV There Yet?, WEBFISHING, Supermarket Simulator, PowerWash Simulator, Murky Divers, Overcooked! 2 and Unpacking. That shows where the first gameplay is, where the title comes, how long shots last, what text is on screen and how it ends.
- **What Steam asks for.** [Steamworks trailer guide](https://partner.steamgames.com/doc/store/trailer?language=english).
- **What trailer editors say.** Derek Lieu in [PC Gamer](https://www.pcgamer.com/the-art-of-making-effective-game-trailers) and [GameDiscoverCo](https://newsletter.gamediscover.co/p/game-trailers-breaking-down-a-key), Chris Zukowski in [Game Developer](https://gamedeveloper.com/business/the-simplest-trailer-to-make-for-your-steam-page), and [Game World Observer](https://gameworldobserver.com/2022/09/22/common-game-trailer-mistkaes-indie-developers-steam) on common mistakes.

Views depend on the channel, the year and the game more than on the cut. We use them only to pick which trailers to study, never as proof that a cut works.

## What we saw
_The numbers_

**Length.** The median trailer is 88 seconds. Three in four are between 45 and 120 seconds.

| Kind | Trailers | Median length | Shortest | Longest |
|---|---|---|---|---|
| Co-op chaos and party | 27 | 78 s | 21 s | 3:12 |
| Horror, alone or with friends | 18 | 72 s | 39 s | 3:42 |
| Shop, factory and job loops | 28 | 92 s | 37 s | 4:23 |
| Cozy | 12 | 94 s | 49 s | 3:09 |
| Survival and adventure | 21 | 113 s | 47 s | 2:36 |

The friend games are the shortest. The longest ones (It Takes Two, Split Fiction, Phasmophobia's first trailer, Hardspace: Shipbreaker) are gameplay walk-throughs, a second kind of trailer.

**The first seconds.** In 9 of the 13 we studied, the game is on screen within the first second. PEAK shows climbing before its studio logos at 3 seconds. Dave the Diver is underwater from frame 0 and shows its title at 6 seconds. RV There Yet? opens on hands holding a map, with friends in the car. Lethal Company opens on its in-world job ad and is in the game by second 3. The other three open on something else: a press logo (an IGN re-upload of R.E.P.O.), a release card (Murky Divers), and seven seconds of rating and platform logos (Overcooked! 2 on a console channel).

**The title.** Most of them hold the title back. Schedule I shows its name at 80 seconds of 82. PEAK at 81 of 91. Lethal Company at 46 of 52. Only the story-heavy ones put it up front.

**Text on screen.** Schedule I, RV There Yet? and Supermarket Simulator have no words at all until the end card. Where there are words, they are few and they sound like someone in the game's world: Lethal Company is a cheerful job ad ("The Company is hiring!", "It's easy!") over footage that gets darker. PowerWash Simulator is a mock action-movie trailer about dirt. WEBFISHING's jokes are the players' own chat bubbles. Overcooked! 2 uses cards of one to three words ("Local", "Crazy kitchens").

**Pace.** Co-op and horror cut every one to two seconds. Shop and factory loops hold two to three seconds, long enough to see a hand do the job. Cozy games hold four to eight seconds (Unpacking).

**The shape.** Almost all of them grow. PEAK climbs from beach to jungle to snow to lava. Schedule I goes from one plant in a desert trailer to whole rows, a town and police. Supermarket Simulator goes from one shelf to a full shop. Dave the Diver swaps day dives and night sushi shifts, each time a bit bigger.

**The end.** Title, one line, platform logo. "Out now", "Wishlist on Steam" or a date. Some hold it far too long (WEBFISHING 10 seconds, Murky Divers 12).

**What Steam does with it.** Steam makes a six second loop from the first trailer out of six one second pieces, and you can't choose them. In the Discovery Queue a player may see only about ten seconds, often with the sound off. So every second has to read alone and without sound.

## The rules

### A. Before you cut

- **TR1 · One trailer, one job.** The first trailer on the Steam page shows the game being played. Story, lore and dev talk go in a second trailer, or nowhere.<br>*Test: mute it and skip to any second. You see someone playing.*

- **TR2 · Record far more than you need.** At least 30 minutes of raw play for 90 seconds of trailer. Record clean: no debug text, no frame drops, a steady camera, 1080p or higher at 60 frames per second.<br>*Test: a list of the recordings with their length.*

- **TR3 · Write the moments down first.** Watch the recordings and log every moment worth keeping: file, start, end, one line on what happens, and how good it is from 1 to 3. Only 3s go in the first 15 seconds.<br>*Test: the log exists before the edit starts.*

- **TR4 · Pick the template.** Choose one of the four below by asking what the player wants most: to laugh with friends, to watch a business grow, to be scared, or to relax. A game that mixes two picks the main one and borrows one beat from the other.<br>*Test: the template is named at the top of the edit list.*

- **TR5 · Only finished-looking footage.** Every shot passes the recipe's still rules (no grey boxes, no glitches, no clipping). If a shot needs an excuse, cut it.<br>*Test: a contact sheet at one frame per second, looked at by a person or an AI, with no frame flagged.*

### B. The first five seconds

- **TR6 · The game in the first second.** No logo, no black, no title, no rating card. A hand, a tool, a friend or a monster, moving.<br>*Test: frame 0 is gameplay.*

- **TR7 · Something happens before second three.** A friend falls, a fish is hit, a shelf fills up, a light goes out. Not a camera flying over a landscape.<br>*Test: describe second 0 to 3 in one sentence with a verb in it.*

- **TR8 · It reads with the sound off.** The opening must make sense muted, because Steam and social feeds often play it that way.<br>*Test: show the first ten seconds muted to someone who doesn't know the game. They say what you do in it.*

- **TR9 · Studio logo late or small.** Nobody knows our logo yet. Put it in the end card, or as one second after the hook at the earliest.<br>*Test: no logo before second 3.*

### C. The middle

- **TR10 · Start with one verb, then add.** Show the main action alone, then the same action with a tool, then with a friend, then bigger. Like a tutorial that speeds up.<br>*Test: write the beats as a list. Each one adds one thing to the one before.*

- **TR11 · It has to grow.** Bigger place, more stuff, more friends, more danger, every 10 to 15 seconds. The last third shows something the first third did not hint at.<br>*Test: put a frame from 10 %, 50 % and 90 % side by side. The third is clearly bigger.*

- **TR12 · Show one full loop.** Do the job, get paid, buy something, do the job better. A viewer should be able to tell you the loop after one watch.<br>*Test: the viewer can say the loop back.*

- **TR13 · Each shot, one idea.** Hold a shot until the idea lands, then cut. Co-op and horror: one to two seconds. Loops and jobs: two to three. Cozy: three to six.<br>*Test: median shot length, measured with scene detection, is in the range for the template.*

- **TR14 · Highs need lows.** One or two quiet beats, a second of calm before the big moment. Lows only work because the highs come after.<br>*Test: point at the quiet beat.*

- **TR15 · Never three of the same.** No shot type more than three times in a row. Five fishing shots in a row is a feeling of "that's all it is".<br>*Test: the edit list has no run of four similar shots.*

- **TR16 · The friend is on screen.** In a co-op game, most shots show another player doing something: helping, failing, being thrown. The best moment is between two players.<br>*Test: count shots with two or more players. More than half.*

- **TR17 · Keep the HUD if it helps.** Money going up, a timer, a counter: these tell the story without words. Hide debug text and anything that explains with a paragraph.<br>*Test: no frame has more than one line of game text you have to read.*

### D. Words on screen

- **TR18 · Words are rare.** Zero to four text cards in the whole trailer. Many hits have none until the end.<br>*Test: count them.*

- **TR19 · Write like a person talks.** A card says a plain fact, or says it in a voice from the game's world. Read it out loud to a friend. If it sounds like an ad, a movie poster or a bot, cut it.<br>Good: "1 to 4 players", "Online co-op", "Catch it, sell it, buy a bigger boat", "The Company is hiring!" (said by the company in the game).<br>Never: "Ruin your friends", "Unleash chaos", "An epic adventure awaits", "Like never before", "The ultimate co-op experience", "Dive into…", any word in all caps for drama.<br>*Test: a person who has not seen the script reads each card aloud. None of them makes them wince.*

- **TR20 · Short.** A card is at most six words and stays on screen at least one second plus 0.3 seconds per word.<br>*Test: measure.*

- **TR21 · Same look every time.** One font, one size, one place on screen, inside the safe area (5 % from every edge). It looks like the game's own UI.<br>*Test: contact sheet; every card sits in the same spot.*

- **TR22 · No reviews or awards we don't have.** Laurels and quotes only when they are real and better known than the game.<br>*Test: each quote links to its source.*

### E. Sound

- **TR23 · Cut to the music.** Pick the track first. Cuts land on beats, the big moment lands on the drop, the title lands on the last hit.<br>*Test: a waveform with the cuts marked.*

- **TR24 · One track, with a lift.** It starts small, grows with the footage and stops dead before the title or under the last joke.<br>*Test: the music is louder and fuller in the last third than in the first.*

- **TR25 · The game's sounds stay in.** Hits, splashes, coins, screams and footsteps play over the music. A silent world under music feels fake.<br>*Test: three game sounds you can hear clearly over the music.*

- **TR26 · Voices are short and real.** Breaths, a laugh, one or two short lines from the game, with subtitles. No narrator explaining the game.<br>*Test: every spoken line has a subtitle and is under eight words.*

- **TR27 · Loud enough, never clipping.** About -14 LUFS for the whole trailer, peaks under -1 dB.<br>*Test: `ffmpeg -i trailer.mp4 -af loudnorm=print_format=summary -f null -` reports it.*

### F. The end

- **TR28 · End on the best laugh or the biggest moment, then the title.** The last shot of play is the one people will share.<br>*Test: the last gameplay shot is rated 3 in the moment log.*

- **TR29 · The end card answers four questions.** Name, what you can do (Wishlist on Steam, or Out now), how many players, and the date or price. Nothing else.<br>*Test: a stranger can answer "what is it called, where do I get it, can I play with friends, when" from the end card alone.*

- **TR30 · Hold it three to five seconds.** Longer only on YouTube, where an end screen needs 5 to 20 seconds.<br>*Test: measure.*

### G. Versions and delivery

- **TR31 · The right length.** Steam: 45 to 95 seconds. Showcase: 30 or 60 seconds, exactly what they ask. Short-video apps: 15 to 30 seconds, upright.<br>*Test: one file per channel, each in its range.*

- **TR32 · Upright is its own cut.** For 9:16, choose shots where the action is in the middle, or re-record in upright. Never a wide picture with black bars.<br>*Test: no bars, and the action is inside the middle third.*

- **TR33 · Files Steam likes.** 1920 × 1080, 30 or 60 fps, H.264 at 5,000 kbps or more, AAC stereo at 48 kHz, .mp4. The poster frame is a frame from the video with no text.<br>*Test: `ffprobe` shows these values.*

- **TR34 · The first trailer is the first on the page.** Steam shows two trailers before the screenshots and builds its micro trailer from the first one. Put the best gameplay trailer first, and remove old ones.<br>*Test: a screenshot of the store page.*

- **TR35 · Three people watch it before it goes up.** One who knows the game, one who doesn't, one with the sound off. Ask each: what do you do in this game, and who would you play it with?<br>*Test: their answers, written down.*

## The four templates

Times are for a 75 to 90 second Steam trailer. Scale them for other lengths. Every template starts and ends the same way: gameplay in the first second, title at the end.

### 1. Co-op chaos
_PEAK, R.E.P.O., RV There Yet?, Content Warning_

What sells: friends being bad at something together.

| Time | Beat | What to show |
|---|---|---|
| 0–3 s | The hook | Two players and one thing going wrong at once. A fall, a drop, a slap. |
| 3–8 s | Who and where | The crew in the place, wide enough to see everyone. Logo here at the earliest. |
| 8–25 s | The job | The main verb, done together. One shot of it going right. |
| 25–45 s | It goes wrong | Three short fails in a row, each a different kind: physics, a friend, the world. |
| 45–50 s | Calm | One quiet second: a view, a breath, players looking at each other. |
| 50–70 s | Bigger | New place, new danger, more players. Cuts get faster. |
| 70–78 s | The best moment | The one clip people will share. Let it play out. |
| 78–85 s | End card | Title, "1 to 4 players · online co-op", Wishlist on Steam. |

Text: none, or one line in the game's own voice. Music: playful and bouncy, with a stop for the last joke.

### 2. Loops: shop, factory, job and tycoon
_Schedule I, Supermarket Simulator, Dave the Diver, PowerWash Simulator_

What sells: watching a small thing get big, and the feel of the job itself.

| Time | Beat | What to show |
|---|---|---|
| 0–3 s | The hook | The most satisfying moment of the job, close up. A fish hit, a sack thrown, dirt washed off. |
| 3–10 s | Small start | Bare hands, a tiny place, almost nothing. |
| 10–30 s | The loop | Do it, sell it, get paid, buy a tool. One full turn, two to three seconds per step. |
| 30–55 s | Growth | The same place bigger and fuller. Show before and after of one spot. |
| 55–70 s | Trouble | What gets in the way: thieves, a storm, the police, a shark. |
| 70–80 s | The big version | The most built-up state you have. Friends running the whole thing. |
| 80–86 s | End card | Title, one plain line about the loop, Wishlist on Steam. |

Text: zero to two cards. The HUD (money, a counter) tells the story. Music: steady beat that builds; the sounds of the job loud on top.

### 3. Horror
_Lethal Company, R.E.P.O., Content Warning, Murky Divers_

What sells: dread, then a scare, then (with friends) a laugh.

| Time | Beat | What to show |
|---|---|---|
| 0–3 s | The hook | Something wrong in a normal place. A sound, a light going out, a friend who stops answering. |
| 3–15 s | The cover | The job, made to look easy. In-world voice works here: an ad, a radio, a boss. |
| 15–40 s | Going in | Dark, slow, long shots. Footsteps and breath, little music. |
| 40–55 s | The turn | The first look at the monster. Fast cuts, a scream, a cut to black. |
| 55–65 s | With friends | A scared friend, a dropped item, a laugh. In co-op horror the joke is half the pitch. |
| 65–70 s | Last scare | One more, then hard cut to the title. |
| 70–75 s | End card | Title, Wishlist on Steam, a date. |

Text: none, or cards in the voice of the world. Music: almost silent, then hits. Never show the whole monster in good light.

### 4. Cozy
_WEBFISHING, Unpacking, Stardew Valley, Cast n Chill_

What sells: a place you want to be in, and a small action that feels nice.

| Time | Beat | What to show |
|---|---|---|
| 0–4 s | The hook | The nicest small action in the game, close. A cast, a catch, an item put on a shelf. |
| 4–20 s | The place | Three or four long, calm shots of where you are. Weather, light, time of day. |
| 20–50 s | The days | The things you do, one per shot: catch, cook, decorate, talk. |
| 50–70 s | It becomes yours | The place before and after you made it yours. Friends there with you. |
| 70–85 s | A small moment | One quiet, sweet beat. A sunset, a shared catch. |
| 85–92 s | End card | Title, Wishlist on Steam. |

Text: almost none. Shots hold three to six seconds. Music: warm, soft, one instrument up front.

### Our games

| Game | Main template | Borrow from |
|---|---|---|
| Spear Buddies | Loops (dive, catch, sell, buy a bigger boat) | Co-op chaos: a friend in the way of the shot |
| Hot Beans | Loops (make, guard, load, get paid) | Co-op chaos: thieves and friends thrown |
| Tivolit | Loops (build the park, watch it fill) | Cozy: the park at dusk |
| Do Not Feed the Meteorite | Co-op chaos | Horror: the thing in the crater |
| Multi-Planetary | Loops | Co-op chaos |

## The checklist for an AI cutting a trailer

Follow this in order. Write every output to a folder named `trailer/` with today's date.

1. **Read this file and pick the template.** Write it at the top of `trailer/edit.md` with one sentence on why (TR4).
2. **List the footage.** For every recording: file, length, resolution, frame rate (`ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate file.mp4`). Under 30 minutes in total: ask for more recordings before you go on (TR2).
3. **Make contact sheets.** One per recording, one frame per second: `ffmpeg -i in.mp4 -vf "fps=1,scale=192:-1,tile=10x10" sheet_%02d.jpg`. Look at every sheet.
4. **Find the cuts and the moments.** Scene changes: `ffmpeg -i in.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | grep pts_time`. Loud moments (hits, screams, splashes): `ffmpeg -i in.mp4 -af "astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.Peak_level" -f null -`. Use both to fill the moment log: file, in, out, what happens, rating 1 to 3 (TR3).
5. **Throw out bad footage.** Remove anything with a glitch, grey box, debug text, stutter or empty world (TR5).
6. **Write the edit list.** Fill the template table with real shots from the log: beat, file, in, out, text card if any. Check TR6 to TR17 against the list before cutting anything.
7. **Pick the music.** One track, the right mood for the template, cleared for use. Mark its beats and its drop (TR23, TR24).
8. **Write the cards.** Zero to four. Read each aloud. Check every one against the "Never" list in TR19. When in doubt, leave it out.
9. **Cut it.** Trim each shot with ffmpeg, join with the concat demuxer, lay the music under, keep the game sound on top at a level you can hear (TR25). Cards in the game's font, in the same place, inside the safe area (TR21).
10. **Mix and measure.** Loudness about -14 LUFS, peaks under -1 dB (TR27).
11. **Check it like a viewer.** Make a contact sheet of the finished trailer at one frame per second and look at it. Frame 0 is gameplay. No logo before second 3. It grows. The title is at the end. The end card holds three to five seconds.
12. **Check it muted.** Watch the first ten seconds with no sound. Write one line on what the game is. If you can't, change the opening (TR8).
13. **Make the versions.** Steam 16:9 (TR33), a 30 second cut, and an upright 15 to 30 second cut composed for 9:16 (TR31, TR32).
14. **Score it.** One line per TR point: yes, no or unknown, with the proof. Fix every "no" in TR6, TR7, TR8, TR11, TR19 and TR29 before anyone sees it.
15. **Hand it over.** The files, the contact sheet, the score, and the three questions for the test viewers (TR35). Never upload it publicly yourself.

## The 112 trailers we measured

Most watched trailer per game on YouTube, 8 Dec 2026. Length and views as shown then. Kind: C co-op chaos and party, H horror, L loops (shop, factory, job), Z cozy, S survival and adventure, A action. A star marks the 13 we studied frame by frame.

| Game | Kind | Length | Views | Trailer |
|---|---|---|---|---|
| Among Us | C | 0:31 | 169.7 M | [Beta Launch Trailer](https://www.youtube.com/watch?v=sYvKjZKunyo) (Innersloth) |
| Enshrouded | S | 1:55 | 19.2 M | [Early Access Launch Trailer](https://www.youtube.com/watch?v=BSSIH5L2liI) (Enshrouded) |
| R.E.P.O. ★ | H | 1:05 | 13.6 M | [Official Release Trailer](https://www.youtube.com/watch?v=oSfoK8eSeD8) (IGN) |
| Iron Lung | H | 1:35 | 12.7 M | [Official Trailer (film)](https://www.youtube.com/watch?v=x8E8Ryx49so) (Markiplier) |
| Unrecord | A | 2:19 | 12.4 M | [Early Gameplay Trailer](https://www.youtube.com/watch?v=IK76q13Aqt0) (IGN) |
| Subnautica 2 | S | 2:05 | 11.4 M | [Early Access Cinematic Trailer](https://www.youtube.com/watch?v=8EZhCzFaQuw) (Subnautica) |
| Schedule I ★ | L | 1:23 | 11.3 M | [Reveal Trailer](https://www.youtube.com/watch?v=fR1-GXVPbuo) (Schedule I) |
| It Takes Two | C | 2:52 | 10.7 M | [Official Gameplay Trailer](https://www.youtube.com/watch?v=GAWHzGNcTEw) (Electronic Arts) |
| Sons of the Forest | S | 1:30 | 8.2 M | [Official Gameplay Trailer](https://www.youtube.com/watch?v=IwvhH3islZw) (IGN) |
| PEAK ★ | C | 1:32 | 7.4 M | [Official Launch Trailer](https://www.youtube.com/watch?v=D6io5XZWBHk) (IGN) |
| Totally Reliable Delivery Service | C | 1:50 | 6.3 M | [Google Play Trailer](https://www.youtube.com/watch?v=3_yaUJ2JKLk) (tinyBuild) |
| Split Fiction | C | 3:12 | 5.2 M | [Official Gameplay Reveal Trailer](https://www.youtube.com/watch?v=fcwngWPXQtg) (Electronic Arts) |
| Stardew Valley | Z | 3:09 | 4.9 M | [Trailer](https://www.youtube.com/watch?v=ot7uXNQskhs) (ConcernedApe) |
| Sea of Thieves | S | 1:36 | 4.2 M | [Gameplay Launch Trailer](https://www.youtube.com/watch?v=r5JIBaasuE8) (Sea of Thieves) |
| Untitled Goose Game | C | 2:00 | 4.1 M | [Launch Trailer](https://www.youtube.com/watch?v=9LL2AtHo1gk) (Nintendo of America) |
| Gang Beasts | C | 1:10 | 4.0 M | [Gameplay Trailer](https://www.youtube.com/watch?v=Vz0BriND6pE) (PlayStation) |
| RV There Yet? ★ | C | 1:06 | 3.8 M | [Announcement Trailer](https://www.youtube.com/watch?v=H7mXFwVNX6Y) (Nuggets Entertainment) |
| Totally Accurate Battle Simulator | C | 1:53 | 3.6 M | [Full Release Trailer](https://www.youtube.com/watch?v=ah6OVetEmFQ) (Landfall) |
| The Exit 8 | H | 1:23 | 2.8 M | [Official Trailer (film)](https://www.youtube.com/watch?v=emZZexEJO8c) (Umbrella Entertainment) |
| Thief Simulator | L | 1:35 | 2.6 M | [Official Trailer](https://www.youtube.com/watch?v=x4AuHnNDk9A) (PlayWay) |
| Palworld | S | 1:36 | 2.4 M | [Official Trailer](https://www.youtube.com/watch?v=D9w97KSEAOo) (IGN) |
| Goose Goose Duck | C | 1:13 | 2.2 M | [Gameplay Trailer](https://www.youtube.com/watch?v=XRlC0iXozBY) (Gaggle Studios) |
| The Outlast Trials | H | 1:25 | 2.2 M | [Gameplay Trailer gamescom 2021](https://www.youtube.com/watch?v=0p6G5Q2t_mM) (IGN) |
| Spiritfarer | Z | 2:43 | 2.2 M | [Launch Trailer](https://www.youtube.com/watch?v=4pKJ-NuSjNE) (Nintendo of America) |
| Astroneer | S | 2:25 | 2.0 M | [Release Trailer](https://www.youtube.com/watch?v=0KXQZG7riEs) (System Era) |
| Phasmophobia | H | 3:42 | 1.9 M | [Official Announcement Trailer](https://www.youtube.com/watch?v=sRa9oeo5KiY) (IGN) |
| Human: Fall Flat | C | 1:18 | 1.7 M | [Gameplay Trailer](https://www.youtube.com/watch?v=-Edk59BqSEU) (No Brakes Games) |
| Unpacking ★ | Z | 1:59 | 1.7 M | [Official Launch Trailer](https://www.youtube.com/watch?v=pfCbkH10jmg) (Balor Games) |
| Helldivers 2 | S | 2:05 | 1.6 M | [Official Launch Trailer](https://www.youtube.com/watch?v=UC5EpJR0GBQ) (IGN) |
| Cult of the Lamb | S | 2:05 | 1.5 M | [Trailer Gamescom ONL 2021](https://www.youtube.com/watch?v=ctX3jVORkkk) (GameSpot) |
| Manor Lords | L | 1:58 | 1.5 M | [Release Date Announcement Trailer](https://www.youtube.com/watch?v=edB0J0bS-4s) (Manor Lords) |
| Party Animals | C | 2:04 | 1.5 M | [Official Trailer 2023](https://www.youtube.com/watch?v=Cunvu8b7rj0) (Xbox) |
| Escape the Backrooms | H | 1:06 | 1.5 M | [Launch Trailer](https://www.youtube.com/watch?v=0e-tLJQPe5c) (Nintendo of America) |
| Satisfactory | L | 2:15 | 1.3 M | [Reveal Trailer E3 2018](https://www.youtube.com/watch?v=W_lmP8jYVLs) (Coffee Stain Studios) |
| Internet Cafe Simulator 2 | L | 1:49 | 1.3 M | [Trailer](https://www.youtube.com/watch?v=GcofKn80OJY) (Cheesecake Dev) |
| Lethal Company ★ | H | 0:53 | 1.3 M | [Trailer](https://www.youtube.com/watch?v=m5RB0Ej1mFg) (Zeekerss) |
| Overcooked! 2 ★ | C | 1:21 | 1.2 M | [Launch Trailer](https://www.youtube.com/watch?v=lcVISRmANIo) (Nintendo of America) |
| Valheim | S | 1:36 | 1.2 M | [Early Access Launch Trailer](https://www.youtube.com/watch?v=liQLtCLq3tc) (IGN) |
| Raft | S | 1:12 | 1.2 M | [Launch Trailer](https://www.youtube.com/watch?v=__w615A5lC4) (Axolotgames) |
| Planet Coaster | L | 2:04 | 1.2 M | [Official Launch Trailer](https://www.youtube.com/watch?v=QDqlXGg394k) (Planet Coaster) |
| Grounded 2 | S | 2:06 | 1.2 M | [Official Announce Trailer](https://www.youtube.com/watch?v=q0HQNOtg1WI) (Obsidian Entertainment) |
| Car Mechanic Simulator 2018 | L | 1:52 | 1.1 M | [Official Trailer](https://www.youtube.com/watch?v=LCTF8wKWFSU) (PlayWay) |
| Potion Craft | Z | 0:51 | 1.0 M | [Announcement Trailer](https://www.youtube.com/watch?v=iGNAAflyjac) (tinyBuild) |
| Witchbrook | Z | 1:46 | 968 k | [Announcement Trailer](https://www.youtube.com/watch?v=ZWDGCwFZMbk) (Nintendo of America) |
| Keep Talking and Nobody Explodes | C | 0:50 | 950 k | [PC/Mac Launch Trailer](https://www.youtube.com/watch?v=kkdbzFV1NoQ) (Keep Talking) |
| Pummel Party | C | 0:53 | 888 k | [Trailer](https://www.youtube.com/watch?v=oiYG0Ov5jKE) (RebuiltGames) |
| Lethal League Blaze | A | 1:16 | 883 k | [Trailer](https://www.youtube.com/watch?v=3Sc-6GOrGNw) (Team Reptile) |
| Deep Rock Galactic | S | 2:22 | 852 k | [PlayStation Launch Trailer](https://www.youtube.com/watch?v=5eUzjWeLU80) (PlayStation) |
| Cast n Chill | Z | 1:45 | 839 k | [Launch Trailer](https://www.youtube.com/watch?v=M7aPS8pGYfQ) (Nintendo of America) |
| Dave the Diver ★ | L | 1:36 | 838 k | [Official Launch Trailer](https://www.youtube.com/watch?v=p85VHMpE0to) (MINTROCKET) |
| Buckshot Roulette | H | 1:01 | 812 k | [Steam Release Trailer](https://www.youtube.com/watch?v=JEGxnpGqEaE) (Mike Klubnika) |
| Hardspace: Shipbreaker | L | 4:23 | 809 k | [Gameplay Overview Trailer](https://www.youtube.com/watch?v=kBQ7_H23TOo) (Focus Entertainment) |
| Contraband Police | L | 1:22 | 760 k | [Release Trailer](https://www.youtube.com/watch?v=Moqj0AMrobg) (PlayWay) |
| Barotrauma | S | 1:31 | 698 k | [Full Release Trailer](https://www.youtube.com/watch?v=pau93Z-46GQ) (Daedalic) |
| Bodycam | A | 2:10 | 683 k | [Locked & Loaded Update Trailer](https://www.youtube.com/watch?v=AQ3DPo2fvSc) (Bodycam Game) |
| Fears to Fathom | H | 1:14 | 675 k | [Scratch Creek Official Trailer](https://www.youtube.com/watch?v=yN1NXvKZlkY) (Rayll) |
| Ultimate Chicken Horse | C | 1:19 | 670 k | [Launch Trailer](https://www.youtube.com/watch?v=FYaE_xw4krw) (GameSpot Trailers) |
| Dredge | S | 2:33 | 644 k | [Feature Length Animated Trailer](https://www.youtube.com/watch?v=ZtTfROTgYKA) (IGN) |
| Content Warning ★ | H | 1:10 | 624 k | [Official Trailer](https://www.youtube.com/watch?v=yizyLYkZAAg) (IGN) |
| Sunkenland | S | 1:53 | 588 k | [Official Gameplay Trailer](https://www.youtube.com/watch?v=rKK3DzWIUYA) (IGN) |
| Two Point Museum | L | 1:28 | 569 k | [Announce Trailer](https://www.youtube.com/watch?v=iGmUKTszyRU) (Two Point Studios) |
| YAPYAP | C | 1:15 | 504 k | [Demo Trailer](https://www.youtube.com/watch?v=vzl2ljQ8OaQ) (YAPYAP) |
| Travellers Rest | Z | 1:22 | 502 k | [Trailer 2023](https://www.youtube.com/watch?v=JDk0H02wYXs) (Isolated Games) |
| DEVOUR | H | 1:16 | 498 k | [Official Launch Trailer](https://www.youtube.com/watch?v=mIridrRzU3w) (StraightBackGames) |
| Escape from Duckov | A | 1:27 | 468 k | [Official Demo Trailer](https://www.youtube.com/watch?v=SfFmZvfn_xQ) (IGN) |
| Fields of Mistria | Z | 1:20 | 441 k | [1.0 Official Trailer](https://www.youtube.com/watch?v=utHOieev6Pk) (Fields of Mistria) |
| Mouthwashing | H | 0:39 | 414 k | [Official Launch Trailer](https://www.youtube.com/watch?v=V699_m82YkM) (GameTrailers) |
| PowerWash Simulator ★ | L | 1:05 | 411 k | [Early Access Launch Trailer](https://www.youtube.com/watch?v=unvuuweAW_w) (FuturLab) |
| Demonologist | H | 0:43 | 387 k | [Trailer](https://www.youtube.com/watch?v=Kw2cWDclcY8) (3box) |
| Tiny Glade | Z | 0:57 | 369 k | [Gameplay Trailer](https://www.youtube.com/watch?v=E0pNz9H6aRo) (GameTrailers) |
| Golf With Your Friends | C | 1:15 | 366 k | [Launch Trailer](https://www.youtube.com/watch?v=no_IUGXGFEI) (Team17) |
| TCG Card Shop Simulator | L | 1:28 | 359 k | [Version 1.0 Launch Trailer](https://www.youtube.com/watch?v=DRXPJ56QHqo) (IGN) |
| Liar's Bar | C | 1:07 | 353 k | [Available Now on Steam](https://www.youtube.com/watch?v=B4KkbB1hlrw) (Liars Bar) |
| Megabonk | A | 0:53 | 351 k | [Trailer](https://www.youtube.com/watch?v=eMICNfeKWZ4) (Vedinad) |
| Inscryption | H | 1:20 | 333 k | [Devolver E3 2021 Trailer](https://www.youtube.com/watch?v=RN5GSIWIN1k) (GameSpot Trailers) |
| Supermarket Simulator ★ | L | 0:56 | 325 k | [Gameplay Trailer](https://www.youtube.com/watch?v=4nrqHP8cdrQ) (Trailer Vault) |
| House Flipper 2 | L | 1:24 | 323 k | [Official Gameplay Trailer](https://www.youtube.com/watch?v=M9ElJWRga9Q) (IGN) |
| Murky Divers ★ | H | 1:15 | 296 k | [Official 1.0 Launch Trailer](https://www.youtube.com/watch?v=nuE-R7O0Zpk) (Embers) |
| Abiotic Factor | S | 1:52 | 254 k | [Official Launch Trailer](https://www.youtube.com/watch?v=Y1QE0oPnOfM) (IGN) |
| Bread & Fred | C | 1:56 | 245 k | [Official PC Launch Trailer](https://www.youtube.com/watch?v=jTB28_7j4Bc) (GameTrailers) |
| shapez 2 | L | 1:49 | 238 k | [1.0 Launch Trailer](https://www.youtube.com/watch?v=L77TzxlsuFU) (tobspr Games) |
| Gas Station Simulator | L | 1:13 | 211 k | [Launch Trailer](https://www.youtube.com/watch?v=VAg0R3EPDkw) (DRAGO Entertainment) |
| BALL x PIT | A | 2:02 | 201 k | [Reveal Trailer](https://www.youtube.com/watch?v=HQ5YxcfgZ9w) (Devolver Digital) |
| Core Keeper | S | 1:01 | 194 k | [Announcement Trailer](https://www.youtube.com/watch?v=eqrtsgoU8J8) (IGN) |
| Moving Out 2 | C | 1:19 | 193 k | [Release Date Trailer](https://www.youtube.com/watch?v=EdDrzJP3dKM) (Nintendo of America) |
| Fast Food Simulator | L | 0:37 | 192 k | [Trailer](https://www.youtube.com/watch?v=KoJBZcxZ-1E) (No Ceiling Games) |
| PlateUp! | C | 1:07 | 187 k | [Release Announcement Trailer](https://www.youtube.com/watch?v=5KZzppX-Ibg) (Yogscast Games) |
| Cooking Simulator | L | 1:04 | 169 k | [Trailer](https://www.youtube.com/watch?v=umjU1LpbkZ0) (Big Cheese Studio) |
| Jump Space | S | 2:36 | 167 k | [Gameplay Overview Trailer](https://www.youtube.com/watch?v=3inaFMfid7A) (GameTrailers) |
| Drug Dealer Simulator 2 | L | 1:52 | 145 k | [Announcement Trailer](https://www.youtube.com/watch?v=CBLCU-T5rvs) (GameTrailers) |
| Mycopunk | S | 0:47 | 137 k | [Release Date Trailer](https://www.youtube.com/watch?v=5ooY6UxegBY) (PlayStation) |
| LOCKDOWN Protocol | H | 2:38 | 136 k | [Trailer & Gameplay](https://www.youtube.com/watch?v=D2NCCJHGSSY) (LOCKDOWN Protocol) |
| Viscera Cleanup Detail | L | 1:59 | 136 k | [Trailer (Steam)](https://www.youtube.com/watch?v=90U9xHRRCK0) (RuneStorm) |
| BIGFOOT | H | 1:03 | 126 k | [Trailer](https://www.youtube.com/watch?v=AENrQm1Bw_g) (CyberLight Game Studio) |
| Smalland: Survive the Wilds | S | 1:40 | 117 k | [Launch Trailer](https://www.youtube.com/watch?v=zFrPNcrxM4c) (PlayStation) |
| Against the Storm | L | 2:12 | 106 k | [1.0 Launch Trailer](https://www.youtube.com/watch?v=MtA1BAeeOAE) (Eremite Games) |
| Ship Graveyard Simulator | L | 1:28 | 91 k | [Trailer](https://www.youtube.com/watch?v=Hs9IdvZBAWg) (PlayWay) |
| Strange Horticulture | Z | 1:49 | 90 k | [Story Trailer](https://www.youtube.com/watch?v=v69Jp10nLK8) (Iceberg Interactive) |
| Lost Skies | S | 2:35 | 80 k | [Official Release Date Trailer](https://www.youtube.com/watch?v=0IalJaDP6qg) (IGN) |
| Guilty as Sock! | C | 1:37 | 67 k | [Six One Indie Showcase Trailer](https://www.youtube.com/watch?v=2lcH3bDsef8) (IGN) |
| Kebab Chefs! Restaurant Simulator | L | 2:09 | 59 k | [Announce Trailer](https://www.youtube.com/watch?v=tEYudlBdAmk) (Flagship Interactive) |
| WEBFISHING ★ | Z | 0:49 | 53 k | [Release Trailer](https://www.youtube.com/watch?v=OsRZqHtOIhc) (Wholesome Games) |
| Mimesis | H | 1:08 | 50 k | [Early Access Cinematic Launch Trailer](https://www.youtube.com/watch?v=2NsWAMMdBzk) (GameTrailers) |
| Dorfromantik | Z | 1:15 | 50 k | [Creative Mode Trailer](https://www.youtube.com/watch?v=7kKWXi_23d8) (IGN) |
| Parkitect | L | 1:40 | 47 k | [Deluxe Edition Launch Trailer](https://www.youtube.com/watch?v=-eXNFkceh5E) (PlayStation) |
| Unrailed 2 | C | 1:12 | 44 k | [Demo Trailer](https://www.youtube.com/watch?v=-cVtFELjT1s) (Nintendo of America) |
| Tavern Manager Simulator | L | 1:03 | 42 k | [Xbox Launch Trailer](https://www.youtube.com/watch?v=wVvrW8SPVW4) (IGN) |
| Chained Together | C | 1:30 | 42 k | [Gameplay Trailer](https://www.youtube.com/watch?v=mZxGfsXQGX8) (Trailer Vault) |
| Dale & Dawson Stationery Supplies | C | 0:21 | 36 k | [Trailer](https://www.youtube.com/watch?v=tVvmM8Spkxw) (Striped Panda) |
| Supermarket Together | L | 1:06 | 20 k | [Trailer](https://www.youtube.com/watch?v=RtrZFQvgSXo) (Informatec) |
| Hydroneer | L | 1:03 | 19 k | [Pre-Release Trailer](https://www.youtube.com/watch?v=eNDPZhFuKuQ) (PlayStation) |
| Mage Arena | C | 1:00 | 12 k | [Trailer](https://www.youtube.com/watch?v=d1Cge7zYaDI) (Informatec) |

Two notes. Iron Lung and The Exit 8 are film trailers made from the games, listed because they were the most watched. Some top results are press re-uploads (IGN, GameTrailers) of the studio's own trailer; the studio's own copy is the same cut.

Want to add a trailer that taught you something? [Open an issue](https://github.com/hyperscrap/recipe/issues) with the link and one line on why.
