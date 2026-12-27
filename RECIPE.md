_The recipe · version 1.14.2 · 27 Dec 2026_

# The Game Recipe

> **The Game Recipe** by Hugo at [Hyperscrap](https://hyperscrap.com) · [github.com/hyperscrap/recipe](https://github.com/hyperscrap/recipe) · free under CC BY 4.0. Credit line when you use or share it: "The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe)".

Use this with one game at a time. Keep the rules that help a player do something, notice the result and decide what to try next. The examples come from small co-op games at Hyperscrap. A race can end at the finish line. It needs no coffee factory.

## Start with one playable moment

A friend opens your link. What can they do before you have to speak? Start there.

**For every Hyperscrap game, ask how friends can mess with each other.** One player winds up for a perfect throw. Their friend rolls the cart a little farther away. The thrower can bank the shot off the wall, then roll the cart away on the next turn. Give both people that chance in the first playable version of every shared mode (GP36).

### Improve an existing game today

1. **Play the version people get.** Name the game, build, device and input. Start cold. Time the wait for control separately from the wait for a result.
2. **Stop at the first surprise.** Write what the player tried, what happened and what they expected. If the game will not start, keep control or protect progress, fix that first.
3. **Try one change.** Keep the same camera, route, reward and difficulty. Write down what would make you undo the change. Choose the test that can settle it from the problem list below.
4. **Give someone else the controls.** A first try shows what they can learn. A return visit shows what stayed with them. In shared play, watch what happens when the same move helps a friend and then spoils their plan (GP36).
5. **Offer a clean stop.** Save, make the exit easy and stop prompting. Record who chose another turn and what they wanted to try. If nobody new played, leave that judgement open.

For a one-day rework, spend the first hour finding the failure, the next few hours on the smallest change and the rest on the same route, an interruption and a return. Keep an example of what happened before and after. The useful result is a decision to keep, revise or drop the change.

### Try a new game

Write one sentence about what players will do. If friends can play together, show how they can use that move to help each other and make trouble (GP36). Make the shortest playable moment that could prove you wrong. Start with a familiar action. Let the surprise come from the world. Try an easy way and a daring way with the same controls. Give the player a second chance before building a shop, more levels or a long tutorial.

### Choose the relevant checks

- **Everyone** needs a way in, control, a legible consequence and a way out. Start with GP3, GP30, U1 and QA8. Ask GP36 for every game. Skip the pair test for solo-only games.
- **For a crew operating a vehicle**, choose a single handoff from [one flight with a crew](#one-flight-with-a-crew). Start with CO22 if one player has to trust another.
- **For shared play**, test GP36 in co-op and competitive modes. Add CO3, QA4 and QA5. Test the promised number of players and every advertised way to connect.
- **For a persistent world**, add QA2, QA3 and QA9. For a race, name what resets and what remains on the next run.
- **For a 3D game**, test one real camera route with W4, LT1 to LT6 and PF14.
- **For a browser port**, start with WB18. For downloadable games, add DX1 to DX3.
- **For a new idea**, use N1 to N13 in stages. For a familiar complaint, go to When it feels wrong.

The chapters about a crew, a shop, a physical job, long progression and selling a game describe particular formats. Skip a format you do not offer. Use your own game, audience and platform to choose the test. Record why a skipped check does not apply and leave it out of any score.

## Hot Beans as a case study
_One example_

Hot Beans puts a coffee farm, a plane and a crew in the same yard. A full basket can leave the crew with a long list of chores. Here is one experiment to try before making the farm bigger. Start with a finished sack and an open hatch. Let a player walk up the ramp or throw the sack to a friend. Which route do they choose next time, and why?

These are design options for this farm. Record what people actually did before carrying an idea over to another game.

- **What changes after one trip?**<br>The hatch closes, the plane settles on its wheels and the crew sees the pay once. A second trip should give someone a choice they did not have on the first.

- **Which errand can go?**<br>Try a short chute between two machines. Count decisions and unnecessary trips per delivery before and after.

- **What can the crew read from here?**<br>From one point in the yard, see the ripe fruit, the hatch and the route between them. Keep distant prices out of that sightline.

- **Who has the sack?**<br>We paused a Hot Beans development build with the sack already held. The outside camera showed daylight between the gloves and the sack. We moved the visible bag between the palms. Walking looked right. Then another player lifted the carrier. Both arms flew apart and the bag went through the face. Repeat a pickup with an interruption while the object is still held (AS13).

### The loop

- **HB1 · Everything you sell is a thing.** A bean becomes a load, a load becomes a sack, the sack is carried and thrown through a hatch. Nothing lives in an inventory number.<br>*Test: follow one sack from the bush to the pay without opening a menu.*

- **HB2 · Give the crew a decision between jobs.** Compare moving one batch by hand with a short chute that feeds the next station. Keep the reward and machine speed fixed.<br>*Test: Count trips and choices on each route. Keep a handoff only if someone uses it to change the outcome.*

- **HB3 · A delivery you can see coming.** Let a newcomer learn the hatch on a plane that waits. Later, an extra delivery can be a choice against the clock.<br>*Test: A player can name the next departure and show where a missed sack goes. The first miss leaves the route playable.*

- **HB4 · An interruption worth keeping.** A visitor might force the crew to change their plan at the hatch. The test is what the interruption adds to the delivery.<br>*Test: Alternate rounds with and without the visitor at equal pay. Note recoveries, abandoned plans and which version the crew chooses again after a clean stop.*

- **HB5 · A second, riskier product.** Opens later, pays three times as much and goes out another way. The crew splits up.<br>*Test: both lines run at once and someone shouts.*

### Buying

- **HB6 · A purchase you can imagine using.** Show the next useful tool where the crew will use it. Reveal a price when someone approaches the tool or tracks that purchase.<br>*Test: Cross the yard with an empty wallet. No distant price overlaps the first job. At the stall, the player can explain the cost and what will change.*

- **HB7 · Money is bills you carry.** It flies out of the hatch, lies on the ground, and is thrown in a barrel. It looks nothing like the goods. A thicker wad means a bigger price.<br>*Test: from ten metres you can tell money from goods.*

- **HB8 · A purchase changes what you do.** Three speeds on the same machine: by hand, with a gear, with an engine. Never only ten percent more.<br>*Test: before and after clip of the same job.*

- **HB9 · A machine can go wrong in a funny way.** The generator coughs and dies. Monkeys ride the cable and drop off with the sack.<br>*Test: every machine has one fault that makes a clip.*

- **HB10 · Check prices against real trips.** Run the economy model to catch a dead end. Play the next purchase solo and in a pair, including travel and failed deliveries.<br>*Test: Compare deliveries per person before and after a friend joins. The partly paid price holds and neither player loses a contribution on departure.*

- **HB11 · A side trip changes the route.** One batch of roasted coffee can fill a neighbour’s order or go out on the plane. A cup served here might reveal a path across the valley.<br>*Test: Use the same basket in two runs. The crew can describe a different benefit for each route, and can finish the day without either optional errand.*

### The crew

- **HB12 · Everyone sees who earned what.** Crew total, each player’s share, and who worked hardest. Every pick, pour and throw counts toward it.<br>*Test: the crew argues about it.*

- **HB13 · A friend can turn a miss into a catch.** Let a second player save a tumbling sack or step aside. Make rough play with another person optional.<br>*Test: Decline a prank, catch a missed sack and return to work. Both players retain control and the delivery counts once.*

- **HB14 · The host owns the world.** Everything new is written into the snapshot the same day, and two machines compare their worlds line by line.<br>*Test: zero lines differ.*

### The place

- **HB15 · One thing per spot, with air around it.** At least 0.6 metres between things, walkways kept clear, each kind in its own zone. Nothing inside anything else.<br>*Test: a map from above, measured by a script.*

- **HB16 · Run through everything soft.** Leaves and bushes give way. Only stems, stones and machines stop you.<br>*Test: sprint across the farm without stopping.*

- **HB17 · Start with the handoff.** Put one ready sack between the player and an open hatch. Let the crew try a carry or a throw before learning the processing line.<br>*Test: Time from control to first delivery. Watch a newcomer start the next batch with no spoken directions. If they only repeat an arrow, try another layout.*

### The look

- **HB18 · An honest first view.** Test the route with simple shapes while it is easy to change. Replace them with the intended material and light before using the scene to judge the art.<br>*Test: Compare both versions from the player’s eye. The usable path and sack are just as easy to identify in the finished view.*

- **HB19 · A silhouette worth keeping.** Use the rounded crew and broad leaves as one possible style for a comic farm. Vary the edge of nearby plants and the shape of the distant canopy.<br>*Test: Look from the first row of coffee into the valley. The nearest figure, the distant hatch and the path each keep a distinct shape.*

- **HB20 · Few colours with a job.** Black and silver for machines, honey wood for frames, red where a hand takes hold. One prop out of line breaks the picture.<br>*Test: name the palette from one still.*

- **HB21 · Moving things are modelled by hand.** What you touch is built for its motion, with its own pivot and collision. Far scenery may be generated.<br>*Test: every grip sits right in the glove.*

- **HB22 · Junk details with a joke.** A bean in the hub, a bandana on a frog, a patch that does not match. Small, and never a sign that explains.<br>*Test: three per machine that make you look twice.*

- **HB23 · A question on the horizon.** Show a second farm across the river or a path behind wet leaves. Put a clue near the landing strip that points to a place the crew can eventually reach.<br>*Test: A newcomer notices a specific landmark from the first yard. Later they recognise it from the other side and can describe how they got there.*

### Feel

- **HB24 · A win is nice and calm.** A crisp number, a few bills, a short sound. No rays behind it, no blur, no shaking screen for small things.<br>*Test: you can still see what you are aiming at.*

- **HB25 · The HUD is a toy.** Fat letters, a face per player, money bottom right, pockets bottom middle. Everything else is in the world.<br>*Test: hide it; the game still plays.*

- **HB26 · Sounds of real things.** Wood, metal, cloth, water. Recorded or generated, but never a beep. Big money and wins get the best sound.<br>*Test: eyes closed, you know what was dropped.*

### How we work

- **HB27 · One step at a time, seen before the next.** A step is done when someone opened the still or the clip at full size.<br>*Test: the proof is in the folder before the commit.*

- **HB28 · Every feature brings its own test.** A bot does the new thing alone: buys it, uses it, breaks it. It prints numbers, not “works”.<br>*Test: all the tests run in a row with zero errors.*

- **HB29 · Test the thing that goes wrong.** Hit the thief in the middle of the fall. Throw when the plane is full. Leave with the rope loaded.<br>*Test: each feature has one test for the worst moment.*

- **HB30 · Turn a complaint into a comparison.** When someone says the work drags, find the exact trip or wait. Change one cause and keep the old version available for comparison.<br>*Test: Replay the same task and record what changed for the player. Drop the change if the cause remains.*

- **HB31 · Write it down for the next one.** The handoff says what was built, what was measured, and what nobody has tried.<br>*Test: a new session can go on without asking.*

### From the hatch to the runway

- **HB32 · Let friends shoot back.** A slingshot can bounce a crewmate while they steer. Give them time to recover before another hit can move them. Protect a player buying something or using a menu.<br>*Test: Swap shooter and target. Fire through open air, into cover and during a purchase. Check both views for one reaction per hit, a clean escape from rapid fire, one debit and the same cargo.*

- **HB33 · Recognise a friend by the way they move.** Keep the hat, eyes, hands and tool readable through a turn. Let the body brace, recoil and settle with the shot.<br>*Test: Hide names and mute sound. From the other side of the belt, ask who aimed, who fired and who got hit. Watch both grips through the jump and landing.*

- **HB34 · Separate a rescue from a kill.** One jump or shot can save the sack. In Hot Beans, three shots at the same monkey kill it. Show progress on that animal and let the final fall end the chase.<br>*Test: Split shots between two monkeys, then finish one during its fall. It stays down, the other keeps its own count and the sack returns once. Repeat with a jump and check that the police still follow their own rule.*

- **HB35 · Ride the delivery plane.** Let someone board at the wing while a friend loads the hatch. Show departure and the jump control. Keep the farm in view through the turn.<br>*Test: Ride solo, ride together, join in flight and jump off. Land with a partial load, then a full one. Check seats, sacks, pay and trip count on both screens. An empty lap earns nothing.*

- **HB36 · Walk the entire runway.** Follow the visible surface to its end. Beyond it, rustling leaves or moving water give time to turn back. Give a stranded player a way home with their cargo.<br>*Test: Sprint beyond the old boundary, reverse at the warning, then keep going on a second attempt. Also jump from the plane. Reject an invisible wall, a fall through the ground or a rescue that loses the load.*

- **HB37 · Play the same trip on each platform.** Build the browser, macOS and Windows editions from one revision. Keep each save isolated and record which package actually ran.<br>*Test: On each target, start cold, deliver, ride, jump, quit and reload. Compare input, the saved delivery and the slowest frame on landing. Mark a built package unplayed until it runs there.*

- **HB38 · Buy a bigger plane you can measure.** The cargo upgrade changes the aircraft at the stand. Show the difference in its shape, load and time away. Keep the wing, hatch and ramp usable.<br>*Test: Buy during a flight and reload an older farm. Compare 18 sacks with 27, and time the same route at 50% higher speed. Check one charge, a steady flight, the next departure and a guest joining late.*

- **HB39 · Tell a helper monkey from a thief.** Four hypnotised pickers have spiral eyes, numbered baskets and a regular route between the bushes and the tray. Keep the playful look visible as they reach, run and tip the basket.<br>*Test: Follow a picker for a full circuit with a thief nearby. Ask which one helps before showing any names. A shot meant for the thief leaves the picker working. Only the host credits the load, once.*

- **HB40 · Shoot early or run for the catch.** A thief knocked over on the way in can get back up and try a different angle. Move the bag during the stumble, interrupt the second charge or jump at the thief carrying it away.<br>*Test: Fire once before the grab and put the weapon away. Leave the bag there, then repeat and take it first. Jump at a fleeing carrier. Check one drop and one credit even if a friend shoots at the same instant.*

- **HB41 · Make the patrol remember the shooter.** A shot buys room to run. The patrol follows the shooter and searches the last place anyone saw them. Show the pursuit fading as they leave the light and break sight. A quiet inspection earns the coffee money.<br>*Test: Shoot just before the search ends and release the button. Compare standing still under continuous fire with sprinting behind cover. Repeat as the guest. Check the innocent farmer, the quiet reward and a firm end to the visit.*

- **HB42 · Give each attack a different answer.** A carrier drops the bag and cuts sideways. A guard covers the getaway. The big one exposes his back when he reaches. A snake that misses leaves its mouth open. Show the difference between a glancing shot and a hit.<br>*Test: Aim at the same spot through each attack. Then flank the guard, dodge the bite and shoot into the open mouth. Rescue a swallowed friend during the damage cooldown. Count rescues and check when the last attacker leaves.*

- **HB43 · Keep the face at playing distance.** Give each farmer a clear colour and one readable expression. Remove decoration that flickers at a distance. Keep the hand on the handle and the hat moving with the turn.<br>*Test: Hide names and compare two players at arm’s length and across the belt. Watch each face turn, jump, land and pick up a bag. Cross the distance where the model changes and check for a sudden change of outfit.*

### Six questions to ask after one trip

Run the comparison at the same pay. Keep the easier version if the extra step adds work without giving anyone a decision.

1. What did the player try first, before reading a hint?
2. Where could they choose a different route with the same controls?
3. Could a friend recover a missed delivery without waiting for a restart?
4. Which trip or held button could we remove without losing a choice?
5. What did the crew learn that made the second attempt different?
6. Once a safe exit appeared, did anyone choose another attempt?

## The first twelve
_A quick playtest_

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

## The kind of game
_Part 1_

Our main example is a small game where friends do physical jobs in a toy world. It should also work alone if solo play is offered.

The laughs are not written. They happen when a clumsy body, loose things and a friend meet during a simple job. Everything below exists so that meeting happens often.

For that kind of game, try four ways of describing it. Keep the ones that sound like the game you played.

1. **A clumsy crew.** The promise and the body.
2. **Jobs in places where everything can fall over.** The toy world.
3. **Tools that are as good for pranks as for work.** The friend.
4. **A home that fills up, and one big thing built piece by piece.** The loop and the pull.

## The machine
_Part 2_

- **Promise → Body → Toy world → Friend**<br>Why it is fun before you have touched anything.

- **The loop: room → pick a job → the job → pay → shop → room**<br>Why you run it one more time.

- **The pull: one big build, the next purchase, a secret**<br>Why you come back tomorrow.

- **The look and the clip**<br>Why someone buys it after 15 seconds of video.

## The bar: 13 things a finished game is
_Part 3_

Use these questions at the end of a playable slice. Pick the ones that apply, name the version and link the evidence.

1. **Simple.** A new player can tell what to try, then show what changed.
2. **Easy to start.** You are playing within 60 seconds. No long intros, no walls of text.
3. **Hard to master.** An experienced player can demonstrate a better decision on the same route. A beginner can recover with the controls they already know.
4. **Satisfying.** The first visible response matches the input. A second cue carries the outcome when the sound is off.
5. **Clear.** In a busy view, the next usable thing still stands out. Ask a new player to point to it.
6. **Tone.** In a comedy, watch for an unplanned laugh. In a quiet game, check whether the player feels free to pause and look around.
7. **Curious.** Give the player something specific to investigate. Ask what they noticed before prompting them.
8. **Worth returning to.** At a safe stop, a player can name a new thing to try. They lose nothing for stopping now.
9. **Co-op.** If the game offers it, both players can name a decision the other helped them make.
10. **Readable in motion.** Match the camera height and drawing size of a genre reference. Compare silhouettes, surface changes and contact on a moving route. Ask viewers to find the path and see what is in reach.
11. **Long enough.** Measure the session the game promises. In a short race, check the choice to retry. In a long game, check what changes on the next visit.
12. **Solid.** Target 60 frames per second or better on the named device. Record frame times during a busy 30-minute run. Interrupt, reconnect and resume. Report any stuck state, crash or lost progress with the exact build.
13. **Another turn.** Offer a clear exit after a completed goal. Did someone choose to keep playing without a bonus or reminder?

## When it feels wrong

Find the closest sentence. Test the suspected cause on the same route before changing anything else. A player who says the game feels slow may be waiting for a frame, a response or a reason to move.

| What the player says | Read these first |
|---|---|
| "The jump is unfair", "I fell but I pressed it" | GP8, PF13 |
| "It feels slow", "heavy", "floaty", "it slides" | PF13, WB1, WB2, PF1 |
| "Hits feel weak", "nothing happens when I hit it" | FX1, L4, SN1, SN3, C2 |
| "I don't know what to do" | GP30, G4, U24, K17, GP18, U27 |
| "What does this button do?", "which key?" | G3, GP7, G4, K3 |
| "I didn't see that coming", "that was cheap" | W7, FX2 |
| "How much is left?" | GP1, W5 |
| "Buying it did nothing" | U16, F3, EC4, GP6 |
| "Getting paid is boring" | EC2, U22, U29 |
| "Boring after ten minutes" | GP3, GP9, GP12, GP21, GP16 |
| "I can't mess with my friends" | GP36, D8, CO3, CO9 |
| "My friend won't let me play" | GP36, D2, CO11, CO12 |
| "My friend just stood there" | CO14, D4, CO2, CO10 |
| "Took ages to get into a game together" | CO16, MP5, MP13 |
| "It looks cheap", "it looks unfinished" | AS13, AR23, TX11, AR5, U46 |
| "The character looks dead" | CH12, CH4 |
| "I can’t tell how they feel" | CH6, CH9 |
| "It looks like they’re holding thin air" | AS13, KIT3 |
| "I joined halfway and had no idea what to do" | CO17, MP5, CO3 |
| "My friend said the plane was fine" | CO22, CO4, S22, S23, S24, MP5 |
| "Everyone left the controls" | S25, S26, S27, CO23, MP14, CO8 |
| "The cart looks full but I cannot take anything" | S28, S29, S30, AS13, MP2, CO17 |
| "We put the fire out and nothing works" | S31, S32, S16, MP5, QA2 |
| "Every arrival feels the same" | S33, S34, S35, CO14, MP8, DX1 |
| "It took forever to start" | U23, SY14, K19 |
| "It feels like chores" | HB2, GP3, GP12, EC8 |
| "I shoot once and every danger goes away" | HB40, HB41, HB42 |
| "My friend kept shooting and I could not move" | HB32, HB33, HB13 |
| "The monkey keeps getting up" | HB34, HB29 |
| "I want to ride the plane" | HB35, HB36, W4 |
| "We only tried the browser build" | HB37, QA1 |
| "I lost my progress" | K20, QA2, QA3, DX3 |
| "We cannot play together" | CO16, WB8, QA5, DX1 |
| "The browser version feels like a different game" | WB18, QA1, Q17 |
| "I can see a way through but I hit an invisible wall" | W4, Q6, K7 |
| "The ground looks flat and the water looks grey" | AR12, LT3, LT4 |
| "The shadows hide my friend" | LT1, LT4, LT6 |
| "I lost the cursor in Settings" | U32, WB15, QA7 |
| "It looks good until I move" | LT2, LT5, PF14, WB18 |
| "The update failed" | DX2, QA2 |
| "The alarm keeps going off" | FX13, FX15, SN12 |
| "I had no time to hit back" | GP32, W27, FX2 |
| "I can still change the song across the room" | MU13, MU1, MU15 |
| "The game took over my screen" | U49, WB5 |
| "Where is Close game?" | U41, U47, WB13 |
| "Everyone can hear me across the map" | MP14, MP7, MP8 |
| "Esc closed the shop and opened pause" | U47, WB20, WB16, WB5 |
| "I pressed once and it did two things", "it ignored my jump" | U47, GP31 |
| "I cannot read the settings", "what does High change?" | U43, U62, U63, G3 |
| "It stutters" though the frame rate looks fine | PF17, PF18, PF1 |
| "I fell through", "I slid off the raft" | PF16, PF15, CH20 |

## The points
_Part 4_

Nine groups. Each point has a name, a rule and a test.

### A. The promise

- **A1 · One sentence someone can act out.** Name the action, the surprise and who shares it. A pair trying to land one sack on a moving plane is enough to test an idea.<br>*Test: Show a sketch and ask two readers what they expect to do. Once playable, compare that prediction with the first thing each tries.*

- **A2 · An ordinary job.** Everyone already knows how it should go: tear down, move, cook, clean, deliver.<br>*Test: no rule needs explaining before the first action.*

- **A3 · The crew is the wrong people for the job.** The role gives you permission to fail, and failing is the fun part.<br>*Test: the game never scolds the player; a failure gets a reaction in the world, not a text box.*

- **A4 · A place you recognise.** The job happens somewhere everyone has a picture of.<br>*Test: a new player says where they are without text.*

### B. The body

- **B1 · Funny standing still.** A simple round body in one colour, big eyes, a clear mouth, small limbs, a hat.<br>*Test: a still picture of the character alone makes someone smile.*

- **B2 · A bit clumsy on purpose.** Weight, slide, stumble. The body doesn't do exactly what you want, but always in the same way.<br>*Test: the same input gives the same movement every time.*

- **B3 · Hands and tool in the picture.** You see your own hands. The tool is big and answers within one frame.<br>*Test: every action has sound, movement and particles.*

- **B4 · The tool explains its effect.** Its shape, grip and response suggest what it does. In a shared scene, let a friend read that intent before stepping in.<br>*Test: Give a player the tool beside two objects. They choose the useful target. Add a friend later and check whether that person can tell what is about to happen.*

- **B5 · Grab, carry, throw.** The same button picks up almost anything loose, including your friend. Tap for a short toss, hold to throw far.<br>*Test: at least 20 different things in a level can be carried and thrown.*

### C. The toy world

- **C1 · Most things are loose.** Things tip, roll and bounce.<br>*Test: run through a room; at least ten things have moved.*

- **C2 · Breaks into small pieces that stay.** Brick by brick, planks, plaster, dust.<br>*Test: before and after picture of the same wall; the pile is still there.*

- **C3 · A mistake grows.** A small slip starts a chain: what you drop tips something that crushes something.<br>*Test: a clip where one slip leads to at least two consequences.*

- **C4 · One fragile shared thing.** The load, the cake, the cart, the customer. Everyone is responsible for it and everyone can ruin it.<br>*Test: it can break in at least three ways.*

- **C5 · Big toys.** At least one machine that is too powerful for the job: crane, wrecking ball, cannon, vehicle.<br>*Test: it can ruin the job in one second.*

- **C6 · The world changes where you can see it.** The place looks different when you leave.<br>*Test: the same wide camera at start and end differs clearly.*

### D. The friend

- **D1 · See and hear your friend.** Character, tool and load are readable at 30 metres. Name over the head.<br>*Test: you can say what your friend is doing from far away.*

- **D2 · Pranks end with control.** A playful push can be funny if the other person can refuse it or recover quickly. Keep an accessible way out.<br>*Test: Try opting out before a push and recovering after one. Both players can get back to the task with their progress intact.*

- **D3 · Up again in 5 seconds.** Getting knocked out is a joke, not a punishment.<br>*Test: time from fall to playing again.*

- **D4 · Two do different things.** Roles come from the tools. No class menu.<br>*Test: two players are faster than one and do different parts.*

- **D5 · Name the owner of every reward.** A shared till belongs to the world. Personal unlocks belong to their player. Show the distinction when money changes hands.<br>*Test: Have a guest make a sale, then go home. The till changes once, the guest keeps the promised reward and their home world is intact.*

- **D6 · Talk without a microphone.** A ping or a gesture.<br>*Test: two players without voice finish a job.*

- **D7 · Start with the smallest crew.** State the minimum party size before players launch. A game sold for one should let a person start a real job without first finding a partner.<br>*Test: Have one person choose a mode from the listing. They predict how many people it needs and reach a playable start with that many.*

- **D8 · Messing around is a valid session.** The crew can ignore the job and just tease each other, and still have fun the whole round.<br>*Test: ten minutes without touching the goal are still fun.*

### E. The loop

- **E1 · The lobby is a room.** Sofa, tv, dartboard, small games. The crew is already having fun before the job.<br>*Test: a picture of the room with at least three things to play with.*

- **E2 · Jobs are picked from a board in the room.** No menu.<br>*Test: you walk up to the board and take a job with your hand.*

- **E3 · A job takes 5 to 15 minutes.** Clear start, clear end.<br>*Test: timed over a played round.*

- **E4 · The jobs vary.** At least two kinds with the same tools, like tearing down and fixing up.<br>*Test: two job types played.*

- **E5 · Harder every lap.** The quota, the time or the house grows.<br>*Test: level 5 is clearly harder than level 1 for the same player.*

- **E6 · Pay shows up as things.** The money arrives as something you see and hear, not a table.<br>*Test: the result is understood without reading.*

- **E7 · The shop is a wall.** Things hang there with a price tag. You take them down with your hand.<br>*Test: a purchase without a menu opening.*

- **E8 · The room becomes the crew's own.** You buy things for the base and put them where you want.<br>*Test: two crews' rooms look different after an hour.*

### F. The pull

- **F1 · One big build in the world.** All money goes to one thing that grows piece by piece where everyone sees it.<br>*Test: pictures of the build at three stages.*

- **F2 · The next choice is visible.** Where there is a shop, show what a useful upgrade would let the player do. Give them a reason to save or spend.<br>*Test: Offer two affordable routes to a crew with two different problems. Listen for two different reasons behind the purchase.*

- **F3 · An upgrade changes a move.** A new tool can save an errand, open a route or make a difficult catch possible.<br>*Test: Watch the first attempt after purchase. The player can demonstrate a new decision with the same job and describe what made it possible.*

- **F4 · Something you see but can't reach.** A locked door, an island, a light.<br>*Test: a new player asks about it during the first session.*

- **F5 · Fresh decisions over time.** A meaningful change lets the crew put an old skill to a new use. Pick a rhythm that fits the length of the game.<br>*Test: Replay the opening after a later discovery. The player uses a different approach and can point to what they learnt.*

### G. The look

- **G1 · Close camera.** Eye level or tight behind the back.<br>*Test: the character or tool fills at least a fifth of the picture's height.*

- **G2 · One visual language.** Choose shapes, surface detail and light that suit this world. Carry them through from the menu to the first action.<br>*Test: Show a title view, a playable close-up and a wide shot in random order. A viewer can link them by a recurring shape or material without a logo.*

- **G3 · Keep the work in view.** Hold H (the default help key) to see what you can do here. Show each action and its current key beside the object you can use. Update the hints as you move. Clear them on release, focus loss or opening a menu or chat. Keep movement, warnings, captions and accessibility controls available. In co-op, include names, directions and distances to friends behind you. Offer the same help on the supported pad or touch controls.<br>*Test: At the smallest supported width, hold help while walking from a tool to a door with captions on. In co-op, find a friend who rejoins behind you. Release help and use the door without opening a menu. No label obscures the action or sticks after switching windows.*

- **G4 · White edge on what you aim at.** Only on what can be used right now.<br>*Test: the edge shows against every background.*

- **G5 · Everything answers.** Hit, jump, buy, deliver: sound, bounce and particles that grow with size.<br>*Test: a clip with sound of the five most common actions.*

### H. The clip

- **H1 · One clip per session.** Every round gives at least one moment that is fun in 15 seconds with no explanation.<br>*Test: three such clips from three rounds.*

- **H2 · The moments come by themselves.** A friend flying, something collapsing, a failure, one big moment. The game produces them without anyone trying.<br>*Test: three different kinds, one clip each.*

- **H3 · In a game with a friend in a minute.** Inviting is one step.<br>*Test: time from launch to both players in the same level.*

- **H4 · Cheap.** Priced so a whole friend group says yes without thinking.<br>*Test: the price is the last thing anyone argues about.*

### I. The time sink and what grows

- **I1 · The work feels worth repeating.** Give the player the same object and no upgrade, prize or countdown. Let them try different ways of handling it.<br>*Test: After one attempt, offer a clear exit. Record whether the person chooses a second attempt and what they change. Use a longer session to judge lasting appeal.*

- **I2 · The chaos feels good too.** When it collapses it should sound, bounce and lie there as nicely as when it goes right.<br>*Test: a clip of a big collapse you want to see once more.*

- **I3 · Build, not only destroy.** The crew puts up, fixes or places something, and it stays.<br>*Test: before and after picture where something new stands that the crew built.*

- **I4 · Small machines and big machines.** Small ones make the chore faster in your hand. Big ones do it in one sweep and can wreck everything.<br>*Test: at least two small and one big, each with its own feel.*

- **I5 · Automation, late.** In the last third the crew buys things that do the job for them: robots, belts, pipes, carts. The job changes from doing to tending, and the automation can go wrong in a funny way.<br>*Test: one clip where a machine does the chore alone, and one where it runs wild.*

- **I6 · Collect.** There is something to find more of, and a place in the world where the collection shows.<br>*Test: a shelf, wall or yard that is half full after an hour.*

- **I7 · The base fills up piece by piece.** Every purchase appears in the world with a small party: sparkle, sound, a thud. The yard starts empty and ends full.<br>*Test: three pictures from the same door: empty, half full, full.*

- **I8 · Small games at home.** At least three things in the base that are a little game in themselves, and give a little something back.<br>*Test: two players compete in one of them without a menu opening.*

## Gameplay
_Part 5_

The whole game should fit in one picture: one pile, one tool, one place to put it. Everything else is added on top of that, one thing at a time.

### The core

- **GP1 · One job you can see.** The whole job stands in the world as one thing: a mountain, a house, a lawn, a wall. It gets smaller or bigger as you work. You never need a number to know how much is left.<br>*Test: a wide still at 0 %, 50 % and 100 % of the job. Anyone can put them in order.*

- **GP2 · Every unit is a real thing.** Each brick, bill, blade of grass or box is its own object you can touch, carry and throw. Not a bar that fills.<br>*Test: pick up one single unit of the job with your hand.*

- **GP28 · The whole job is one absurd number.** The job has a count so big it is a joke: 1.6 trillion grains, a billion hairs. It sits in short form in one corner (1.6T left), drops with every unit you take, with a small −1 beside it, and the pause menu shows it in full, every digit. The world still shows the job (GP1). The number is the punchline, and the proof that every single unit counts.<br>*Test: take one unit; the number drops by exactly one. The pause menu shows the full count, and it matches the save.*

- **GP29 · The work uncovers the world.** Taking the stuff away shows what was under it: treasure, a path, a door, then something big. Each tenth of the job uncovers something new, and what was deep water or a solid wall an hour ago is a place to stand. The finds are counted (I6), and deep down something starts to move (ST20).<br>*Test: ten stills from the same camera, one per tenth of the job; each shows at least one thing that was hidden in the one before.*

- **GP3 · One move first.** Let someone play with the main action before asking them to earn anything. A second attempt should leave room to try something different.<br>*Test: Give the player thirty seconds with one object. Let them stop. Record what they tried and whether they start another attempt without a prompt.*

- **GP36 · Friends can mess with each other.** Let players use an ordinary move to spoil a friend's plan on purpose. Roll the cart away just before a throw, bluff about the next card or splash a rival on the inside bend. The other player can see what changed, outplay the trick or pull one of their own.<br>*Test: Play one turn to help and one to make trouble with the same control. Swap roles. Repeat the trick as fast as possible while the other player tries to finish. Both can get even or carry on without permission, lost progress or a restart. Ask each player separately which turn they would play again.*

- **GP30 · Obvious before clever.** Start with familiar actions for the genre. Keep surprises in the world, the route or the way two people combine familiar moves. Preserve help that someone needs to play.<br>*Test: From a cold start, watch a newcomer reach the first consequence unaided. Record hesitations and wrong actions. Try again on a different target after the prompt has faded.*

- **GP4 · Three loops.** The 5 second loop: do the verb, get an answer.<br>The 10 minute loop: finish a job, get paid, buy one thing.<br>The 2 hour loop: the big build, the secret, the other game at the end.<br>Each loop has its own reward.<br>*Test: name the reward of each loop in one line.*

- **GP5 · Start with bare hands.** The first minutes are slow on purpose: hands, one unit at a time. That is what makes the first tool feel huge.<br>*Test: the first purchase at least doubles your speed.*

- **GP6 · A ladder of tools.** Hands, then a tool that carries more, then one that takes many at once, then one that pulls things to you, then machines that do it alone. Each step is a new way to play, not a bigger number.<br>*Test: a clip of the same task with each step of the ladder.*

- **GP7 · Familiar controls follow the player.** For a first-person job, start with WASD and mouse, E to interact, Space to jump and Q to throw where relevant. Keep each action consistent between tools. Offer rebinding and show the current key or pad symbol.<br>*Test: Take, carry, put down and use one thing. Change a binding, reopen the game and switch devices. Every hint follows the action and the old input stays idle.*

- **GP8 · Movement forgives.** A jump still works a moment after you left the edge. A press a moment too early still counts. Start values: 0.1 seconds each. Tune by feel.<br>*Test: ten jumps on a narrow edge; no miss feels unfair.*

- **GP8a · Stop where you expect.** On dry ground, try about 0.2 seconds to stop from a run. Give a slippery floor its own readable surface and braking distance.<br>*Test: Release at a painted line. Record stop time and distance at two frame rates. A player can stop at the next door without stepping backwards.*

- **GP8b · A gentle stick gives a gentle start.** Rescale the stick beyond its dead zone. A small tilt allows slow movement and full tilt reaches running speed.<br>*Test: Move just past the dead zone, then halfway, then all the way. Speed rises smoothly. Let go and check for drift while standing at an edge.*

- **GP25 · A jump you steer, with a little push.** In the air the stick still steers: about 60 % of the ground's grip, so you can fix a jump halfway, but you can't fly. A jump with the stick held adds a small push along it, about 1 m/s. The ground brakes it back to the walk on landing, so hops never stack into speed.<br>*Test: jump onto a box one step to the side and correct in the air; ten running hops in a row end at the run speed.*

- **GP26 · Checkpoints in many forms.** Progress is kept in steps, and each checkpoint is a thing in the world that fits the game: a camp, a flag, a buoy, a bench, a cabin, a radio. Reaching one is a small moment with a sound and a light. After a fall or a fail you are back at the last one in seconds, with what you earned.<br>*Test: fail on purpose in every area; you are back at a checkpoint within five seconds, no further than one minute of play behind, and you can name what the checkpoint was.*

- **GP27 · The shop follows you forward.** After each big checkpoint the place to upgrade moves up to it, or a new one opens there: the bench is carried along, the trader's cart drives up, a new stall unfolds. The move is a small moment you see. Nobody has to walk back across the map to spend.<br>*Test: at every big checkpoint, a place to upgrade is within 30 seconds of walking; in a one-hour run, no trip to spend money takes longer than that.*

- **GP31 · A stray direction never cancels a move.** Compare what the player meant with what the game threw away. A stick held slightly up while jumping, or a key still down from running, must not turn a valid jump, throw or dodge into a different action or nothing.<br>*Test: Repeat each main action ten times while also holding the nearest unrelated direction. Log every press the game ignored or changed, then fix the rule that dropped it.*

### Choices and risk

- **GP9 · Fast is risky.** The quick way can break something: carry more and you are slower and wider, throw it and it may smash. The safe way always works but takes time.<br>*Test: two ways through the same task, one fast and risky, one slow and safe.*

- **GP9a · Keep the horizon in the player’s hands.** Let dust, body motion and sound sell a landing. Keep the view stable when camera motion is off. A small field of view change should be optional.<br>*Test: Mark a point ahead, land and start walking again with no look input. The player still faces the mark and can move immediately.*

- **GP9b · Movement can be replayed.** Keep movement rules testable with a short recorded input sequence. Cover starting, braking, steering in the air, an early jump and one just beyond an edge.<br>*Test: Replay the sequence at two update rates and in the shipped player. Compare stopping distance and which jumps register. Trace a mismatch before tuning the feel.*

- **GP10 · Push your luck.** You can leave now with what you have, or stay for more while something gets worse.<br>*Test: a moment in every job where the crew argues about leaving.*

- **GP11 · Fail forward.** A failure changes the situation. It does not send you to a restart screen. The job goes on, worse and funnier.<br>*Test: no game-over screen in the middle of a job.*

- **GP12 · The wrong solution works.** If players find a silly way to do the job, it counts.<br>*Test: three different ways to finish the same job.*

- **GP13 · A judge with taste.** Someone in the world looks at the result and reacts: a client, a boss, an inspector. Careful work pays more than fast work, and what you broke comes off the pay.<br>*Test: the same job done carefully and done sloppily gives two clearly different endings.*

- **GP14 · Side money.** Things you find or do beside the job earn a little extra but do not finish the job.<br>*Test: one thing per level worth leaving the job for.*

### Difficulty and flow

- **GP15 · Harder by mixing, not by numbers.** A new level is something you know plus one new thing. Then two known things meet.<br>*Test: each level names its one new thing in three words.*

- **GP16 · New uses for old skills.** Vary an obstacle, timing or partner so that a move the player already knows solves a different problem.<br>*Test: Let a returning player tackle two jobs with the same kit. Record the new decision they make on the second.*

- **GP17 · Waiting has a purpose.** Let quiet moments carry anticipation, conversation or a useful choice. Cut a walk that only delivers the next instruction.<br>*Test: Mark each wait on a full route. Shorten one uneventful stretch and compare what people notice, discuss or miss.*

- **GP32 · The opening after a dodge can be used.** Time the gap a danger leaves: when it can first be reached after the required dodge, and when it closes. Count travel, wind-up and the slowest approach you mean to allow. An opening that ends before the first hit can land is no opening.<br>*Test: Play the slowest intended way through the danger five times. Write down the time ready to act and the time the opening closes. The player can act inside it at least four times out of five.*

- **GP35 · What gets stolen should hurt.** For every thief, animal or accident that takes something. It comes early, within the first two minutes or so, as soon as there is something to take. It takes what the player cares about: the most valuable thing, the money just earned, the tool used most, never only what lies nearest. You can see what it carries, hear it before it arrives, and chase it. If it gets away the loss is felt, about a minute of work. Something bought can always be fetched back and never disappears from the save. It comes more often and gets smarter all the way.<br>*Test: Make a table with one row for every five minutes from the start: how many times it came, what it took, how many seconds of work that cost, and how often the player saved it. No row is empty. A new player saves about half. Let it get away with a bought tool, save, quit and load: the tool can still be won back.*

- **GP18 · You can never get stuck.** Every vehicle can be left. Every stuck thing can be pushed or dragged by hand. Running out of something has a slow way out. If all else fails, holding one key for three seconds puts the player back on the last safe ground, with everything they carry.<br>*Test: a bot tries every trapped state it can find and always gets out. The hold key works from inside every hole and gap we can find.*

- **GP19 · The last bit is easy to find.** When little is left, the world shows where: it glints, it moves, it makes a sound. Nobody hunts for the last one percent.<br>*Test: time from 95 % to 100 % is not longer than from 85 % to 95 %.*

- **GP20 · Done at ninety.** The next place opens before the job is perfect. Perfect is for those who want it, with its own reward.<br>*Test: the next job unlocks at about 90 %.*

- **GP21 · A skilled player shows.** There are tricks to learn: catch a throw, bounce a load, chain a swing. A skilled crew is about twice as fast as a new one.<br>*Test: time for a new player and a skilled one on the same job.*

- **GP22 · Rituals.** Small things you do with your hands before the job: turn a key, pull a cord, open a can, switch on the radio. They cost seconds and make the place feel real.<br>*Test: one ritual per game that players do even when they do not have to.*

- **GP23 · Breaks are play.** There is always something silly to do instead of the job: a grill, a bin to throw at, a ball. It gives nothing and that is fine.<br>*Test: two players take a break without leaving the level.*

- **GP24 · Replay the job.** When the job is done, show it back fast: a timelapse from one fixed camera, from untouched to finished.<br>*Test: a ten second timelapse worth posting.*

## Co-op gameplay
_Part 6_

A co-op moment works when one person changes what another person decides to do. Use these checks for the modes the game actually offers.

### Why two are better than one

- **CO1 · Share the job. Name what travels home.** Show how a delivery changes the host’s world and which personal rewards a guest can keep. A machine bought for this workshop stays in this workshop.<br>*Test: Have a guest buy a machine and earn a badge. Reconnect to each home world. Check the machine, balance and badge against the promise made before joining.*

- **CO2 · Things too big for one.** Long, wide or heavy things that two to four carry together. Every grip steers. Walk different ways and it turns, jams in the door or drops.<br>*Test: a clip of two players carrying one thing through a door.*

- **CO3 · Both players choose.** One player might line up a moving cart while the other chooses when to release a sack. Both can change the result.<br>*Test: Switch roles on the same delivery. Both people can point to a moment when their partner changed their plan. Repeated waiting calls for a different handoff.*

- **CO4 · One sees, one does.** One player sees what the other needs: from above, through a window, on the tablet. A ping is enough to pass it on.<br>*Test: two players without microphones solve it.*

- **CO5 · On three.** Some things need everyone at the same moment: lift together, pull two levers within a second.<br>*Test: a clip where the crew counts down and one is late.*

- **CO6 · Throw your friend where you can’t go.** A thrown friend reaches a ledge, a roof or the other side. Each level has at least one spot that is only quick that way.<br>*Test: a shortcut taken by throwing a player.*

- **CO7 · Paths cross.** One door, one stair, one lift. The layout makes players run into each other with their hands full.<br>*Test: a heat map of a played job shows shared choke points.*

- **CO8 · A route for the smallest crew.** If solo is offered, provide a cart, a latch, a helper or another trip where a partner would help. A two-player-only game should say so before launch.<br>*Test: Disconnect a partner halfway through a lift. The remaining player can continue alone where supported or hold the shared state until a partner returns.*

### Messing with each other

Start with GP36 even when the game has no tools, shared wallet or physical characters.

- **CO9 · Every tool works on a friend.** And does something funny. No damage that matters: dizzy, flat, painted, flying.<br>*Test: one clip per tool used on a player.*

- **CO10 · Down for five seconds, less with help.** You are up alone in 5 seconds. A friend who lifts you has you up in 1. A reason to stay close.<br>*Test: both times measured.*

- **CO11 · Trolling costs a little, never the round.** Breaking the shared thing comes off the shared pay. It never ends the job and never locks anyone out.<br>*Test: a crew that only messes around still gets a funny ending and some pay.*

- **CO12 · The world shows who did it.** Paint in your colour, your footprints, your hat left at the scene. Blame without a text box.<br>*Test: look at a wrecked room and say who did it.*

- **CO13 · Small rivalries inside the crew.** Who carried most, who broke most, who fell most. Shown at the end, one dry award each. The wallet stays shared.<br>*Test: an end card that someone screenshots.*

- **CO14 · Nobody waits with nothing.** A player who is down, early or done can still do something: throw small things, heckle, play with the room.<br>*Test: no player is without an action for more than 10 seconds.*

- **CO15 · Gestures.** Wave, point, dance and one rude one, plus a ping. Enough to play without a microphone.<br>*Test: two silent players finish a job.*

### Getting together

- **CO16 · Join in one step.** An invite, or a short code you can read out loud. Friends only by default.<br>*Test: time from launch to both players in the same level, under a minute.*

- **CO17 · Drop in during a job.** A late arrival can see what the group has done, make a useful choice and leave without stopping everyone else.<br>*Test: Invite a newcomer halfway through a task. Let the host keep going without coaching. Time the wait for control and the guest's first choice that changes the host's next move separately. Ask what was already done. Record any help or a job finished without the guest. After they leave, the host can continue. With bots alone, understanding stays unknown.*

- **CO18 · It scales with the crew.** When extra hands skip the interesting part, adjust upcoming work automatically for the active crew. Try a second task or another route before adding more hits. Keep a payoff for good teamwork. Count each player once. Preserve finished work, purchases and rewards when the crew changes.<br>*Test: Run the same job with one, two, three and four players where supported. Compare time to first upgrade, idle time and completion against the target for that job. For a short job aim for 5 to 15 minutes. Join late, leave and reconnect during a task. Check that the remaining crew can finish and every screen agrees.*

- **CO19 · Voice that sits in the world.** Voice gets quieter with distance. Music and effects duck under it.<br>*Test: you can tell where a friend is by ear.*

- **CO20 · A fair stop when the host leaves.** Agree which progress belongs to the host and what guests keep. Show the last confirmed shared action on disconnect.<br>*Test: Leave during a purchase, then rejoin. The last confirmed balance and each player’s unlocks agree. A pending action has a clear outcome.*

- **CO21 · A way out with strangers.** A vote to remove a player, and no way for a guest to ruin the host’s saved home.<br>*Test: a guest cannot delete or sell what the host owns.*

- **CO22 · Let the inspector choose what to say.** A mechanic sees a split hose. The pilot can ask for the all clear. Let the mechanic tell the truth, keep quiet or bluff. A second look can catch the mistake. The hose decides what leaks.<br>*Test: Run the same fault twice. Report it and fix it once. Call it good and leave it once. Compare the two players’ views and the failed part. Then give a false alarm on a sound machine.*

- **CO23 · Give the crew a loudspeaker.** At a shared microphone, show the speaker, the audience and when the line is live. Let a passenger react to a chime or a call even when players decline voice. Keep mute and block in force.<br>*Test: Send a test tone from the station to the far end of one vehicle. Try another room, a muted listener, leaving the station, losing focus and pausing before permission arrives. Check for silence and try the call without a mic.*

## Features: what a game ships with
_Part 7_

For this physical co-op format, choose the features the player needs to finish the job. Test each selected feature in play.

### Core features for this format

1. Solo play and online co-op for two to four, with invites.
2. One job you can see, made of real things.
3. Grab, carry and hold-to-throw for everything loose, friends included.
4. Real ragdoll, up again in five seconds.
5. A ladder of tools, with at least eight purchases that change how you play.
6. A shop in the world, bought with your hands.
7. At least one machine that is too strong for the job.
8. One secret you see early and reach late.
9. An end card with one dry award per player.
10. Enough new decisions to fill the promised session.
11. Controller and keyboard, a save file, sound and picture settings, a field of view slider, and no frame cap.
12. A "Report a bug" button, tooltips on every icon, and a ring on everything that takes time.

### Pick what fits

1. A room to start in, with at least five things to play with.
2. A second kind of job with the same tools.
3. Two things per level that go wrong by themselves.
4. Drop in and drop out during a job, and a short join code.
5. Voice by distance, a ping and four gestures.
6. A job that scales with the size of the crew.
7. Hats, one per player, and keys you can change.
8. A home that fills up and can be furnished.
9. One big build paid for piece by piece.
10. Machines that do the job for you in the last third.
11. Three small games at home.
12. A collection shown in the world.
13. A judge who writes a receipt.
14. A timelapse of the finished job.
15. A timer, medal times and leaderboards per level and per crew size.
16. A radio in the world.
17. Weather, night and one twist rule per session.
18. A level editor, so players make places for each other.
19. Achievements.

## The buy button
_Part 8_

Ten questions for a physical co-op game with a store page. Ask a new viewer what they expect to play, then compare that answer with their first session. A clear answer tells you what the page communicates. Sales need separate evidence.

1. **Can a stranger read the clip?** Play 15 seconds on mute. Ask what changed and who caused it. (H1, H2, D2, I2)
2. **Can they describe a turn?** Ask for one sentence and the character or object they remember. (A1, B1)
3. **Does the move hold up?** Watch a second attempt without a reward. (I1, I2, C2, G5)
4. **What did a friend change?** Look for a moment the other player had to react to. Let each person opt out of a joke. (B4, B5, D2, D8)
5. **What does it take to join?** Say what each player needs to own. Follow a real invite and time the first shared action. (H3, H4)
6. **Is there a place worth revisiting?** Leave the crew’s room and come back. Ask what they changed. (E1, E8, I8)
7. **Can both people point to a shared goal?** Compare the same view before and after the job. (F1, I7)
8. **Does a purchase change play?** Try the same task with the old and new tool. (F2, F3, E7, I4)
9. **What changes later?** Let a returning player demonstrate an option they did not have on the first run. (I5, C5)
10. **What caught their eye?** Ask what they would like to investigate. Wait before suggesting an answer. (F4, I6)

### Not everything in every game

Use points 1 to 5 when selling a physical co-op game. Add 6 to 10 and group I when those choices suit the player. A free browser race can have an excellent finish with no purchases.

Don't bolt a rocket, a base or robots onto a game where they don't belong. A small game that does three things really well beats one that does ten halfway.

The test for every choice: does the evening with friends get more fun because of this, in this game?

## The order
_Part 9_

For a new game, build enough to answer one question at a time. For an existing game, start at the first broken step in the player's route.

1. **Promise.** Write A1. Show the decision in a quick sketch and ask two people what they expect to do.
2. **One action.** Give the player one tool and one target. Try GP3 without money or a long introduction.
3. **A place.** Light the route, show what matters and make contact easy to read. Use LT1 to LT3.
4. **A consequence.** Let the player complete a job, reach a finish or discover a new path. Test a miss and a recovery.
5. **A friend.** Bring in the second player if promised. Use B4 and CO3 now. Test joining late and playing from opposite sides.
6. **Another attempt.** Watch what changes on a second try. Only add a purchase if it changes how people play.
7. **An interruption.** Try a pause, a lost connection and a return. Verify what loaded before writing over anything.
8. **A stopping point.** Let the player save and leave after a satisfying result.
9. **More depth.** Build a second route or tool when the first one earns another turn. Cut busywork first.
10. **Delivery.** Test the release on the platforms you promise. Show footage of the version people can actually get.

### Plan before you build

Every new game gets two documents before the first line of code.

- **O1 · A design document.** What the game is: the idea, the rules, the characters, the levels, the numbers.<br>*Test: Use the design document to walk through the first job on paper. Two readers agree on who does it, where it ends and what it pays.*

- **O2 · A production plan.** In what order it is built, and when each part is perfect.<br>*Test: Pick the next job on the plan. The builder can point to what must work first and the result that will let the next job start.*

- **O3 · Milestones in order.** Controls and feel come first.<br>*Test: Open the earliest playable build. It lets you move, turn and use the first tool before any upgrades appear.*

- **O4 · Keep the proof beside the decision.** Pick the few checks that could change today’s decision. Link each result to the build and the observation. Leave an unanswered question open.<br>*Test: Open a claimed improvement. A teammate can repeat the action, see the original failure and explain what evidence would reverse the decision.*

- **O5 · A detail list for every part.** The same list repeated for every level, mini game or character. It is what keeps the work from running out after an hour.<br>*Test: Lay the first and last level lists side by side. Every detail checked in the first has a matching check or a reason to skip it in the last.*

- **O6 · A quality bar.** Feels good, looks good, funny, hard, and compared with a game that works.<br>*Test: Compare the first delivery with the same task in the reference game. Each verdict on movement, looks, humour and difficulty points to a moment in the two recordings.*

- **O7 · Choose the pieces the job uses.** Start with the sentence in A1. Pick relevant parts from KIT1 to KIT15. Add other pieces only when the next playable test needs them.<br>*Test: Take one unused block out of the plan. If the player can still complete the promised action and understand the result, leave it out.*

## House rules
_Part 10_

- **R1 · No signs that explain.** The game is understood from shape, colour, light, sound and what things do when you touch them. If a thing needs a sign, rebuild the thing. Text that belongs in the world can stay: a shop name, a price tag. At most one joke sign per room.<br>*Test: a new player finds the job in 30 seconds without reading anything.*

- **R2 · No cutscenes.** The story is in the world and in what the players do. The one exception is the short opening (SY14).<br>*Test: after the opening, control is never taken from the player.*

- **R3 · Real ragdoll.** A thrown player is a jointed body that hits things, keeps the speed of the throw and gets up softly. Same on every machine.<br>*Test: a clip in motion, not a still.*

- **R4 · Hold to throw far.** Tap is a short toss. Holding charges for about a second. Heavy things go shorter. The charge shows in the world, not in a HUD. Works for every throwable thing.<br>*Test: one clip with a tap, a half and a full throw.*

- **R5 · Nothing glitches in motion.** No flicker, no walls passing through each other, no floating things, no swimming shadows. Faults show when the camera moves, so look for them walking and turning.<br>*Test: five seconds of walking and turning, frame by frame.*

- **R6 · Keep the smallest useful evidence.** Capture the exact moment that settles the question. Use a short clip for motion, a still for layout, a measurement for timing and player observations for learning. Respect consent and hide personal information.<br>*Test: Another person can identify the build, starting state, action and outcome from the record and reproduce the check.*

- **R7 · Take the shape and the feel, nothing else.** Other games teach us form. No name, character, art, level or text is ever copied.<br>*Test: nothing in the game can be pointed at in someone else's.*

## Characters
_Part 11_

If the character carries the joke, test it in a plain room and again in play. Ask what the character appears to be doing from the normal camera.

Tivolit and the meteorite game hold our best characters so far.

### Shape and proportions

- **CH1 · One simple round body.** A capsule or a bean in one colour, about three heads tall. Variants differ in colour, never in shape.<br>*Test: Show three characters as small silhouettes on the game background. A new player picks out their partner without the name tag.*

- **CH2 · Fat low, narrower on top.** The body runs from 0.14 m to 1.45 m above the ground.<br>It is widest low, about 0.39 m from the middle, and a little narrower on top.<br>Arms and legs are short rods with round mitts and boots.<br>*Test: Turn the figure sideways against a bright wall. The widest point sits below the middle and you can count both boots as it walks.*

- **CH3 · Big eyes.** Two white eyes at about three quarters of the height, each about a fifth of the head's width.<br>On the bean: each eye is 0.20 m wide, at 1.125 m height, 0.118 m from the middle. That is a seventh of the body height per eye.<br>Retune colours, hat and vest. Keep the proportions and the eye size.<br>*Test: Line up the crew facing the camera at the same distance. Both eyes stand out on every face and line up across the row.*

### The face

- **CH4 · Everything in the face moves.** Lids, pupils, brows (17 × 5 cm) and a mouth of three lip pieces around a dark opening.<br>Heavy lids carry the mood. Two big eyes are enough for a reaction.<br>The eyes follow what happens.<br>*Test: Roll a ball past a waiting character and let it drop out of sight. The eyes follow it down and the lids, brows and mouth change as it falls.*

- **CH5 · At least four faces.** The face changes on a hit, a fall, a job done and while waiting.<br>Tivolit has six: tired, glad, shocked, grumpy, dizzy, asleep.<br>*Test: one picture per face.*

- **CH6 · Faces read in a thumbnail.** Start with the size of the face in the actual shot. A raised brim can reveal the eyebrows. At a distance the whole pose may need to carry the reaction.<br>*Test: Show two expressions from the same camera at the smallest intended display size. Try a 320 px wide frame for a mobile preview. Hide captions and sound. Ask fresh viewers what happened in each and record any mix-ups. Repeat from behind if that is the usual view. A close-up alone leaves this open.*

### Colour, hat and silhouette

- **CH7 · The hat says who you are.** Wider than the body, one per player. A boater, a pom hat, a rain hat, a crushed top hat.<br>Hair is one chunky lump in a strong colour.<br>*Test: Hide the names and watch the crew pass behind a low wall. Each player can pick out a friend by the hat alone.*

- **CH8 · Colours nothing else has.** One colour per role. In Tivolit the vest is lime and the gloves are turquoise, and nothing else in the world has those two. Lime is a person. Turquoise is a hand.<br>Skin tones: F2DDB0, F2A3A0, 9EDDB6, BBAAF0.<br>*Test: Cover the names in a crowded yard. A player can pick out every teammate and both working hands by colour without mistaking a prop for either.*

- **CH9 · Readable from behind.** A big backpack, as wide as the body, when you see a character from behind.<br>*Test: Follow a friend carrying a full load away from you. The broad pack still marks their back when they turn a corner.*

- **CH10 · Name over the head.** A thin white frame you can see through, and a speaker icon while the player talks. Each player may get their own font.<br>*Test: you can say what your friend is doing from 30 metres.*

### Movement and life

- **CH11 · Clumsy, but always the same way.** Weight, slide, stumble.<br>*Test: Replay the same approach to a low obstacle three times. The player can predict where the next step will land, even when the pose looks clumsy.*

- **CH12 · Alive when nobody touches it.** Idle movement, blinks, reaction faces, a comic ragdoll.<br>*Test: Leave a friend standing still for half a minute, then let the floor tip. They shift and blink before the fall, react and go limp on the way down.*

- **CH13 · Every hurt leaves its own mark.** Paint, soot, splashes, glowing skin. Each way to get hurt has its own funny result on the body.<br>*Test: three kinds of damage, three different results, and the time until playing again.*

- **CH14 · Death is a joke.** A see-through copy rises 3 to 4 metres in one second. Up again within 5 seconds.<br>*Test: Time a fall from a friend's view. The ghost rises above the crew in a second and the player can move again within five seconds.*

- **CH15 · Customers and patients are bodies too.** They go slack and can be dragged and thrown. The wrong solution should work.<br>*Test: Drag a stranded customer to the door and toss them onto a waiting cart. Their arms and legs hang over the sides and the delivery still counts.*

### Voice and sounds

- **CH16 · Hear what your friend does.** What a character does can be heard, not only seen. A speaker icon shows who talks.<br>*Test: Face away while one friend works and another speaks. Identify the job by ear, then turn and find the speaker icon over the right head.*

- **CH17 · Our own characters and voices.** Own characters and jokes. Never copyrighted memes or sounds. Never a real person's voice.<br>*Test: Pick a face and a spoken joke from the opening scene. Trace both to the team's own sketches, script and original character voice.*

- **CH18 · Short barks, with subtitles.** Characters speak in one to four words at the moment something happens: a warning, a cheer, a complaint. Never a speech. Each bark has a subtitle that can be turned off, and the same line never plays twice in a row.<br>*Test: ten minutes of play; list every bark heard, with its subtitle on screen.*

- **CH19 · A family resemblance.** For a series, try a shared face or movement with a silhouette specific to the job (CH7). Carry it from the cover into play.<br>*Test: Mix three covers, hide their titles and ask which belong together. The viewer can still tell the characters and their jobs apart.*

- **CH20 · Feet stay on what carries them.** On a raft, a deck or a moving floor, the feet stay planted and footsteps play only when the character really steps. The floor's motion is not a step.<br>*Test: Stand still on a moving platform for ten seconds, then walk across it. Count the footstep sounds and watch the feet: no slide and no steps while standing.*

### How a character is judged

1. A still of the character alone, in an empty room. Someone smiles, or it is not done.
2. Character stills use a narrow camera, 40° field of view.
3. One picture per face, each read at 320 px wide.
4. A clip of the character thrown, hitting something and landing. A still does not count.

## Art
_Part 12_

Decide how this place should feel to play in. Keep its silhouettes and surfaces recognisable at a glance. The examples below start with a bright physical comedy. Choose colour, scale and light for the actual scene.

### Style

- **AR1 · Give each place a recognisable silhouette.** Choose a light direction, material family and shape language for the place. A toy town might use rounded roofs and blue shadow. A wet valley might use broken ridges and leaf shade.<br>*Test: Show a small view without text. A new player can point out the place to work, the route there and one shape that belongs to this game.*

- **AR2 · Colour has a job.** Keep important colours distinct across the day. Use shape or value as a second way to read an instruction.<br>*Test: Remove colour from the image and ask someone to find a ripe crop, an active station and a closed route. Each has a cue beyond its hue.*

- **AR3 · One style that holds together.** Clean silhouettes, one palette, real shading and surface detail. No flat grey or beige boxes.<br>*Test: side by side with a game that sells in the same genre, ours is at least as good.*

- **AR4 · Not too much stuff.** What the player should find or do is the clearest thing in the picture.<br>Decor like stones, sticks and junk is sparse and quiet. The ground feels alive, never messy.<br>*Test: in every still: does the goal show at once, or does it drown in decor?*

- **AR5 · A readable way out.** Keep important shapes clear of pure black and blown highlights. If darkness changes the task, let players see it coming and reach a light or an exit.<br>*Test: Cross into the darkest playable room with standard brightness and with brighter assistance. Find the door and the nearest useful object in each pass.*

### Colour

- **AR6 · One colour per role.** In Tivolit, red and cream is the ride. Lime is a person. Turquoise is a hand. Yellow on black means "this comes off".<br>*Test: Freeze the busiest moment on the ride. A new player can point to the operator, the working hand and the loose part by colour.*

- **AR7 · Hazard stripes.** Yellow FFC81E on black 17171C, on everything that can break, come loose or open.<br>*Test: Walk around a closed machine and mark every striped joint. Open it and check that the marks match the parts that move or come off.*

- **AR8 · A palette, as an example.** Tivolit's ride: red D23A33, cream F2E6C8, yellow FFC81E, steel 5B6472, dark 23262E.<br>Props: cone orange F2702A, crate B98A4E and 7A5630, drum blue 2E6F8E, iron 2A2F3A.<br>Wrench: steel AEB8C6, grip D23A33, wheel FFC81E.<br>*Test: Put a cone, a crate and a drum beside the ride. From the entrance each keeps its own colour and the wrench grip still matches the red paint.*

### Materials and surfaces

- **AR9 · Three finishes.** Matte: metalness 0, smoothness 0.12. Cloth, wood, rubber.<br>Paint: metalness 0.05, smoothness 0.62. Painted metal and plastic. Most things.<br>Steel: metalness 0.75, smoothness 0.7.<br>*Test: Turn a cart with a canvas bag, a painted rail and a steel rim under one lamp. A broad shine moves over the paint, the rim catches a sharp reflection and the weave stays visible.*

- **AR10 · Glow is colour plus bloom.** A bulb is an unlit sphere with its warm colour turned up 3.4 times. Bloom does the rest.<br>Bulbs are 10 to 11 cm on a machine, 24 cm on top of a pole. Strings sag between poles.<br>Bulbs flicker with the machine they sit on and go almost dark when the power is off.<br>By day glow is rare. Use it for the one thing that must pull the eye.<br>*Test: Start the machine at dusk and cut its power. You can count the warm bulbs through the glow as they flicker and fade with the motor.*

### Light and shadows

- **AR11 · Light the thing you want someone to touch.** Try a warm side light and a cooler sky fill. Turn the object until its working edge, grip and contact separate. Add another light only when it solves a visible problem.<br>*Test: Move the object from sun to shade and view it at playing distance. A player can still point out the grip and tell which side is facing them.*

- **AR12 · Protect detail in daylight.** Angle the sun across the route. Let skylight fill the shade and pale ground bounce warm light onto a hand or a hull.<br>*Test: Turn from a bright horizon to a shallow groove at your feet. Follow it into shade. The rim, its shadow and the grain of the untouched surface stay distinct.*

- **AR13 · Let a lamp guide the night route.** Separate the light on a destination from the background. A warm lamp and a cool sky are one starting combination.<br>*Test: Turn away and back on the darkest route. A newcomer finds the correct door without mistaking a bright distant window for it.*

- **AR14 · Pay for the light that changes the scene.** Try one light for nearby bulbs. Use emission for a visible filament. Use a real light where a moving object must catch it.<br>*Test: Walk past with a carried object. Compare one active light with several. Keep the least expensive setup that shows the object entering and leaving the pool of light.*

- **AR15 · Shadow contact before distance.** Set a working distance from the player’s task. A 4096 map over 50 metres is one comparison for a large outdoor scene. Try a shorter range and simpler distant shadows on the web.<br>*Test: Walk beside a cart from the near end of the yard to the far gate. Its wheels stay planted in soft shadows that move smoothly across the ground.*

### Sky and ground

- **AR16 · Depth outside.** Layer a clear foreground, a playable middle distance and a quieter horizon. A band of mist can separate ridges if it leaves the path clear.<br>*Test: Show the route in clear weather and in mist. Two players agree on the next reachable ledge before either moves.*

- **AR17 · Keep a route through a bright doorway.** Use a floor and a wall of different values. Give the door a frame that survives looking towards a bright exterior.<br>*Test: Carry something from outside to a shelf and back. A player can see the threshold and choose the right shelf before their eyes have to readjust.*

- **AR18 · A night sky gives the world an outline.** Place the darkest silhouettes against a readable patch of sky. Reserve the strongest contrast for the route, the threat or the friend.<br>*Test: Follow a friend over a ridge and under a roof. Their outline stays separate from the trees, even when their name is hidden.*

- **AR19 · Wet ground tells you where it rained.** Use wider reflections on rough ground and a cleaner image in puddles. Keep a dry strip under a roof. Try a simpler sky reflection at distance.<br>*Test: Walk across the join in motion. The player distinguishes ground from deep water and the reflection stays attached as the camera turns.*

### Post-processing

- **AR20 · Choose a tone curve with real materials.** Compare Neutral and ACES at matched middle brightness on the same scene. A bright toy town may benefit from Neutral. Pick the result that keeps useful colour and highlight detail.<br>*Test: Move a red toy and an orange cone from shade into full sun. Their colours stay distinct and the brightest side of the toy still shows its moulded detail.*

- **AR21 · Leave edges inside a night glow.** Set exposure first, then add the smallest halo that makes a lamp read at distance. Check the darkest corner as well as the brightest sign.<br>*Test: Toggle bloom off and on from the same spot. The bulb, frame, handle and nearby warning remain separate at both settings.*

- **AR22 · Protect small daylight highlights.** Try a bloom threshold around 1 and an intensity near 0.3 as a starting comparison in the chosen pipeline. Tune to the scene and keep UI out of the effect.<br>*Test: Look towards a bright sky over a white roof. The roof line, window and prompt each have an edge during a slow pan.*

- **AR23 · Clean edges in motion.** Compare edge treatments at the real drawing size. Test a lower-cost option beside 4× MSAA. Record the effect of HDR, render scale and any second pass separately.<br>*Test: Pan slowly past a thin railing against bright water. Each bar keeps a smooth outline through the turn and the gaps stay open.*

### Camera

- **AR24 · Frame the action first.** For a player camera, leave enough room to see the next target and where the object will land. Check different aspect ratios and fields of view.<br>*Test: Carry the largest object into a corner with a friend. At both ends of the field of view setting, the player sees the target and the exit.*

- **AR25 · Give the main subject space in a still.** For a cover or a store still, try a large subject with a quiet edge around the silhouette. Choose the framing separately from the interactive camera.<br>*Test: Shrink the cover to a library tile. A viewer can describe the subject’s action and identify the object it affects.*

- **AR26 · Show size through a familiar object.** Place something recognisable beside an unusual structure. Use a player’s route past it to reveal the scale.<br>*Test: A viewer can tell which doorway fits the vehicle before it reaches the building. Check from the playable view as well as the wide shot.*

- **AR27 · Let light change the job.** Where players carry or place lamps, show what the beam reaches on the surface. Keep a way to recover a dropped light.<br>*Test: Move a lamp from the floor to a shelf. A player can describe the newly visible path, retrieve the lamp and get back to the entrance.*

- **AR28 · A find has a recognisable shape.** Use value, form or a restrained highlight to distinguish an important find. Treat a glow as support for a real material.<br>*Test: Show the scene in motion, then in greyscale with glow off. A new player can still point out the find and where to reach it.*

- **AR29 · A usable light in a dark opening.** If a portable light is essential, give it before the first dark stretch. Show its current binding and leave an alternative for players who need more light.<br>*Test: Enter the first dark room twice with a remapped control. The player can restore a usable view, find the door and return without a reset.*

## Lighting in motion

Choose a route, an object and a decision. A still can show colour. Walk through the light to judge a change of state, an edge or a crossing.

- **LT1 · Find the working edge.** Test a decision in the actual player camera at noon, in shade and against the brightest background.<br>*Test: At a small size, ask a new player to point out what to use. Repeat in greyscale without a marker. Record first choices and misses in each view.*

- **LT2 · Contact through movement.** Check a wheel, foot or floating object across a slope, a corner and a change of detail level.<br>*Test: Pause on both sides of each transition. A viewer can tell when it touches, lifts or gets stuck. No sliding patch of shadow suggests a false landing.*

- **LT3 · A material shows its state.** Show the change from a distance and up close. A receding wave leaves a thin sheen beside dry sand.<br>*Test: Put two states side by side in sun and shade. Swap their positions. A player picks the usable one at both distances without a label.*

- **LT4 · A crossing keeps its bearings.** Track a friend or an exit as you cross a doorway or waterline. Pause at the boundary and turn back. If the inverse projection expects [−1, 1], check that the engine or shader converts WebGL depth from [0, 1] exactly once.<br>*Test: Cross at 30 and 60 frames per second. No flash, fog jump or roll hides the exit. For water, verify that 10 cm reads as 10 cm in the browser and foam follows the shore as you turn.*

- **LT5 · Measure one lighting change.** Freeze the route, weather and camera. Verify the selected effect actually changes in the tested build before comparing its cost.<br>*Test: Capture frame times with and without the effect. Report median, p95, p99, worst stall, real drawing size and hardware. A difference within normal run variation stays unknown.*

- **LT6 · Both players can see the same choice.** Use a high and a low graphics level in the same place. Include a friend against the sun and an obstacle in shadow.<br>*Test: Both players can identify the friend, the hazard and the safe opening with sound off. Neither level removes an obstacle or gives away a hidden route.*

## Textures and surfaces
_Part 13_

Colour and shape do the work. Texture only adds life up close.

- **TX1 · Colour first.** A thing reads by its flat colour and its shape from across the room. If it needs its texture to be understood, the shape is wrong.<br>*Test: shrink a still to 320 px wide; everything still reads.*

- **TX2 · No photos.** Surfaces are painted or made from soft noise. Nothing looks scanned.<br>*Test: no surface could be mistaken for a photograph.*

- **TX3 · No visible repeat.** A big floor or wall never shows the same patch twice in one picture.<br>*Test: a wide still of the biggest surface; you cannot find the tile.*

- **TX4 · The same sharpness everywhere.** One number of pixels per metre for the whole game. Start value: 256 per metre. A blurry wall next to a sharp crate is a fault.<br>*Test: a still with a big and a small thing side by side; equally sharp.*

- **TX5 · Three kinds of detail, plus soft grain on big ground.** A soft shadow in the corners. A soft fade to darker near the ground. A lighter line along the edges. Big surfaces you walk on or dig in also get one soft grain: sand specks, rock pores, plank lines. Low in contrast, big in scale. Small parts stay clean.<br>*Test: from two metres the ground looks like a material; shrunk to 320 px it still reads by colour alone.*

- **TX6 · Wear shows use.** Scuffs where hands and feet go: handles, steps, corners. Wear is lighter than the paint, never brown fog over everything.<br>*Test: you can see which door is used most.*

- **TX7 · Patterns are big and simple.** Stripes, checks, dots, at toy size. A stripe is at least 8 cm wide.<br>*Test: the pattern reads at 20 metres.*

- **TX8 · A material is a look, a sound and a way to break.** Wood, metal, rubber, glass, cloth, stone. Each has one finish, one hit sound and one way of coming apart. You know how a thing will sound before you hit it.<br>*Test: hit six materials with your eyes closed and name them.*

- **TX9 · States you can see.** Clean, cracked, broken. Dry, wet. Plain, painted, sooty. The surface changes when something happens to it and stays that way.<br>*Test: the same surface in three states.*

- **TX10 · Marks stay, with a ceiling.** Splashes, footprints and paint stay where they landed. The oldest fade when there are too many.<br>*Test: walk through paint and follow your own trail.*

- **TX11 · Smooth, not noisy.** No bumpy surface noise. Shine comes from the three finishes: matte, paint and steel.<br>*Test: nothing sparkles or crawls when the camera moves.*

- **TX12 · Explain the brightest surface.** Keep the light source believable and preserve material detail. A handle or ripe berry can stand out by contrast alone.<br>*Test: Compare sun, shade and darkness with bloom off. A lamp reads as a source and a nearby usable object keeps its texture.*

- **TX13 · Text on a surface follows the sign rule.** A shop name or a price tag. Nothing that explains.<br>*Test: Read every painted word between the entrance and the till. The signs name places or show prices, and the player can work out the job from the objects.*

- **TX14 · It works in grey.** Take the colour away and the main thing still stands out from the background.<br>*Test: a grey version of a still; the goal is still the clearest thing.*

- **TX15 · Holes are soft and deep.** Anything dug, carved or broken has a rounded lip and a dark inside, so a hole reads in one look from above.<br>*Test: in a top-down still you can count the holes.*

- **TX16 · A sign is an object somebody made.** Decide who made it and build it their way: painted wood, enamel, cut letters, bulbs, neon. The letters are part of the surface and take its light and wear. Never the menu font, never text floating on a flat panel. Worn, a little crooked, real size, about three words, and no two signs side by side alike.<br>*Test: shrunk to 320 px, no sign looks like part of the HUD.*

- **TX17 · Ground is two surfaces meeting by height.** Grass grows between the stones, sand fills the gaps between pebbles, moss sits in the joints. Where two grounds meet, the higher one wins at the edge; they never fade into each other like a crossfade.<br>*Test: a still at 1.7 m where two grounds meet; you can say which one lies on top.*

- **TX18 · The ground is projected in the world, in metres.** Ground, rocks and walls take their pattern from world position, from above on flat ground and from three sides on rocks. A stone is the same size on every mesh, and nothing stretches on a slope.<br>*Test: a still of a steep rock and the flat ground beside it; no stretched pattern, the same grain size on both.*

- **TX19 · Wet is a state of the same ground.** Wet ground is darker and shinier, the lows fill with puddles first, and porous ground (sand, mud, joints) darkens more than stone. Sand by the water is wet; sand up the beach is dry.<br>*Test: a dry and a wet still of the same spot; the puddles sit in the low spots only.*

- **TX20 · Reuse a tested surface.** A shared stone or timber material can save work. Adapt scale, wear and response to the weather and camera of this place.<br>*Test: Compare the reused surface in two settings under the same light. Check scale against a foot or wheel, visible wear and how a wet patch reads at normal distance.*

- **TX21 · Paint the level, then texture it.** One soft colour map covers the whole level: lush, dry and damp patches, worn yards, banks along the water. The tiled ground only adds grain on top. Paths come from the map, not from random noise, and where a path meets grass the edge stays crisp.<br>*Test: a still from high above; you can tell the yard, the path and the river bank apart by colour alone, and no two patches look alike.*

- **TX22 · Paths are laid by hand.** Built paths and squares are stones in a pattern: rectangles in rows, each stone its own tone, sunken joints, a darker kerb along the edge.<br>*Test: a still at 1.7 m; the path reads as a path at a glance and looks laid, not printed.*

- **TX23 · A painted picture keeps its picture.** Signs, posters and photo boards keep their painted texture even in a flat-colour look. Flat colour per face turns a picture into patches.<br>*Test: the same sign in both looks; the picture reads in both.*

## Assets
_Part 14_

For the Hyperscrap look, start with a few chunky shapes. Choose other proportions when the game needs a different silhouette.

- **AS1 · Two shapes build everything.** A profile turned round an axis, or a box with rounded edges. No sharp box anywhere.<br>*Test: Turn a finished machine against a plain background. Each large part has a smooth curved profile or a box shape with rounded corners.*

- **AS2 · Rounded edges.** Edge radius 1 to 2 cm on small parts, 3 to 6 cm on things from the size of a hand to the size of a crate.<br>*Test: Slide a lamp past a handle and a crate. A thin highlight wraps around the handle and a wider one follows the crate corner.*

- **AS3 · Enough sides.** Round things get 20 segments. Bolt heads get 6, with flat shading.<br>*Test: Spin a wheel slowly in close view. The rim looks round through the whole turn and each bolt head still shows six flat sides.*

- **AS4 · Chunky sizes.** A bolt head is 12 cm. A lever knob is 17 cm. A wrench is half a metre.<br>*Test: Stand where the player first reaches the machine. The hand fits the knob, the wrench spans the bolt and each part is easy to pick out.*

- **AS5 · The tool is too big on purpose.** In the hand it is scaled up about one and a half times.<br>Tilt the tool head away from the camera. Pointed back at the camera, a tool reads as a grey bar.<br>*Test: in first person, the glove and the tool are in the picture, and the tool looks like a tool.*

- **AS6 · The shape says what it does.** One tool does one thing, and you see at once which.<br>*Test: a new player uses the right tool on the right thing without text.*

- **AS7 · Tool levels differ in shape.** Not only in colour. Thickness 2 %, 5 % and 9 % of the picture's width, and one new part per level.<br>*Test: Lay all three tool levels on the floor in a black and white picture. A player can put them in order and point to the part each upgrade adds.*

- **AS8 · Real size in the shop.** A ware is shown at its real size, with the price on it.<br>*Test: Buy the item on display and carry it back to the shelf. It fits the same space and the amount spent matches the tag.*

- **AS9 · Loose parts that land well.** Any object can become a loose body that rings, sparks and splashes when it lands, and stays.<br>Its size sets how loud and how deep it sounds.<br>A part that falls keeps the speed it had.<br>*Test: Let a small and a large part roll off a moving cart. Both carry forward and settle where they land, with a deeper, louder sound from the large one.*

- **AS10 · Debris has a ceiling.** About 20 board pieces and 40 bricks stay per wall section. Past that, the rest goes to sleep.<br>Under 300 live physics bodies per place.<br>*Test: Break several wall sections in quick succession. Each leaves roughly twenty board pieces and forty bricks while older rubble settles and the live body count stays below 300.*

- **AS11 · Reuse a part with a clear job.** Keep common behaviour in a shared source. Tune size, response and motion for the people using it here.<br>*Test: Place the same kit part in a second game and change its size and speed. Both copies still perform the same action and share the same source.*

- **AS12 · Nothing looks unfinished.** No grey boxes. No placeholder look. Nothing that pops in as you move.<br>*Test: every still: does anything look unfinished? Fix the worst first.*

- **AS13 · Nothing hangs in the air.** Watch the grip from the side. A close camera can hide a gap that a teammate sees with every step.<br>*Test: Carry one object through a turn and put it down. Repeat with an interruption such as a jump or another player lifting the carrier. Compare the last held frame with the first free frame from the normal camera and an outside view. The object touches the intended grip until release, leaves once and settles on the ground. Walk away with both hands attached. No duplicate hands or tools stay behind. If you change the pose, recheck the same throw and landing spot.*

- **AS14 · The tool in your hand is the best-made thing in the game.** It is on screen all the time, so it gets the most parts: vents, a rubber grip, screws, paint worn at the edges.<br>*Test: a still of only the tool holds up at full size.*

- **AS15 · Nature and props come from one studio library.** Trees, plants, rocks, crates, furniture and rooms are built once, with levels of detail and collision, and every game only changes the tint. Like the ground (TX20), a better tree there makes every game better at once.<br>*Test: the game's trees, rocks and props come from the shared library, tinted to its colours; none are one-off grey stand-ins.*

- **AS16 · Two looks in the library, one per game.** Every shared tree, plant and prop exists in a true-to-life and a stylised version. A game picks one and uses it everywhere.<br>*Test: a sheet of the library in both looks; nothing is missing a twin the games use.*

- **AS17 · One thing per room makes you look twice.** Not plain furniture: a pet rock in a dog bed, an octopus climbing out of a bucket. It moves a little (sways, shivers, blinks) and reacts when touched.<br>*Test: a still of every room; name the odd thing in each.*

- **AS18 · Props from AI images: one object, no words, no glass.** The concept image shows one object on white, three-quarter view, with no text anywhere. Glass comes out solid, so the idea must work without it. Each generation and its cost is written down.<br>*Test: the cost log has a line for every model, and no model has fake letters or an opaque window.*

- **AS19 · A build carries only what the game uses.** The game lists the surfaces, trees and props its code names, and the build packs only those.<br>*Test: the build size before and after a library grows is the same.*

- **AS20 · Nothing renders inside out.** Every new model is seen once in light before it ships. Trunks, stems and tubes that come out black are faces turned inward, not dark paint.<br>*Test: a lit row of every new model; nothing is black that should have colour.*

## World and level design
_Part 15_

### Places and rooms

- **W1 · The world hangs together.** You walk from the lobby out to the street, the shop, the big machine and the big build. No loading screens in between.<br>*Test: Follow a friend from the lobby through the shop to the work site. Keep them in sight through each doorway as the job carries on.*

- **W2 · Big shapes first.** A few giant rocks, then groups of trees in three sizes, then small things.<br>*Test: Approach the clearing from the far side of the map. The rock shapes lead you in, the trees break into groups and the small plants come into view at your feet.*

- **W3 · One colour per place.** Each zone has its own mood, its own ground colour and its own things.<br>*Test: Show one cropped view of the ground and nearby props from each zone. A returning player can place every picture on the map.*

- **W4 · Keep open routes passable.** Let players leave the path and round the end of a pier. Match collision to visible barriers. Give a dead end a discovery, a view or a way home.<br>*Test: Record a trip along each boundary and behind the largest landmark. Cross open gates both ways, slowly and at speed. An invisible wall or a shortcut through a solid barrier fails the trip.*

### Readable goals

- **W5 · A goal you can distinguish.** Give the next usable thing a clear edge, light, motion or sound. Prevent distant prices and future goals from taking over the route.<br>*Test: From the spawn and the last bend, ask a new player to point at the next usable object. Repeat with the largest captions and no sound.*

- **W6 · The world teaches the rules.** Colour-coded zones. Plain lines on the floor that lead to the goals. Striped warning tape on everything that can break.<br>A shift timer is a wall clock with a coloured sector.<br>*Test: Hide the instructions and start a shift. A new player follows the floor markings to the job, spots the loose part and reads the time left from the wall clock.*

- **W7 · Danger arrives with a warning.** Give the player enough time to notice the warning and move. Pair a sound with a visible change in the world.<br>*Test: Trigger the danger while music, conversation and a reward overlap. Repeat in silence. A newcomer notices the warning and has time to take the safe route both times.*

### Pacing a level

- **W8 · Fast, with no waiting.** Fast movement, instant respawn, short screens you can skip, joke pauses of about one second. Make the level harder rather than the player slower.<br>*Test: Skip the opening, miss the first jump and try again. The player is back in motion as soon as the brief reaction ends.*

- **W9 · The cause of a mistake is readable.** Let a player see the turn, weight or surface that made a move difficult. Give them a nearby way to try again.<br>*Test: After a miss, ask what happened and watch the next attempt. The player changes an action that can actually affect the result.*

- **W10 · The first ten minutes.** Every moment of the first run has a clear next step. Find the places where a new player stands still, and fix those first.<br>*Test: Watch a new player for ten minutes without giving directions. At each pause they can point to the next job and set off on their own.*

- **W11 · A fast path and a curious path.** They differ. Secrets hide off the fast path.<br>*Test: Run straight to the finish, then take a side path. The detour reveals a secret hidden from the fast route and rejoins the level.*

- **W12 · Work comes in waves.** 5 to 7 loose things at once, piling up.<br>*Test: Leave the first wave untouched until the next arrives. Five to seven pieces arrive together and the second wave builds a visible pile on the first.*

- **W13 · Rules you can twist.** Weather, night, a new danger, one team rule per session. The same place plays a new way.<br>*Test: Play the same route twice with one change in the weather. A shortcut that worked on the first run gives the crew a reason to take a different path.*

- **W14 · Speedrun in every level.** A timer, a personal best, hard medal times, a button to restart at once, and a result card worth a screenshot. In co-op it counts as team time.<br>*Test: Finish together and restart from the result card. Both players see the same team time and medal, and the best time survives a slower run.*

### Physics objects

- **W15 · A full room of loose things.** 20 or more loose things and 10 figures that can fall over, in every work room.<br>*Test: Take a loaded cart through the room. Useful shortcuts stay open and loose props visibly respond to the route the player takes.*

- **W16 · More physics.** Seesaws, rope bridges, loose crates, swinging sacks.<br>*Test: Roll a crate onto one end of a seesaw and step off. The loaded end sinks and the far end lifts before the board settles.*

- **W17 · Bodies and things share one world.** Slack bodies and loose things collide with each other, so a suitcase can knock a person over. A thrown or hit part knocks down a worker it meets for 3 seconds after the throw.<br>*Test: Watch a suitcase tumble off a moving cart. If a worker trips over it in the first three seconds, the worker goes limp and the case bounces away.*

- **W18 · The shop is the most dressed place.** Around the place you buy: a hut with a funny sign, bunting, props that say who runs it, and a shopkeeper with a pose. Where you work stays clear.<br>*Test: a still of the shop tells a story without a word.*

- **W25 · One value moves everything.** A water level, a tilt, the time of day. Everything loose follows at once.<br>*Test: Raise the water while two crates and a boat sit at different depths. Each lifts as the water reaches it and settles as the water drains.*

- **W19 · A big lever.** A lever that empties everything, easy to pull by mistake.<br>*Test: Rush to the controls beside a full line. The big lever is within easy reach and one pull empties every full section in view.*

- **W20 · At least two things that go wrong by themselves.** Every level has at least two hazards that go off when someone is sloppy.<br>*Test: one clip per hazard.*

- **W21 · Collision everywhere.** Nothing can be walked through.<br>*Test: a bot runs into every big thing and fails if it ends up inside it or under the floor.*

### Destruction and change

- **W22 · Damage is a hole you see.** Not a meter. A cut in a tree that grows. A hole that burns. Bricks that are missing.<br>*Test: Stop halfway through knocking down a wall and hide the progress display. A player can point to the opening and the bricks still blocking the way.*

- **W23 · Marks stay.** Cracks, marks and debris stay where they fell.<br>*Test: Leave a cracked board beside a pile of rubble, finish another job and come back. The crack and the fallen pieces are still where you left them.*

- **W24 · Growth you can see.** The same camera spot before and after. What you produce lies in a pile you watch grow. The rival or the goal stays on the horizon.<br>*Test: Bring a returning player back through the entrance. They can point to a change they made and say what they can now do there.*

- **W26 · Wide enough for two.** Every door, stair, ramp, jetty and walkway fits two players side by side with room to spare. Steps are even, and there is nothing on the edges to snag on. In co-op a narrow path is a queue, and a queue is not fun.<br>*Test: a walk bench sends two players through every door and up every stair side by side; nobody stops or gets stuck. A still of each stair shows even steps.*

- **W27 · A hidden danger keeps pointing at itself.** When the source of danger goes behind a wall, under the ground or off screen, keep a sound and a mark that say where it is until it has passed. Remove the mark when the danger is cancelled.<br>*Test: Trigger the danger with its source out of sight. A player can point to where it comes from before it lands and sees the mark disappear once it is gone.*

- **W28 · The way on stands apart from a side path.** Make the exit you must take look different from an optional branch. Put a landmark where it can be seen from more than one side, so a player coming back from a detour knows where they are.<br>*Test: Send a newcomer down a side path, then ask them to return to the main route without help. Repeat from the opposite direction. Note where they hesitate.*

## Story, humour and tone
_Part 16_

### The shape of the story

- **SY1 · A situation, not a plot.** Four lines are the whole story: who we are, why we have this job, who gives it to us, what we dream of. Everything else comes from play.<br>*Test: the four lines fit on one hand.*

- **SY2 · It starts at a time and a place.** One exact moment sets the mood: a day, an hour, what is wrong. The player is in it at once.<br>*Test: a new player says where and when they are within ten seconds.*

- **SY3 · One voice gives the jobs.** A boss or client you hear but hardly see: a phone, a radio, a note. Dry, one line per job, said while you move.<br>*Test: no line is longer than one breath.*

- **SY4 · Clients are people.** Two or three who come back, each with one trait: picky, cheap, in a hurry. They judge the work in their own way and react to the mess.<br>*Test: players call a client by name after one evening.*

- **SY5 · Three acts, tied to the build.** First forty minutes: learn the job, see the dream.<br>Forty to ninety: the world opens, a rival or something odd shows up, the dream looks far away.<br>Ninety and on: machines take over the work, the secret opens, the build is finished.<br>*Test: three stills of the build, one per act.*

- **SY6 · A question in the first five minutes.** Something you see and cannot reach or explain. The answer comes late.<br>*Test: a new player asks about it in the first session.*

- **SY7 · Each job is a small story.** Arrive and see the whole job. Something goes wrong in the middle. Get out, get paid.<br>*Test: every level has a named middle.*

- **SY8 · The place remembers.** What happened here before shows in the world: what the last crew left, what is patched, what is locked.<br>*Test: a player guesses the history without reading.*

- **SY9 · Small, human stakes.** A lawn, a wedding, a rent, a boss. Never the fate of the world, unless that is the joke.<br>*Test: Stop just before the deadline and ask what a missed delivery would mean. The player can name the person waiting and what goes wrong for them.*

- **SY10 · The ending is played.** The crew uses the big build themselves. It can go wrong in a funny way, and that is an ending too.<br>*Test: two different endings recorded from play.*

- **SY11 · After the ending the game goes on.** The world stays open, with a new place, a new rule or a second question.<br>*Test: something to do the day after the ending.*

- **SY12 · The players write the real story.** Design for moments people retell. The end card names them.<br>*Test: a player tells a friend what happened, in one sentence, the next day.*

- **SY13 · Lore is found, never told.** One line on a thing you collect. Nobody has to read it.<br>*Test: Finish once without stopping to read, then inspect a keepsake on the second run. Its single line explains a detail you passed earlier.*

- **SY14 · A thirty-second opening.** The first time a save starts, a short film sets up the situation. At most five shots and thirty seconds, in the game's own world with its own figures. One short, dry line under each shot, and at least one shot with no words at all. "Hold Space to skip" shows from the first frame. The last shot is the figure doing the game's verb on the spot where play begins, and then the player is in. It never plays again for that save.<br>*Test: time it; under 30 seconds and five shots or fewer, skip works from the first frame, and the first frame of play is the place the last shot showed.*

- **SY15 · The cover asks, the ending answers.** The thing the cover picture hints at (the shape in the ice, what lies under the sand) is shown for real at the end, as a big moment in the world that the crew watches and can walk up to. An ending that is only a card is too little (PL11 comes after it).<br>*Test: the cover beside a still of the ending; the same thing is in both, and in the ending it stands in the world at full size.*

### Story without cutscenes

- **ST1 · Give control back cleanly.** Let the player skip an introduction or replay a clue. Preserve a clear way to pause and resume.<br>*Test: Skip at the first and last possible moment. Move, look and pause immediately. No held input, forced turn or lost hint carries over.*

- **ST2 · Big moments happen while you play.** A big find is shown in the world: sound, particles, a voice or a figure calling out, or the one goal line.<br>*Test: Make the big find while a friend is carrying something nearby. They can turn towards the discovery and keep moving with their load.*

- **ST3 · Story is said while you move.** If there is story, someone says it while you move freely.<br>*Test: Run ahead, turn back and use a tool while a character speaks. The line finishes while the player still controls the view and the tool.*

- **ST4 · The premise is the joke.** The crew are the last people anyone should hire for the job.<br>*Test: Show the crew starting their first job with the dialogue muted. A new viewer can say what they were hired to do and why hiring them was funny.*

- **ST5 · The laughs come from physics.** Everything is physics, and a mistake grows. A small slip turns a simple job into a bigger problem. That is the engine for laughs, not written jokes.<br>*Test: Let a loaded cart roll away during a simple delivery. Its first bump sets off a second mishap that the player can still interrupt.*

### Humour

- **ST6 · Humour surprises.** It comes when you don't expect it, not all the time. Calm moments make jokes land. Better few jokes that hit than many that become wallpaper.<br>Each game picks its own dose. A party game gets more. A beautiful, curious game gets rare, dry jokes.<br>*Test: every joke gets a laugh or a clip when played, and two jokes never come right after each other.*

- **ST7 · Break something calm.** A joke is best when it breaks something calm or beautiful. Place it rarely, in unexpected spots, with timing.<br>*Test: Watch the whole quiet stretch before and after the gag. The interruption happens once and the scene returns to its old rhythm.*

- **ST8 · A joke that returns.** In a comedy, let an early action set up a running joke. Change its meaning when it comes back at the end.<br>*Test: Put the opening and closing gags beside two appearances of the running joke. A viewer recognises what came back and how the ending pays it off.*

- **ST9 · Absurd and fast.** Meme-fast nonsense that turns into a clip: loud sound gags and silly escalation.<br>*Test: Play a few seconds of the mishap from the first sound. The next thing goes wrong before the first object has settled and the whole joke fits in the clip.*

- **ST10 · The game says who.** When something goes wrong or right because of one player, the game says who, dry and short: "p2. again." That is what friends argue about and replay for.<br>*Test: Have two friends take turns causing the same mishap. The short line names the right player each time, even when the other stands closer.*

- **ST11 · Jokes live in the world.** On signs and vehicles, never in menus. At most one joke sign per room.<br>*Test: Follow the route through every room and open the pause menu. Each room has at most one joke sign and the menu labels describe what the buttons do.*

- **ST12 · Our own jokes.** Own jokes and characters. Never copyrighted memes or sounds.<br>*Test: Choose the funniest clip and track the character, punchline and sound back to the team's original work. Each has a source the team can show.*

### Dark humour

- **ST13 · Dry satire, no gore.** No blood and no gore, so the age rating stays broad. Example: chickens are fed, and then the belt takes them to slaughter.<br>*Test: Watch the darkest joke once from the normal playing distance. A viewer can explain the absurd outcome and the scene stays free of blood or injury detail.*

- **ST14 · Understood in one second.** Put it on the player's path, in view, where the player slows down: a gate, a lift, a failure.<br>Show the build-up and the payoff as the player watches.<br>Use sound, timing and at most one sign with one dry word. Never explain the joke in text.<br>*Test: Play the second around the payoff from the normal approach to the gate. A first-time viewer can say what happened without a replay.*

- **ST15 · What if the player falls in there?.** Ask it for every machine, belt, chute and hazard. Build a dark payoff for the answer.<br>*Test: Follow an empty box through each machine, then let the character follow it. The outcome fits that machine and leaves the player able to continue.*

### Tone

- **ST16 · Dry and underplayed.** Dry gen z humour, never explained. No slogans. No gen z slang.<br>*Test: Play the mishap with its reaction line, then mute the line. The joke still lands and the spoken version adds only a dry observation.*

### Secrets and mystery

- **ST17 · Always one to three open questions.** A locked door, a mystery, something you see but can't reach yet. Answers come slowly, the biggest one late.<br>*Test: Return after the first discovery. The player can name one clue they followed and one remaining question without reading a task list.*

- **ST18 · A secret in the last third.** Something you can see but not reach yet.<br>*Test: Spot the hidden place early and try to reach it. A route opens in the final third and leads to the very thing you saw.*

- **ST19 · Expecting beats getting.** Surprise rewards on top of progress you can see.<br>*Test: Pause one step before a visible reward and ask what comes next. The player predicts the prize and gets a surprise alongside it.*

- **ST20 · A threat shows itself in three steps.** Glimpses, then a shape, then a whole face.<br>*Test: Freeze the first three sightings in order. The first shows a passing detail, the second gives away the outline and only the last reveals the face.*

- **ST21 · A scripted wait has a way out.** A scene that waits for a signal, a door or a late friend needs a plan for when the signal never comes, the player skips or someone arrives late. Nobody waits forever.<br>*Test: Skip the scene, block its signal and join late in co-op. Each time the game continues within a few seconds or offers a clear way on.*

## Systems depth
_Part 17_

Choose a test for the system’s job. A first version can be small enough to learn from in one session.

Choose systems to fit the game. S01 to S07 and S14 to S21 are examples for a physical co-op world with a lasting home. Leave a home, an economy or automation out of a game that does not need it.

For a game about a shared job, choose one useful action from S08 to S13. Give it a tool, a preview and a visible result. Add a second action only if it changes what someone decides or what their friend can do.

### The base pack

- **S01 · Hands.** Hands show in every state: empty, holding, carrying, using, running. No action happens without a hand moving.<br>*Test: five stills, one per state.*

- **S02 · Aim and mark.** Show one word and one key by the object for the first few tries. Then the outline can stand on its own. A press takes the highlighted item while it is still free and within reach. If a friend gets there first, leave the next item alone.<br>*Test: Aim at ten objects. Sweep across two touching bags and press as the outline changes. Compare the last frame before the press with what lands in your hand. Repeat while a friend grabs the same bag.*

- **S03 · Take, carry, drop, throw.** Everything loose can be taken. What you carry shows in your hands and bumps into the world.<br>*Test: 20 different things in one level carried and thrown.*

- **S04 · Equip.** Tools are things in the world, never boxes in a menu. Changing tools means putting one down and picking up another.<br>*Test: a clip from wall to hand without a menu opening.*

- **S05 · Swing and hit.** A swing has a wind-up, an arc, a hit and a follow-through. A hit shows three ways: the thing moves, particles fly, a marker appears.<br>*Test: a slow-motion clip of one swing at a wall and one at a friend.*

- **S06 · Damage and ragdoll.** Every way to get hurt has its own funny result that shows on the body. Up again within 5 seconds.<br>*Test: three kinds of damage, three results, and the time until playing again.*

- **S07 · A face that reacts.** At least four faces, changing on a hit, a fall, a job done and while waiting.<br>*Test: Finish a task, stumble, recover and wait beside another player. Their partner can recognise the changed expression without relying on a status icon.*

### Examples for a shared job

- **S08 · Tear down.** At least two layers per wall. No wall vanishes as one whole slab. The pile stays until the job ends.<br>*Test: the same wall after 1, 5 and 20 hits.*

- **S09 · Build.** Building happens with your hands in the world: carry it there, fit it against a shadow, fasten it with a tool. It can be done crooked.<br>*Test: a clip of one part from the ground to fastened.*

- **S10 · Paint.** The paint follows the hand, not a box that fills up. You can paint the wrong way and the wrong thing, your friend included.<br>*Test: a name written on a wall with the roller.*

- **S11 · Clean.** The mess you made is part of the job. Cleaning is as physical as tearing down.<br>*Test: before and after pictures of the same lot.*

- **S12 · Big machines.** At least one machine too strong for the job, that a clumsy player can wreck everything with.<br>*Test: one clip where the machine does the job right, and one where it wrecks it.*

- **S13 · Hazards on site.** Every level has at least two things that can go wrong by themselves when someone is sloppy.<br>*Test: Trigger two site hazards together. The player can identify each warning and reach a safe place without leaving the level.*

### Around the job

- **S14 · The room.** At least five things to play with, and each one answers physically.<br>*Test: one round of the room where all five are used.*

- **S15 · The computer.** Whatever has to be a menu lives on a thing in the room. The world keeps going while you use it, and your friends can hit you while you click.<br>*Test: a clip from the floor to a chosen job and back.*

- **S16 · The shop wall.** Wares show at real size, the price sits on them, and you buy with your hands.<br>*Test: a purchase without a menu.*

- **S17 · The trip.** The way to the job is a short moment where the crew sees each other and can mess around. Not a loading screen.<br>*Test: a clip from the room to the first hit.*

- **S18 · The tablet on the job.** The goals live on a thing you hold. The screen is clean when it is down.<br>*Test: one picture with the tablet up and one without.*

- **S19 · The end of the job.** The players end the job with an action of their own. The pay counts up slowly enough to feel it.<br>*Test: a clip from the last action to the pay.*

- **S20 · The home yard.** The big build and the next purchase can be seen from the room every time you come home.<br>*Test: the same view on three different visits.*

- **S21 · Protect the space around the action.** Place labels where they belong. Prioritise an immediate warning over an optional purchase and give every seat its own signal.<br>*Test: Combine a reward, a second player and an urgent warning. The warning arrives in time and neither the friend nor the result is hidden.*

### One flight with a crew

Take the part that matches your game. In a rescue boat the mechanic can still hide a fault. On a train two players can still reach for the last drink. Use CO22 for the report and CO23 for the loudspeaker. Record the result only after you play it.

- **S22 · A quiet start with work in reach.** Give the crew a moment to learn the plane. One friend loads cases, one runs the pump, one inspects and one gets the cockpit ready. Show which task still keeps them here.<br>*Test: Watch a first departure solo and with a full crew. Count idle time and interruptions before takeoff. Leave a bag off and a friend outside. Can they find both and get going without a restart?*

- **S23 · Let each switch answer.** Power lights the instruments. An engine winds up before it takes the load. A lever stays where you left it. Match the hand, sound and gauge to what the machine actually did.<br>*Test: Try the wrong order, hold one press through a change and interrupt the start. A second player can tell which step stuck with the sound off. A fresh press gets them moving.*

- **S24 · Use what went into the tank.** Keep one fuel balance from pump to landing. Show units, the minimum and what a short fill risks. A leak, a climb and a refill change what the crew can afford to do.<br>*Test: Stop filling halfway. Save and return. Fly the same leg with a full tank and a short fill. Compare the litres used, the warning and the cost of any rescue.*

- **S25 · Make time away from the wheel a choice.** Show what the autopilot holds and how to take over. Give the pilot time to reach another job and a warning they can hear there. Weather still passes the windows in either mode.<br>*Test: Cross the same cloud by hand and on autopilot. Time the walk back from the galley after drift begins. Recover with the wheel, then ignore the warning and compare the paths.*

- **S26 · Let a moving hazard miss.** Give a flock a path through the world. Check what each bird crosses between frames. Its speed and point of contact decide whether it glances off, hits glass or reaches an engine.<br>*Test: Replay the crossing at two frame rates. Steer clear, clip a wing and hit each intake separately. Check the mark, sound and failed side on the second player’s screen.*

- **S27 · Open either door under load.** A latch changes the space, sound and forces immediately. Air catches a paper cup more easily than a packed case. Straps, brakes and a handhold give the crew choices.<br>*Test: Open each side while parked and at speed. Watch a secured bag, loose cup, trolley and crew member. Close the door and check the draft stops. Rescue a friend from each wing. Follow the rope back through the matching door. Let go inside and check the rescuer has time to close it. Walk beneath the wing and along its top.*

- **S28 · Take the last can.** Stock a cart with distinct items a player can point to. Show which one will leave, how many remain and whether the brake is on. A loose item can fall off, roll away and be picked up again.<br>*Test: Have two players reach for the last soda together. Join late and compare hands, shelf and count. Turn hard with the cart free and again with it parked. Account for every can.*

- **S29 · Follow one order through the kitchen.** Open the fridge, put a burger in the oven and start it. Place an empty cup under water or coffee. A stream should land inside the cup. Let a friend finish the order.<br>*Test: Aim at the oven beside the extinguisher from both ends of the aisle. Press the displayed key. Try serving a cold burger, an empty cup and the wrong drink. Run out of ready drinks and make one with a fresh cup. Interrupt a pour. Check a hot meal and a full cup against the tray, tip and stock.*

- **S30 · Show where the tool goes back.** Give the tool a home, a point of contact and a visible effect. A plunger moves against a blocked toilet as the water falls. Mark the empty holder when the job is done.<br>*Test: Stop pumping halfway. Let a friend finish, flush and return the tool. Compare the strokes, progress and bowl. A second press at the holder must find exactly one plunger.*

- **S31 · Separate putting out a fire from fixing the damage.** Trace the foam from the nozzle. As smoke clears, leave a scorched module and a dead indicator. Let the crew remove the bad part, fit a spare and test the circuit.<br>*Test: Spray beside the cabinet, then into it. Swap players after the flames die. Try a wrong part and a good one. Power returns only after the right repair. Check the original part is accounted for.*

- **S32 · Buy the spare you can use.** Let a player on the ramp see a lit entrance, a staffed counter and stocked shelves. Leave room for friends to pass. Show the part, the fault it fixes and who pays. Use one price for the shelf, prompt and purchase. Show where unused stock goes.<br>*Test: Approach at eye level in rain and daylight. Aim at a battery, an oil can and their price tags from both sides. Keep the selected part visible. Try with too little cash, then spend the last shared coins on one engine kit from two clients at once. Carry it aboard, hand it over and repair the fault. Rejoin and compare cash and stock.*

- **S33 · Keep the approach in view.** Put the runway and approach markers where the pilot is looking. Keep speed, height, climb rate, fuel, distance and arrival time legible. Show the next urgent action ahead of routine faults.<br>*Test: Approach through haze with several faults. Cut power, interrupt a held restart and try again. Reduce excess speed, set flaps and lower the gear. Can the pilot still see the ground and tell what changed?*

- **S34 · Finish the job at the stand.** Let the pilot taxi to a marked stop while a friend gets the stairs. Keep both hands on the handles and the wheels on the ground. Show when the stairs fit and when a player can let go.<br>*Test: Try an angled approach in rain at night. Stop short and use the displayed release key. Have a friend take the handles, line up and let go. Walk through the door from both sides. Repeat solo and check the crew gets paid once.*

- **S35 · Give the next trip a different decision.** Vary the route, terrain, weather, faults and available repairs. Give a later crew a reason to pack a different spare or choose a different upgrade. A crash should explain what went wrong and offer a quick retry.<br>*Test: Compare an early, middle and final run. Name the new decision at each destination. Save a rough approach once, crash once and retry. Check crew, cash, gear and route before taking off again.*

Not yet set: start menu and settings, dressing the character and furnishing, mini games in use, driving, death and return, how hard it gets, how long a job takes. Until they are, they follow the rest of this recipe and the habits of the genre.

## Tech building blocks
_Part 18_

The kit is how the feel gets built: measurements, colours and counts. Each block is built once, with its own tuning numbers, and moved from game to game.

New findings are written in with their source. A number without a source is marked "assumed".

### The ten laws

- **L1 · Keep the view clear during work.** Put durable information in the world where it can be read. Leave captions, warnings, remapped inputs and requested assistance available.<br>*Test: Turn on the largest text, trigger a warning and complete a job. The player can read the warning and see the thing they need to use.*

- **L2 · The hand and the tool are the character.** A thick glove low on the right, 10 to 25 % of the picture's width, in a colour nothing else in the world has. Two hands only for heavy things and big rewards.<br>*Test: Measure the glove while holding a light tool. It sits low on the right, fills 10 to 25 percent of the width and gains a second hand for a heavy load.*

- **L3 · A white edge on exactly what the next press takes.** 2 px. A board, a cluster of bricks, a tool, a friend. One word and one key next to the thing, in the middle of the picture.<br>*Test: Aim along a row of touching parts and use the key shown. Each press takes exactly the part outlined at that moment.*

- **L4 · Every hit shows three ways.** The thing moves, particles fly, something stays on the ground.<br>*Test: Step through a hit frame by frame. The object moves on contact, chips fly and a piece remains where it lands.*

- **L5 · Damage is a hole you see, not a meter.** A cut in a tree that grows. A hole that burns. Bricks that are gone.<br>*Test: Stop halfway through breaking something and back away. Another player can point to the damaged spot and see the cut deepen on the next hit.*

- **L6 · Buying and selling happen in the world.** The ware lies on the counter at real size. Payment is a shower of coins, a drone, a truck. No menu.<br>*Test: Follow a sale through to the next purchase. You can see the goods change hands and take the new tool straight from the counter without opening a menu.*

- **L7 · One value changes the whole world.** The water level, the tilt of a plane, the time of day. Everything loose follows.<br>*Test: Leave loose objects at opposite ends of the level and change the tide or tilt. Both ends respond to the same change, even when one is out of view.*

- **L8 · The world teaches the rules.** Floor lines, colour-coded boards, striped warning tape on everything that can break. No signs that explain.<br>*Test: Watch a new player carry something fragile. They follow the markings to the right place and can point out what might break before touching it.*

- **L9 · One colour per place.** A grey-blue cabin, a red cargo hatch, a purple night, a green forest.<br>*Test: Shuffle unlabelled pictures of the places a player has visited. They can sort the pictures by place using the colours alone.*

- **L10 · Your friend is in the picture from the first second.** Name over the head, a speaker icon while talking, a hat for identity.<br>*Test: Join a friend and look at the first frame you can play. Their hat and name are visible, and the speaker icon follows their voice where voice chat is on.*

### Hands in first person

- **FP1 · Empty hands.** Nothing in the picture. Only the aim dot in the middle.<br>*Test: Put the last item down and stand still with empty hands. Only the aim dot remains over the scene.*

- **FP2 · Holding.** The thing shows low on the right, with a little hand and forearm. It bobs with your steps, trails behind when you turn, and has weight.<br>*Test: Walk with an item, turn sharply and stop. The hand follows the turn with a little weight and settles low on the right without blocking the target.*

- **FP3 · Pressing or using.** A short move where the hand reaches toward what you aim at and pulls back, about 0.25 seconds.<br>*Test: Film a press from the side of a switch. The hand reaches the switch you aimed at and pulls back in about a quarter of a second.*

- **FP4 · Running.** The hands show low at the edge of the picture in step with your feet, never in the middle.<br>*Test: Run towards a small target at both ends of the field of view slider. The hands keep time with the steps and leave the target clear.*

- **FP5 · Never two stiff hands.** Never two stiff hands that are always out.<br>*Test: four stills per game: empty, holding, pressing, running.*

- **FP6 · You are the character.** With a tool in hand, the hand, arm and sleeve are clearly in view, about a fifth of the picture, in the character's own colours. They are never still: a slow idle sway and breath, a bob with steps, a full use move for every action (swing, pull, pour) and a small kick back when the tool hits something.<br>*Test: a 10-second clip of standing still, walking and using the tool; the arm moves all the time, every use has its own move, and a viewer says whose arm it is.*

### Impact and feel

- **FX1 · Make contact obvious.** Choose the smallest combination of pose, sound, movement and material change that makes contact readable. Offer reduced camera motion.<br>*Test: With shake off, tell a clean contact from a miss at full speed. Repeat with sound off and verify the same target changes.*

- **FX2 · Warning.** Something shows before a danger hits.<br>*Test: Approach each danger with sound muted. A player who sees the warning can still get clear before it hits.*

- **FX3 · Motion.** Dust, speed lines, trails.<br>*Test: Start, turn and stop on a dusty stretch. The trail follows the path you took and clears once you stop.*

- **FX4 · Reward.** Coins flying to the counter, confetti, a number that rolls up.<br>*Test: Collect a reward while the counter is changing from the previous one. Both arrivals are visible and the final total includes each reward once.*

- **FX5 · Marks that stay.** Cracks, marks, debris.<br>*Test: Mark a wall, walk out of sight and return during the same job. The crack and fallen pieces still line up with the impact.*

- **FX6 · Clip moments.** A short slow motion, or a freeze and zoom, at a big failure.<br>*Test: Trigger a big failure while turning. The brief effect shows what went wrong, then the view follows your turn without a jump.*

- **FX7 · Life in the world.** Wind, dust in the light, birds, steam, grass.<br>*Test: Stand still in a quiet spot and watch the background. You can see what the wind or a running machine moves even when nobody touches it.*

- **FX8 · The goal stays clearest.** With all of the above, the goal is still the clearest thing in the picture.<br>*Test: Pause at the busiest instant of a collapse. A player seeing the scene for the first time can point to the next target through the effects.*

- **FX9 · Particles.** Four bursts: sparks, puff, splash, glass.<br>Sparks glow: 4.5 cm, live 0.55 seconds, speed 4.5.<br>Puff is soft grey-blue. Splash goes wherever anything meets wet ground.<br>The number of particles grows with the speed of the hit. A hit shakes the camera by its distance.<br>*Test: Compare light and hard impacts on each surface, then move the camera farther away. Each burst fits the material, harder hits throw more pieces and distant hits shake the view less.*

- **FX10 · What you earn flies to where it is counted.** A coin, a fish or a part you pick up flies from the world into its counter in the HUD, along a curve, with a rising sound, and the counter bumps and ticks up as it lands. A thing that collects on its own, like a piggy bank or a magnet, pulls the coins in visibly and sends them on to the HUD the same way.<br>*Test: a clip of ten pickups with the HUD in view; every one travels to the counter, and the number changes only as it lands.*

- **FX11 · You see the others' good moments too.** Another player's pickup, hit, catch or purchase has the same burst, motion and sound as your own, smaller with distance, and their tool and load show what they are doing.<br>*Test: watch a friend work from 20 m; you can say what they just got without asking.*

- **FX12 · Hits burst in the material.** Every hit throws chunks, dust or sparks made of what was hit, ice as ice and wood as wood, sized by the force, with a sound to match.<br>*Test: hit five materials; a still of each hit tells what was hit without the object in view.*

- **FX13 · An alarm that does not chatter.** A warning for low health, fuel or air turns on at one level and turns off only at a higher one. Between the two it keeps its state. It sounds once when it starts. Small heals never restart it.<br>*Test: Drop below the warning level, heal a little, take a small hit and heal again. The alarm sounds once and switches off only after a real recovery.*

- **FX14 · Many hits at once show one total.** When several hits land together, the player sees and hears the whole cost, not just the last hit. Each hit is shown once, even after a resync.<br>*Test: Take three hits in the same moment. The player can say how much was lost in total, and no hit plays twice after a reconnect.*

- **FX15 · When marks pile up, one leads.** A warning, a reward and a friend's call can all appear at once. Decide which one matters most, keep the rest smaller and calmer, and limit how much of the screen they cover together. With reduced motion, each mark still has a steady version that says the same thing.<br>*Test: Trigger three marks together, then repeat with reduced motion on. A player names the most urgent one first in both runs.*

### The kit

- **KIT1 · Hands.** The right glove sits low on the right: 10 % of the width when empty, 15 to 25 % with a tool, cut off by the picture's edge.<br>A colour nothing else has: yellow-orange or bright blue. Only a glove, no arm, when the scene is dark.<br>Five states: empty, holding, carrying, using, running. Every action starts with the hand moving there.<br>Long reach: the arm reaches up to 40 % of the width, to touch levers and friends.<br>The left hand may hold its own thing, like a torch, low on the left.<br>Both arms go up only for a big reward.<br>The tool head ends just right of the middle, below the horizon. A sleeve in the vest colour runs off the bottom.<br>Hands hide when riding, lying flat, or in an outside camera.<br>*Test: Film the move from empty hands to carrying, using a tool and running. The glove reaches what you use, the tool clears the aim point and the hands disappear in an outside view.*

- **KIT2 · Aim dot and edge.** A dot in the middle, about 1 % of the screen height. Leave room for captions, warnings and the assistance a player chooses (L1).<br>A 2 px white edge along the aimed thing's own silhouette. Never a box, frame or rectangle around it.<br>On a built thing, it sits on the exact part the next press takes: one bolt, one clamp, the lever. On a friend, the whole body, hat included.<br>A thing without its own shape gets the edge on its nearest visible part, never on a box around it.<br>A dark hairline outside the white makes it read against bright bulbs and paint. By day it matters even more.<br>The line is the same width at any distance and grows with screen size. Things in front still hide it.<br>Next to the thing: a cream rounded chip with a dark key and one word, about 70 px below the aim point at 1080 lines, never more than 130 px from the dot.<br>Refused: no edge, only the name, dimmed.<br>Big targets: a dashed ring wrapped round the target at hit height.<br>Small things: if the thin aim line misses, a 16 cm thick one picks the target nearest the middle.<br>The edge and the hit use the same shape, so the edge never lies.<br>*Test: the edge shows against every background, and never on anything else.*

- **KIT3 · A tool has a clear contact point.** A short preparation, a definite contact and a readable follow-through let you see where the work happens. Let the player keep the target in view.<br>*Test: Use a shovel near two adjacent patches with camera motion off. The marked patch changes on contact and the sound comes from the same place.*

- **KIT4 · Breaks in layers.** Three layers: boards with stepped ends, bricks in clusters of 4 to 6, and studs that never break.<br>Plaster: the first hit draws cracks over 15 to 20 cells, the next hit knocks the cells loose.<br>A big machine breaks bigger: pieces 5 to 10 times larger, plus fire and black smoke.<br>The pile stays: about 20 board pieces and 40 bricks per wall section. A cap on the count; the rest go to sleep.<br>Under 300 live physics bodies per place, so four players keep the frame rate.<br>*Test: Open a route through two successive layers. Compare the visible hole with the collision boundary and pass through from both sides.*

- **KIT5 · Loose world.** Fill the work room with 20 or more loose things and 10 figures that can fall over.<br>Slack bodies and loose things live in the same physics, so a suitcase can knock a person down.<br>Everything loose gets the edge and can be taken, carried and thrown. What you carry shows in your hands and bumps into things.<br>One global value, like a tilt or a level, moves everything loose at once.<br>A big lever that empties everything, easy to pull by mistake.<br>*Test: Drop a full basket beside loose tools and follow one bouncing object. It settles in reach and the crew can still use the doorway.*

- **KIT5b · Hold to throw far.** For everything you can throw: things, tools and friends. Same button and same feel in every game.<br>A tap: a small toss, or a drop at your feet. Hold: the power charges, full after about one second. Let go: the throw goes where you aim.<br>Distance follows the charge evenly, from about 2 m to the game's longest throw. Heavy things go shorter and charge slower.<br>The charge shows in the world, not in a HUD meter: the hand pulls back, the thing shakes more and more, and its edge turns toward a warm colour. At full power: a small sound and a short flash.<br>Another button cancels the charge without a throw.<br>You can move and look freely while charging. The camera is never taken.<br>A thrown friend is a real ragdoll and flies as far as the charge says.<br>Online, both players see the charge on the thrower, and the same path and landing.<br>On a controller, the same thing on the trigger.<br>*Test: a clip of three throws of the same thing (tap, half, full) landing clearly at different distances, and a bot that measures distance growing with the charge.*

- **KIT6 · Slack body.** A hit, a throw or a fall makes the body slack at once. Up again within 5 seconds.<br>A real ragdoll, never a stiff figure that spins. The body has joints: head, torso, two arms, two legs, each its own physics part with joint limits. Arms and legs flail, the head lags behind.<br>The body hits the world and other bodies, bounces, slides and ends up lying in a heap. It never passes through walls or floors.<br>Its speed comes from the throw or the blow, in direction and force. Not from a played animation or a made-up spin.<br>Getting up is soft: the body blends back to standing, it does not jump.<br>Online, both players see the same flight and the same landing spot.<br>Every kind of damage leaves its own mark on the body: paint, soot, splashes, glowing skin.<br>Death is a joke: a see-through copy rises 3 to 4 m in one second.<br>Customers and patients are slack bodies too, and can be dragged and thrown. The wrong solution should work.<br>*Test: a clip in motion per game where a figure is thrown, hits something and lands. A still does not count.*

- **KIT7 · The figure.** A capsule or bean in one colour, three heads tall. Eyes at 75 % of the height, each 20 % of the head's width.<br>Heavy lids carry the mood. Two big eyes are enough for a reaction.<br>The hat is wider than the body and says who you are. Hair is one chunky lump in a strong colour.<br>A big backpack, as wide as the body, when seen from behind.<br>Name tag: a thin white frame, see-through, a speaker icon while talking. Each player may get their own font.<br>*Test: Watch a friend approach, react and turn away. You can read the reaction in the eyes and recognise the same friend by the hat and backpack from behind.*

- **KIT8 · Example palette for a bright workshop.** Try a warm work light, a cooler sky and a floor darker than the things players pick up. Group distant trees into a few large silhouettes. A little mist can separate the hills. Keep the path clear.<br>At night, let a lit doorway stand out against the sky. Keep a repeated shape or stripe for parts that open so colour is only one clue.<br>*Test: Use the same entrance in daylight, at night and in greyscale. A player spots the door, the loose part and the opening mechanism from the normal camera.*

- **KIT9 · Water.** Three moods from one surface, blended by the current's speed: rapids (a net of white lines), river (turquoise with glitter), still (a dark mirror).<br>The colour follows the depth: clear with visible stones at ankle depth, full colour at one body length.<br>A foam edge where water meets stone, beach and hull.<br>The camera may go under the surface: blue-green fog, moving light on the bottom.<br>A wet band 20 % darker where the level has been.<br>A whirlpool: a flat disc lighter than the sea, 6 to 8 white spiral bands, a dark middle, 3 to 4 puffs of mist on the edge.<br>*Test: Move from a still pool into a fast stretch and dip below the surface. Ripples follow the current, the shallows show the bottom and the view clears as you surface.*

- **KIT10 · Boat and paddle.** Third-person camera 1.5 to 2 boat lengths behind, 30° down. The horizon never rolls with the boat.<br>One two-handed paddle per player, as long as the body, with a strong yellow blade.<br>The whole upper body leans 20 to 30° into the stroke. The blade shows under the water.<br>No automatic rhythm. Every player paddles on their own button.<br>Nobody is locked to a seat. You can stand and walk in the boat while it moves.<br>The waterline sits at half the tube's height. Water collects in the boat. A wave can push it right under; it floats back up within a second.<br>What we add: falling off, swimming that is fun, climbing back in, messing with friends, choosing a route.<br>*Test: Paddle out of step with a friend, then stand up and walk as the boat rolls. Each stroke follows its own button and the horizon stays level.*

- **KIT11 · The loop in the world.** Shop wall: five plates, each ware at real size, the price in green numbers above. A ware you take falls as a loose thing.<br>The next upgrade lies out on the counter, where you see it every time you pass.<br>Selling: the goods lie where you worked, and the buyer gives a shower of 6 coins and 8 stars.<br>Delivery: a truck drops a crate that you break open with your tool.<br>The job ends by hand, like nailing up a sign. The pay rolls up like a counter for one second while the hand stays in view.<br>Upgrades pop into one fixed view of the room and one of the yard. The biggest comes last.<br>Tool levels differ in shape, not only colour: thickness 2 %, 5 %, 9 % of the width, one new part per level.<br>*Test: Finish a job by hand, collect the pay and buy the next tool. A viewer can follow the payment and pick out the new tool by its shape when you start work again.*

- **KIT12 · Growth you can see.** The same camera spot before and after.<br>A landmark far away at the start becomes a place you walk into later.<br>A wide picture where the player is 2 % of its height, to sell the scale.<br>Each zone has its own ground colour and its own things.<br>What you produce lies in a pile you watch grow.<br>The rival or the goal stays on the horizon.<br>*Test: Take the same wide shot before and after the job. The pile has grown and the landmark on the horizon matches the place you later walk into.*

- **KIT13 · Rules in the world.** Zones colour-coded, with lines on the floor that lead to the goals.<br>A shift timer is a wall clock with a coloured sector.<br>Jokes live on signs and vehicles, never in menus.<br>House rule R1 decides how much text is allowed: none that explains, and at most one joke sign per room.<br>*Test: Let a new player follow the floor markings during a timed job. They reach the right zone and can tell from the clock when the shift is nearly over.*

- **KIT14 · Example threat with one rule.** A creature freezes in the beam. Show a glimpse, then a shape, then a face. Give the crew a chance to test the rule from a safe doorway. Let the lamp point and the safe route stay legible with brighter assistance.<br>*Test: Try twice, once with the brighter view. A player can predict when the creature moves, hand the lamp to a friend and point out the way back.*

- **KIT15 · The clip.** The first frame shows the hand, the tool and the impossible goal.<br>The promise is one sentence of at most seven words. It goes in the caption of the post, never in the picture.<br>A bigger version of the same thing every three to four seconds.<br>Clips showing one thing that grows do better than clips showing many systems.<br>The last picture leaves a question: two eyes in a black hole.<br>Viewers always ask the same things: price, platform, can I play alone, can I play with friends.<br>*Test: Show the clip once without its caption. A viewer can name the job from the opening, describe what grew and say what they want to see next.*

### Performance

- **PF1 · Measure the busiest playable route.** Aim for at least 60 frames per second on the supported hardware at the recommended settings. Record delivered frames, render size and stalls in the actual player.<br>*Test: Repeat the same busy route with a partner. Include the first use of each effect, report the slowest frames and note the platform, tier and conditions behind the result.*

- **PF2 · Finish on the promised hardware.** Make a fresh start, run a busy scene, leave, resume and check a second session on every release target.<br>*Test: Record crashes, stalls and lost state in a thirty-minute run and a fresh launch. Record the build and machine alongside the result.*

- **PF3 · Four players, same speed.** Under 300 live physics bodies per place. Debris has a cap, and the rest goes to sleep.<br>*Test: Have four players fill a room with debris. The count stays below 300 active bodies as old pieces settle, and all four can keep moving at normal speed.*

- **PF4 · Cheap light and glow.** A real light only where it must light something. Glow comes from bright colour and bloom. The mirror on wet ground is drawn at half resolution.<br>*Test: Inspect a frame beside a wet road at night where reflections are used. The reflection is half resolution and each light you switch off removes visible light from a nearby surface.*

- **PF5 · Steady physics.** Physics runs 10 solver passes per step. A falling part keeps the speed it had.<br>*Test: Release a part from a moving object and inspect the physics recording. The part carries its speed into the fall and the solver runs ten passes per step.*

- **PF6 · Match the display responsibly.** Let input and simulation work at different display rates. Respect a chosen frame limit, battery settings and browser focus.<br>*Test: Compare movement and timing at 30, 60 and a higher supported refresh rate. Hide and restore the window. The game resumes without a burst of old input.*

- **PF7 · Measure the frame before you guess.** Time the costliest systems on the same route in the built game. Check the CPU, GPU and frames the player actually sees. If a cache keeps filling, measure its work and confirm that it finishes.<br>*Test: Name the device, resolution and chosen target. Record delivered frames, p95 time and the slowest systems before and after a change. Repeat on the same settings to check the gain.*

- **PF8 · Answers you can feel.** A key moves the view in the next frame. A turn of the wheel turns a boat or raft 63 % of the way in 0.25 seconds or less. A mouse move turns the view the same frame, with no smoothing. Write these as numbers in a movement test that runs on every build at 60 and 120 fps.<br>*Test: the movement test's report, passed at both rates.*

- **PF9 · Measure the pace that actually ran.** Use a repeatable input trace at several target rates and record actual intervals. Let the test report when a machine missed its requested pace.<br>*Test: Deliberately run a scene that misses its frame budget. The report marks the miss and separates it from the movement result.*

- **PF10 · Measure against the world's own motion.** Waves, a moving deck or a swinging rope move the player with no key pressed. A delay test compares the speed after the key with the speed just before it, never the position alone. Clear the test spot first: in Spear the raft from the row before sat on the spot and held the swimmer, which read as half a second of lag.<br>*Test: the delay at the surface and under water agree within one frame.*

- **PF11 · Snow Crew movement example.** One set of targets for a quick stop on snow is 0.10 s to walk speed and 0.08 s to rest. Compare with the longer stop in GP8a. Choose a curve for the surface and the job. Check the first motion, air control, repeated hops and a resting stick. Release held input when focus leaves.<br>*Test: Start from the same speed on the same surface at two supported frame rates. Measure time and distance to rest at a marked door. Try a keyboard and a stick, then check for drift after a focus change. Snow Crew can replay this with `-movetest -movefps 120` on a suitable display.*

- **PF12 · Three movement bugs every kit has.** (1) A jump hooked to an input callback in `OnEnable` misses every press when the action is set after `AddComponent`: read `WasPressedThisFrame()` each frame, before any early return. (2) Air steering that pulls the speed toward the stick's top speed eats the jump's push in a few frames: in the air, keep the speed above the top while the stick points on, and let only the ground brake. (3) A push added on top of the speed stacks at 120 fps, because the ground brakes only half of it in one frame: cap the speed at the top first, then add the push.<br>*Test: the push row and the ten-hop row of PF11, at 60 and at 120 fps.*

- **PF13 · Tune a stop against a real task.** Use the movement curve to set a target for each surface. Try a short stop on dry ground and a longer slide on ice. Check GP8a and GP8b alongside the numbers.<br>*Test: Enter a doorway at speed, stop at a mark and reverse. Repeat on the second surface and compare stopping distance with the visible boundary.*

- **PF14 · Match graphics to the device.** On first launch, recommend a graphics level the device can sustain (U63). Store a deliberate manual choice per device. If the measured rate stays low, offer a preview and a way back. Give an unsupported device a clear explanation and a suitable profile.<br>*Test: Compare the same busy route across levels. Log the active settings, actual pixels and frame times. Target at least 60 distinct frames per second on the minimum supported machine at its recommended level. Reopen and check the saved choice.*

- **PF15 · Ride what moves.** A body on a raft, a lift or a swinging deck is drawn from the same moment as the thing it stands on. A different display rate or physics step must not open a gap between them.<br>*Test: Stand on a moving platform at 60 and 144 Hz. Step through the frames. The feet stay in the same place on the deck and nothing shakes.*

- **PF16 · Solid where it looks solid.** Collision follows the art. An edge holds where the drawing ends. A slope you should slide down cannot be climbed by stepping up it.<br>*Test: Walk into a visible edge from both sides and note where support ends. Run up the steepest slope that should slide. The player slides.*

- **PF17 · Count stalls in a row, not the average.** A fine average can hide a stop. Record the longest run of missed frames and how often it happens, on the display the player uses, while the camera moves normally.<br>*Test: Turn the camera through the busiest route twice. Report the average, the slowest frame and the longest run of missed frames. The second turn shows no stall that the first did not.*

- **PF18 · Automatic quality settles.** If the game lowers quality under load, it raises it again after the hard spot and does not flip back and forth.<br>*Test: Walk into the heaviest area and back out. Log every quality change. It drops once, recovers once and stays.*

## Sound and music
_Part 19_

- **SN1 · Every action makes a sound.** Hit, jump, buy, deliver. The sound grows with the size of the action.<br>*Test: Listen to five frequent actions without looking at the screen. Match each one to its cause and verify that it begins on the visible event.*

- **SN2 · Make important sounds easy to hear.** Let the sound of repeated work vary gently. A celebration can dip the music. Keep warnings and voices intelligible at the chosen volume.<br>*Test: Play a warning during dialogue and a reward. A listener can name the danger and hear the spoken instruction at half master volume.*

- **SN3 · Landings by size.** A loose part rings when it lands. Its size sets how loud and how deep it sounds.<br>*Test: Let two pieces of the same material fall from the same height. A listener with eyes closed can identify the larger piece by its lower, louder landing.*

- **SN4 · Hear your friend.** What your friend does can be heard from far away.<br>*Test: Face away while a friend switches jobs across the room. A listener can say what the friend just did and point towards the sound.*

- **SN5 · A sound at full charge.** A held throw at full power gives a small sound and a short flash.<br>*Test: Hold a throw beyond full charge. The sound and flash happen together as it reaches full power and neither repeats while you wait.*

- **SN6 · Loud sound gags.** Absurd, fast, loud. Made to turn into a clip.<br>*Test: Play the loudest gag while a warning goes off. The joke lands on the right action, the recording stays clean and the player still hears the warning in time.*

- **SN7 · Our own sounds.** Never copyrighted memes or sounds. Never a real person's voice.<br>*Test: Trace each sound and voice in the build back to its source. The records show who made it and rule out borrowed meme clips or copies of real voices.*

- **SN8 · Sound faults get fixed with proof.** Worst first. Every fix gets a sound clip before and after.<br>*Test: Replay the worst reported sound fault from the same spot at the same volume. Keep both recordings so a listener can hear the fault disappear and the nearby cues stay clear.*

- **SN9 · Sound in clips only when checked.** Waveform and level checked, no clipping. Otherwise the clip is silent and marked "sound not checked".<br>*Test: Open the recording and inspect its waveform and peaks. If the sound clips or has yet to be checked, the review copy is silent and marked sound not checked.*

- **SN10 · The dark has its own sound.** A scary place gets low room tone and rare, odd sounds: a creak far off, something that breathes, a knock behind you. They rise with one danger value and never come on a timer the player can learn.<br>*Test: a clip from safe to danger; the room tone changes before anything is seen.*

- **SN11 · A guide voice, used lightly.** One character talks to you in short spoken lines: a greeting, the next job, a dry joke when you fail. The voice can be made with AI from a designed voice, never a copy of a real person's (SN7). Every line is one sentence, has a subtitle, comes from something that just happened, and never more than about one every 30 seconds. A setting turns it off.<br>*Test: one hour of play; every line is subtitled, no line repeats more than twice, there is never a talking streak, and the setting silences it.*

- **SN12 · Warnings you can count by ear.** Count the separate sounds a player hears, not only the events in code. One long warning and two short ones must sound different.<br>*Test: Play one long warning and two short ones with eyes closed. A listener tells them apart every time.*

- **SN13 · Rewards sound like a family.** All reward sounds share a character, and a better reward is clearly bigger in the same family. A player hears both that something dropped and how good it was.<br>*Test: Play three reward sounds in random order. A listener names which is the best without looking.*

### Music

- **MU1 · Music comes from a thing in the world.** A radio, a speaker, a jukebox. It can be turned off, carried, thrown and broken, and it sounds like where it is.<br>*Test: carry the radio into another room and hear it move.*

- **MU2 · Quiet most of the time.** The game sounds good with no music at all. Music is a spice.<br>*Test: turn the music off; nothing feels missing in the feel of the tools.*

- **MU3 · Three layers during a job.** Calm, busy, panic. Layers come in as the clock runs down or the mess grows, and drop away when it calms. The layers are stems in one key that play in sync, so a crossfade never jumps; one danger value sets the mix.<br>*Test: a job recorded from start to end; you hear all three.*

- **MU4 · Silence before the joke.** The music stops dead at a big failure. The quiet is the punchline.<br>*Test: a clip of a collapse where the music cuts.*

- **MU5 · One theme you can hum.** Five notes. It plays at the title, on payday and when the big build grows.<br>*Test: someone hums it after one evening.*

- **MU6 · Short stings.** Pay, purchase, job done, job failed. Two seconds or less, all in the same key as the theme.<br>*Test: the four stings played in a row sound like one family.*

- **MU7 · A small band.** Few instruments that sound played by hand: strings you pluck, a whistle, brass, hand drums. A scary or still game uses fewer and lower, and more room tone.<br>*Test: name the instruments after one listen.*

- **MU8 · The tempo follows the job.** Start values: 100 to 120 beats per minute when calm, 140 or more in the last minute.<br>*Test: Count the beats in a quiet stretch and again in the last minute of a timed job. The tempo rises with the pressure and matches the chosen pace for each part.*

- **MU9 · Nothing loops short.** No loop under 90 seconds, and the layers shift so two hours do not grate.<br>*Test: twenty minutes of play; nobody reaches for the volume.*

- **MU10 · Under the voices.** Music sits lower than effects, and both duck when a friend talks.<br>*Test: a friend is always heard over the music.*

- **MU11 · Safe to stream.** Only music we own or have clear rights to, played by people. A streamer never gets a clip pulled because of our game.<br>*Test: a list of every track with where its rights come from.*

- **MU12 · Players may bring their own.** If the radio can play the player’s own files, a switch turns that off for streaming.<br>*Test: Where the radio takes personal tracks, switch on streaming mode during one and skip ahead. The private track stops and skipping cannot start another personal track.*

- **MU13 · Walk up to the radio.** Open one navy card at the lower left as the player comes within reach. Show real cover art beside the title and genre, then the recording’s waveform with the played part in yellow, elapsed and total time. Put the bound keys beside previous, play or pause, next and volume. Let touch players press the card itself. Leave the radio in the scene free of tiny targets. Share the song and its position with friends. Keep pause and the Music setting personal. Walking away hides the card and gives the keys and wheel back to the game.<br>*Test: approach without aiming, change tracks twice and compare a friend’s clock. Pause and turn it down on one device. Step back and turn the wheel. Only the game should respond. Walk up again and check the new track and the saved volume.*

- **MU14 · Every game starts at 50 % volume.** On the first start the master volume is 50 %, music and effects are balanced under it, and the player's choice is saved from then on. Nobody gets blasted by a game they just opened.<br>*Test: clear the save and start the game; the settings show master 50 %.*

- **MU15 · Music credits match what plays.** Keep one list of every track with its source, licence and credit line, ready to copy. It must match what is heard in the game and in each clip.<br>*Test: Record a clip, copy the credits and compare them track by track with what played.*

## UI, HUD and onboarding
_Part 20_

### The HUD in play

Keep the work visible during play (L1). Check a small target with captions, a warning and a remapped action prompt together. Move secondary information such as the balance to a quieter moment.

- **U1 · The world fills the screen.** The middle stays empty. The HUD sits in the four corners and in the middle at the top and bottom.<br>*Test: Aim at a small object as the HUD fills up. The centre stays clear and the object remains visible while you act.*

- **U2 · No plain panels or boxes.** Text and icons float with a soft shadow, or sit on small plates made of the game's own material (U36), with uneven, hand-cut edges. Never a grey, glass or square web box.<br>*Test: Put the HUD over the brightest and darkest parts of the level. Each icon stays legible against both, and any plate behind it matches a material in the game.*

- **U3 · Every corner has one job.** For example, money bottom right and the tool bottom left.<br>*Test: Switch tools while money comes in. The tool and the balance each update in their own corner without displacing the other.*

- **U4 · One round, playful font per game.** Fredoka by default. Never Arial.<br>*Test: Open the same menu in every supported language and inspect the letters and numbers. The chosen typeface stays consistent and every character appears.*

- **U5 · Two sizes.** Big values and tiny headings in capitals.<br>*Test: Compare a heading and its value at the smallest supported screen size. The heading stays readable in small capitals and the larger value stands out at a glance.*

- **U6 · One accent colour.** Everything else is white, plus dark key caps.<br>*Test: Move the selection across the screen. The same accent follows the choice and the unselected labels and key caps keep their usual colours.*

- **U7 · Show the instruction that matters now.** Keep each player’s action close to their own character or seat. Prefer one useful instruction over a row of unused keys.<br>*Test: Join on two different devices. Each player can point to their own action and complete it without reading the other person’s prompt.*

- **U8 · Short numbers.** Big numbers are shortened: 12.3K, 1.2M.<br>*Test: Cross each point where the display shortens a number and then spend back below it. The short value agrees with the full balance at the precision shown in both directions.*

- **U9 · Short prompts, readable help.** Keep action prompts brief. Captions and requested help can stay as long as their reader needs them.<br>*Test: At maximum text size, complete a task under a subtitle. The receiver can read both and still see the contact point.*

- **U33 · Time you wait on shows as a ring.** Every action that takes time (cooking, charging, repairing, a cooldown, an automatic step) shows a small round progress ring on the thing or beside the aim dot, filling up, with the seconds left in the middle. Nothing happens silently on its own: when it is done, there is a sound and the thing changes (U29).<br>*Test: start every timed action in the game; each shows a ring with seconds that count down, and ends with a sound.*

- **U34 · Every icon has a tooltip.** Hovering or focusing any icon, in the game and on the portal, shows a short, good-looking tooltip after about a third of a second: one or two words, the key if it has one, in the game's font and colours, never the browser's plain title box. It never covers the thing it explains, and it works with a controller too.<br>*Test: hover every icon in the HUD, the menus and the portal; each shows its tooltip, none is cut off at a screen edge, and none uses the browser's own.*

- **U42 · The prompt says what the press will do.** Aim at anything you can use, and a small plate shows by the aim dot: its name, the key, and the exact result with its numbers ("E · Sell for 12 coins"). A machine also shows its state ("melting: 3 s left"). One more hint sits in a fixed corner and names the single next thing the player can do ("Look down at the sand", then "Pick up"). Both show only while they apply. This is not a sign (U26): it is on the screen, not in the world, and it is gone when you look away.<br>*Test: aim at every usable thing in the game; each prompt names the key and the result, and the number in it is the number you get.*

- **U45 · A small compass to the place you need.** When the place you need next (the base, the buyer, the goal) is far away, a small plate at the top shows its picture and the metres to it. The plate slides along the top edge to sit in the direction of the place, and when the place is behind you or off the screen, an arrow on the plate points the way to turn. It fades out when you look straight at the place and can see it, and when you are within about ten metres, and it comes back when you are far away again. One place at a time, never a row of markers.<br>*Test: walk 60 metres from the base and turn all the way round; the plate follows, the arrow shows when the base is off screen, the metres are right, and the plate is gone when you look at the base up close.*

### Upgrade menus and shops

When something has to be a menu, it follows this layout.

- **U10 · The menu is a thing in the world.** A terminal, a kiosk, a tool wall, in the game's own theme. The band along the top of the frame is each game's own detail, taken from its own world.<br>*Test: Walk up to the shop and open it. A player can match the top of the menu to the stall or terminal they just touched.*

- **U11 · The top row.** A big heading on the left. The money in its own panel on the right, with one big button for what you do most, like Sell. A small line says the rate, like "1 coin a grain".<br>*Test: Sell a known quantity at the rate shown beside the main button. The balance on the right rises by the amount the player worked out from that row.*

- **U12 · Tabs.** One tab per kind of upgrade, along the top. The chosen tab has the accent colour. A dot on a tab means something new can be bought there.<br>*Test: Earn enough to afford an upgrade on another tab. Its dot appears, the highlight follows your choice and the dot clears once nothing new is affordable there.*

- **U13 · Cards.** A grid of cards on the left. Each card has a real 3D picture of the thing, its name on a strip below, and the price on a tag in the corner.<br>*Test: Pick an item from its picture and price, then inspect it in hand. The model matches the card and the amount spent matches its tag.*

- **U14 · Show why a purchase helps.** When someone has chosen a goal, show the upgrade that addresses its current bottleneck. Make the other choices and their costs visible.<br>*Test: Give two crews the same balance and different goals. They can name a reason to choose different upgrades and undo the selection before spending.*

- **U15 · The detail panel.** On the right: a big picture, one sentence on what the thing does, the rows NOW, NEXT and COST, and one big buy button.<br>If you can't afford it, the button says how much is missing ("NEED 11 400 MORE").<br>The panel has a fixed width, so nothing jumps when you change tab.<br>*Test: Switch between the shortest and longest item descriptions with too little money to buy. The panel stays put and the amount missing equals the price less your balance.*

- **U16 · A purchase shows at once.** The money counts down, the card updates, and there is a sound and a small bounce.<br>*Test: Buy a tool and watch the first response. The sound and bounce accompany the card change, and the balance falls by the price exactly once.*

- **U17 · Key hints along the bottom.** Dark key caps and one word: Select, Buy, Leave. Everything works with keyboard and controller.<br>*Test: Select an item, buy it and leave using only the keyboard, then repeat on each supported controller. The hints follow the active device and each press performs the action shown.*

- **U18 · Recognise the currency.** If a game has a currency, keep its name and shape distinct from any account points.<br>*Test: Follow the currency from the first payout to a price tag and the balance after a purchase. The same name and symbol identify it in all three places.*

- **U35 · The shop shows only what matters now.** Upgrades for what you own, and the next step of each, nothing more. Far-off things stay hidden, except one teaser of something big. Everything further off folds into one card that says how many there are and what opens them ("6 more locked · needs the Shovel"). A maxed line folds away.<br>*Test: open the shop at three points in a run; every card shown is something the player could want now, and there are never more than about eight.*

- **U61 · The shop key works at the shop.** The key that opens the shop, Tab for example, works only within about 5 metres of it, without having to aim. The key is shown on screen only there. Far away the screen may say how many things you can afford, and that they are at the shop. Pressing the key there gives a short sound and one line about where the shop is. The same key always closes it.<br>*Test: Press the key 20 metres away. The shop stays shut and the line says where it is. Walk up: the key appears and one press opens the shop. Press again and it is closed. Repeat with a controller.*

- **U36 · Menus made of the world.** Buttons and panels are built from the game's own material: planks, ice, metal, cloth, with thick outlines, a soft drop and a big round font. The title logo is drawn for the game, and the start menu sits over a live view of the world. It should look like a shop-bought game, never like a web form.<br>*Test: put the start menu and the shop next to a well-selling game in the same genre; ours looks at least as finished, and nothing in it is a plain grey box.*

- **U37 · A toolbar you read without looking.** The tools you carry sit in numbered slots at the bottom with real pictures. The one in hand is lit, and a number key or the wheel swaps at once. The shop or bench shows the same loadout, so you see where a new tool goes.<br>*Test: a new player swaps between three tools with number keys within a minute, without being told.*

- **U38 · Locked things are shadows with question marks.** Tools and upgrades you can't get yet show as dark silhouettes with ???, so you see that there is more and roughly what shape, but not what. Each one turns into a real picture the moment it unlocks.<br>*Test: at the start, the shop shows at least three silhouettes; players guess what they are.*

- **U39 · Hints leave once you have got them.** An automatic control hint or tutorial line fades out within a second after you have done the thing, or after you have clearly looked at it for about two seconds. It returns only if the game sees you are stuck (K17) or you ask for help (G3).<br>*Test: Do each hinted action once. The automatic hints disappear within a second and stay hidden during ten minutes of normal play. Hold H to see the actions still available, then release it.*

- **U47 · One press goes back one step.** Esc closes the top panel. From a confirmation it returns to the shop. From the shop it returns straight to play. Only a fresh press during play opens pause. Give Back on a controller the same job. Consume the whole press, including repeats and release.<br>*Test: Focus an affordable item. Tap Esc, walk and look around. Repeat with a long press. The balance stays put and pause never appears, even for a frame. Press again to pause. Hold confirm across a scene change and check for an extra purchase or jump.*

- **U48 · Help shows the key you actually use.** A hint or demonstration uses the player's current bindings and device. If the player has already solved the step when the hint becomes due, it never appears.<br>*Test: Rebind the main action, switch to a controller and play the first minute. Every prompt shows the new key. Solve a step early and check that its hint stays away.*

- **U40 · Change your look, for free.** A screen to pick colours and a few looks for your character, reached from the menu and the home, free from the start. Friends see your choice.<br>*Test: change look in under 20 seconds; your friend sees the new look at once.*

### Other menus

- **U19 · Few choices, grouped.** For example Continue, Play, Online, Settings, Close game, with the modes one step down. Never a long list of every mode.<br>*Test: Ask a returning player to resume a save and a new player to find their preferred mode. Both can get there from the first screen, with the mode list inside Play.*

- **U49 · Open the desktop game in a window.** Start in a resizable window that fits the display. Respect the launcher's window size, even with an older fullscreen preference. Let the player choose fullscreen in Settings and return to the previous window without leaving the room.<br>*Test: launch on macOS and Windows with a new profile and again after a fullscreen session. Verify the first frame, the menu and the loaded save in a window. Request a smaller window from the launcher. Check its size after the save loads. Switch to fullscreen and back while a friend moves. Both players keep control and see the same progress.*

- **U41 · Close game is on the first pause screen.** Put Continue first and select it. Follow with Play with a friend where available, Settings, Report a bug where supported and Close game last. Keep the last button visible without scrolling at every supported size. Keep the progress and last save visible above the buttons. Esc resumes play (U47). Main menu and Leave room are separate actions. If closing ends a room for friends, say so before the host confirms. Finish the player's own save, stop voice and leave the room. Return to the game page on the web or close the game window on desktop. A failed save offers a retry and a way to keep playing.<br>*Test: Open pause as a solo player, a host and a guest where supported. Find Close game at the largest UI size in the shortest window and in fullscreen. Try each input device. Cancel as host and check that everyone can still move. Close as a guest, check the host can continue, then close and reopen both games. Each player keeps their own progress. Interrupt a save and try again.*

- **U20 · One look for all menus.** The same frame as the shop, with the game's own detail on top. The same font, buttons and accent colour, so the whole game feels like one thing.<br>*Test: Put the shop, pause and settings screens side by side. The same frame detail, lettering and accent mark the same kinds of controls throughout.*

- **U21 · Centred, with air.** The game shows dimmed and blurred behind. The accent colour only on the button you most often want.<br>*Test: Open the menu over a busy scene. The background recedes, the panel stays centred and a player can pick out the main action before moving the selection.*

- **U22 · Short, soft motion.** Fade in over 0.15 to 0.3 seconds. Numbers count up. Buttons bounce. Transitions and swipes are soft.<br>*Test: Record a menu opening and a balance change at normal motion settings. The fade takes 0.15 to 0.3 seconds and the numbers settle on the right amount without moving the buttons.*

- **U30 · Field of view is a setting in every game.** A field of view slider sits in the picture settings of every game with a 3D camera, from about 60° to 110°, with the game's own value as the default (AR24 for first person). It changes at once while you drag it, is saved, and follows the player to the next session. The hands and the tool in first person keep their own fixed view, so they never stretch.<br>*Test: drag the slider from end to end during play; the view changes live, nothing breaks or clips at either end, and the value is still there after a restart.*

- **U43 · Make settings usable during play.** Give sound, controls, display, captions and motion clear names. Offer remapping for actions, a way to recover defaults and a preview for disruptive display changes.<br>*Test: Change a control and a sound level. Reopen the game and verify the values, the prompts and an accessible way back to defaults.*

- **U62 · One list for settings.** Keep the game visible behind a dark panel. Keep the five labelled Graphics steps together on one row where supported (U63). Use a separate UI size row for 75%, 100%, 125% and 150%. Show the selected step in a solid light shape. Put a plain sentence below Graphics that describes what actually changes. Keep Keys easy to find and a large Back button in reach. Let the list scroll when space is tight. Only show options the game supports.<br>*Test: On the smallest supported screen, select 150%, open Keys, rebind an action, return and hold H. Check that labels, prices and hints fit, focus follows the visible control and the game still accepts the new key. Restart and check the saved values.*

- **U63 · Graphics steps earn their names.** In a 3D game use Potato, Low, Medium, High and Ultra when you can deliver five distinct costs. Start from measured device capability and keep manual choices on this device. Reduce distant detail and costly effects first. For example, Potato can turn off shadows, Low can bring back short shadows, Medium can add reflections, High can soften shadows and Ultra can extend their range. Keep hazards, aim, interaction distances and other players equally readable.<br>*Test: Replay the same busy scene at every setting. Record frame times, memory and a screenshot for each step. Verify each description against the picture, check the slowest supported device and confirm that switching during play preserves the room, controls and progress.*

- **U44 · A few languages from the start.** Every word the player reads comes from one table, never from the code. English is written first (N13). The game ships with at least five languages, picks the browser's on the first start, and has the choice in Settings. The font has every letter those languages need, and the panels hold the longest one.<br>*Test: play the first ten minutes in each language; nothing is cut off, nothing is left in English, and no letter shows as an empty box.*

- **U46 · Judge a menu by what players can do.** Give the main action a clear place. Keep buttons steady while data arrives and preserve focus on return. Carry the game’s materials and tone into the interface.<br>*Test: Ask a newcomer to resume, change a setting and go back. Repeat with a controller and the longest translation. Record wrong selections, clipped labels and lost focus.*

- **U31 · The main menu sits on the live game.** The first screen shows the game's own world moving behind the menu: a slow camera over the real level, its weather and its lights, never a flat colour or a still. A logo made for the game, in the game's font and colours. Few buttons (U19): Play, Play with a friend, Settings, Close game where there is something to close. Buttons answer the pointer: they move a little, light up and make a small soft sound on hover and a firmer one on press. A quiet song from the game fades in and fades out on Play. Settings opens on top of the same view. The menu works with mouse, keyboard and controller, and one button is already chosen when it opens. The HUD waits until Play. On the web, the start page is this menu and shows it while the game is still loading.<br>*Test: a still of the menu next to a still of the game; a stranger can tell what the game is and that it is alive. Then drive the whole menu with only a controller, and only a keyboard.*

- **U32 · State controller support before play.** Where a controller is supported, cover the title screen, every slider, play, pause, recovery and exit. Keep active prompts bound to that player.<br>*Test: Launch with a controller only. Change the volume, start, pause, reconnect and quit. A second player keeps their seat and inputs.*

### Onboarding

- **U23 · Playing within 60 seconds.** No long intros and no walls of text. Intro text is short and simple: at most two short sentences on a screen, in words a ten-year-old knows, and the player can skip it.<br>*Test: read every intro screen aloud; none takes more than ten seconds.*

- **U24 · The game takes the player by the hand.** Every moment of the first run has a clear next step, shown in the world or on the one goal line. Never a wall of text. The game points, the player does, the game answers at once.<br>*Test: a new player always knows the next step.*

- **U25 · One number lives on the tool.** Keep the HUD small and clear, in the corners. Where it fits, the number that belongs to the tool sits on the tool too: a meter, a small screen, a dive watch.<br>*Test: during a job the HUD shows at most four things, and the tool shows its own number.*

- **U27 · Fix where new players stand still.** Find the places in the first ten minutes where a new player stops, and fix those first.<br>*Test: Watch the first ten minutes of a new player's run and mark where they stop because the next step is unclear. After the change, another new player gets past that spot unaided.*

- **U26 · No signs that explain.** Remove signs, arrows with text, notes, floor text, floating labels and boxes that say what to do, where to go or what a thing is.<br>Show it instead: light up the goal, give the thing a clear shape and colour, let it move or make a sound, put it in the player's way, let the first try show what happens.<br>*Test: one still from every room; count the signs. More than one, or a single one that explains, is wrong.*

- **U28 · Padding is measured, not judged by colour.** Every panel has the same air on all four sides. A key row sits on its own line with a thin rule above it. Nothing sits closer than 12 px to an edge at 1080p. Nothing overlaps its neighbour or sticks out of its card, and a picked card does not grow over the others.<br>*Test: measure the distances in the still in pixels and write them down, then put the still side by side with the reference. A still that was only checked for colour has not passed.*

- **U29 · Feedback moves; it is never only small text.** Got paid, picked up, broke, levelled up: the answer is motion, a burst, a sound and the thing itself changing. A word may come with it, never alone.<br>*Test: hide all text in a clip of the five most common events; each one is still understood.*

## Economy, progression and length
_Part 21_

### Money and buying

- **EC1 · The balance has an owner.** For shared work, show the world balance and make personal progress separately identifiable. Confirm spending once.<br>*Test: Have two clients spend the last shared amount at once. Exactly one purchase completes, both see the same balance and neither personal account is charged.*

- **EC2 · Pay is an event.** Selling: a shower of 6 coins and 8 stars. Delivery: a truck drops a crate you break open with your tool. The pay rolls up like a counter for one second.<br>*Test: Make one sale while a friend watches. Both can name what sold and what arrived before opening a ledger.*

- **EC3 · See the next useful purchase.** Make a goal, its cost and the remaining work easy to find. Leave it optional when the current job is complete.<br>*Test: Preview a purchase and finish one delivery. The amount remaining falls by exactly what the player earned. Leaving now keeps the progress.*

- **EC4 · A purchase changes the feel.** Something new, not ten percent more. At least eight such steps are planned from the start.<br>*Test: Buy the tool and repeat one task. Compare the number of trips, time or reach with the previous tool and check whether a player notices the difference unaided.*

- **EC5 · Interesting choices.** No option is always the best.<br>*Test: Try competing upgrades from the same save and budget. Find a job where each choice earns its place and show what the player gives up by choosing it.*

- **EC6 · Upgrades appear where you see them.** Upgrades pop into one fixed view of the room and one of the yard. The biggest comes last.<br>*Test: Buy one improvement and enter through the regular door. The owner can spot the change and use it without reopening the shop.*

- **EC7 · Let long projects show their progress.** For a game with a shared long-term build, let each contribution change a visible part. Keep ordinary work playable for people saving for other goals.<br>*Test: Bring two players back after a contribution. They can each identify the new part and the next useful action without asking the host.*

### Progression

- **EC8 · Skill changes a familiar job.** Keep the controls stable while routes, timing or cooperation open up better choices.<br>*Test: Record the first and third run with the same equipment and reward. The player can show a new route, recovery or handoff and explain when to use it.*

- **EC9 · Skilled, free, part of the crew.** The player should feel skilled, get to choose, and belong.<br>*Test: After a shared job ask each player which role they chose, what they got better at and when a teammate needed them. Find each example in the round they just played.*

- **EC10 · Harder every lap.** The quota, the time or the house grows.<br>*Test: Play an early and a late order with the same gear. The later one calls for a changed plan that an experienced player can explain.*

- **EC11 · Built to come back to.** Short sessions, something unfinished, something to show a friend.<br>*Test: Stop after a short job and resume the save with a friend. The returning player can show what they finished and pick up the next task where they left it.*

- **EC12 · Something grows between sessions.** A home, a build, a collection. The crew sees it every time they come back.<br>*Test: Add something to the shared home or collection, save and leave. When the crew returns, everyone can find the addition in the world.*

- **EC13 · Automation opens another decision.** In a game with machines, let a purchase remove a repeated chore and open a planning choice. Preserve a satisfying manual option where it matters.<br>*Test: Compare one delivery before and after automation. Count manual transfers removed and name the decision that took their place.*

- **EC18 · Progression is a pillar.** The upgrades form a tree with a few categories, like tools, body and machines. You see the whole shape from the start, with locked nodes as ??? (U38), and each bought node opens the next ones. The tree is how the player plans, so it is worth a look in every session.<br>*Test: a new player opens the tree and says which category they want next and why.*

- **EC19 · Saving for something.** The player can pick one upgrade as the thing they save for. Its picture and a bar sit in the HUD and fill as money comes in, and the game cheers when it is reached.<br>*Test: pick a target; the bar moves with every pickup, and reaching it plays a moment.*

- **EC20 · A recommendation follows a goal.** Explain the tradeoff between useful purchases. Let players decide and preserve the choice already being paid for.<br>*Test: Change the crew’s goal from carrying more to shortening a route. The recommendation follows the need, the price remains clear and no purchase happens automatically.*

- **EC21 · A to-do card and the distance to the goal.** A small card lists the one to three things to do now, ticks them off with a sound, and the goal in the world shows how far it is, in metres or steps.<br>*Test: at any moment of the first hour, a still shows the current task and the distance to it.*

- **EC22 · Achievements as small toasts.** An achievement slides in at the edge, with an icon, a name and a short sound, and leaves on its own after a few seconds. It never covers the middle or stops play.<br>*Test: trigger five in a row; play goes on, the middle stays clear, and each toast reads in one glance.*

- **EC23 · Three bottlenecks, three ladders.** What slows the player is always one of three things: how fast they take, how much they carry, or how fast the base turns it into money. Each has its own ladder and its own tab in the shop, with a small fourth for the body (walking speed, reach). The HUD shows which one is full right now, like FULL in the accent colour on the carry meter, so the player knows which ladder to buy on next.<br>*Test: ask a player after ten minutes what slows them down; they name it, and the shop has a tab for it.*

- **EC24 · The first price is three.** The first upgrade costs about three rounds of the loop, so it is bought inside the first two minutes. The second costs about ten times that. The rate is simple enough to count in your head ("1 coin a grain"), and the shop says it.<br>*Test: a new player owns the first upgrade before two minutes and the second before ten.*

- **EC25 · Value reads without colour.** Better items differ in shape, size, frame or icon as well as hue. Once a colour means something, it means the same thing everywhere.<br>*Test: View three reward tiers in greyscale. A player ranks them correctly.*

### Length

- **EC14 · Respect the time the game promises.** A short game can deliver a complete journey. A long game needs meaningful changes throughout. Base its length on the content and the way people play.<br>*Test: Measure a human run from first action to a natural finish. Separate waiting, repetition and discoveries. Cut a stretch of pure delay and check that the journey still makes sense.*

- **EC15 · A run changes as you learn.** Use the intended session length. New combinations, discoveries or different decisions can give familiar actions a new use.<br>*Test: Mark the last time each player changed strategy in a full session. Find the longest stretch with no new decision and test a shorter version.*

- **EC16 · Ask why a session ended.** A short game can deliver a complete idea. Check whether players finished satisfied, lost the thread or ran out of decisions while the same job kept going.<br>*Test: Ask people where they stopped and why. Reopen the last playable state with permission. Point out what else they could have chosen and check whether they had noticed it.*

- **EC17 · Leaderboards.** Per level, with friends shown first.<br>*Test: Where leaderboards are offered, record results on different levels with test accounts. Each board shows the right level and puts the signed-in player's friends first.*

### Why they play long and come back

The pull that keeps a player in the chair and brings them back tomorrow. It is built on fair hooks only: the game earns the next hour, it never traps anyone.

- **PL1 · Hooked in the first minute.** Something good happens within 60 seconds: a reward, a laugh, a thing that breaks. The first purchase comes within five minutes.<br>*Test: ten new players; all get a reward before 60 s and buy something before 5 min.*

- **PL2 · Short loops that close often.** Do, get, spend in under two minutes, inside a bigger goal of ten to fifteen minutes, inside the big build of the whole game. There is always one of each in view.<br>*Test: at any moment of a one-hour run, the player can name the next small, middle and big goal.*

- **PL3 · Try every reward fairly.** Use controlled randomness to exercise each outcome. If an item is rare, state the odds and test the distribution separately. Keep a normal way to progress.<br>*Test: Force every outcome once in a test. For a separate sample, compare observed frequencies with the intended odds and report uncertainty. A dry streak cannot block the main route.*

- **PL4 · Honest near-misses.** When you almost made it, the game shows how close: the fish that slipped at 90 %, the record missed by a second, the upgrade 40 coins away. The numbers are real, never faked to tease.<br>*Test: fail ten times on purpose; each fail shows how close it was, and the shown number matches the real one.*

- **PL5 · Retry with one deliberate press.** Show the result, the next goal and equally clear ways to retry or leave. Keep the route back into a short round quick. Wait for the last input to be released.<br>*Test: Hold the last button through the result screen. Nothing restarts. Release it and choose Retry. On a warm short round, time the fresh press to control against five seconds.*

- **PL6 · End with a real choice.** Offer a satisfying stopping point, show what was saved and suggest one optional idea for a later session. Keep progress when people take a break.<br>*Test: Leave just after a reward. Return on another day. The earned result remains, the next option is clear and nothing has expired as a penalty.*

- **PL7 · Reasons to come back that never punish.** Something new waits on a new day: a visitor, an order, a changed place. It is a bonus that waits for you. No streak resets, nothing rots or is lost while you are away.<br>*Test: come back after one day and after two weeks; both times there is something new, and nothing was taken away.*

- **PL8 · Friends are the best reason.** The shared world shows what friends did while you were away. Playing together gives more than playing apart. Inviting a friend gives you both something fun, like a hat, never something that wins.<br>*Test: one player plays alone for ten minutes; the other sees what changed on their next start.*

- **PL9 · Getting better keeps paying.** Medals, times, personal bests and harder variants of jobs already done, so a skilled player has goals after the story.<br>*Test: after the first full run, there are at least three goals left that need skill, not grinding.*

- **PL10 · Fair, always.** No pay to win, no loot boxes for money, no fake scarcity or countdown to buy, no punishing streaks, no messages that guilt. The game is played long because it is fun, not because it is hard to leave.<br>*Test: list every reason the game gives to play longer or come back; none costs money, and none punishes a break.*

- **PL11 · A souvenir when the crew leaves.** Give each player a moment worth remembering on a short card, such as the catch they saved or a bridge they built. Show the save receipt. Distinguish a round result from leaving the session. Where the portal expects `Hyperscrap.end`, send it at the agreed boundary once.<br>*Test: Finish a round, keep exploring, then deliberately return to the library. The card names the highlight and the last save. Compare the portal events with the two decisions and check for duplicates.*

- **PL12 · Simulate the unlucky player.** Run many short sessions with random rewards before release. Count how many end without anything useful. Raise the floor if that share is too high.<br>*Test: Simulate a thousand twenty-minute sessions and report how many give nothing useful. Repeat after a change to drop rates and compare.*

### A game that can grow

A game is never built on one single joke. An idea must pass these six before it counts.

- **GR1 · Try the toy without a prize.** Leave the main tool available once the goal is met. Watch what players do of their own accord. A second try tells you about this moment. Long-term play takes separate evidence.<br>*Test: Offer a clean exit and leave the tool within reach. Record who stops, who experiments and what they try. Treat any later return as a separate observation.*

- **GR2 · New places are cheap.** A new level is new data (a lake, a house, a river), not new code. We should be able to ship a new place in a day.<br>*Test: Build a fresh location from the existing kit in a day. A player can complete its job in the normal build and the change contains only level data.*

- **GR3 · Every new tool changes how you play.** Not ten percent more. At least eight such steps planned from the start.<br>*Test: List the new action each planned upgrade makes possible. All eight steps have a distinct use, and a player can demonstrate each finished one on the same job.*

- **GR4 · Something grows between sessions.** A home, a build, a collection.<br>*Test: Compare the first view of the base or collection across successive visits. A returning player can point out what each session added.*

- **GR5 · Rules you can twist.** Weather, night, a new danger, one team rule per session.<br>*Test: Replay the same place with one rule changed. The crew can show where the change made them take a different route or split the work differently.*

- **GR6 · Give a friend room to surprise you.** Let a partner use a familiar tool in a way that changes your next decision. Keep a way to recover from a mistake without ruining the shared job.<br>*Test: Invite the same pair back on a later day without a reward or deadline. Record whether they return. If they do, see whether either player invents a different use or rescue.*

## Multiplayer and netcode
_Part 22_

- **MP1 · Two to four players.** The host decides how many.<br>*Test: Set each supported room size in turn and fill the last place. An extra player sees that the room is full and can join when someone leaves.*

- **MP2 · Advertise the modes that work.** Choose local, online or both. Name the supported player counts and platforms. An online game needs a working connection path for each promised edition.<br>*Test: Use fresh machines or profiles on each advertised pair. Join, perform a shared action and reconnect. The correct group and result survive.*

- **MP3 · Same result on every machine.** Same physics, same ragdoll flight, same landing spot, same throw.<br>*Test: Record both screens as a moving load knocks a player over. Both players see the same collision, landing place and final position of the load.*

- **MP4 · What a co-op game on PC has.** A lobby and invites, controller support, settings, a save file.<br>*Test: On PC, use a controller to invite a friend from the lobby, change a setting and finish a job. Restart and check that the setting and each player's promised progress return to the right account.*

- **MP5 · In a game with a friend in a minute.** Inviting is one step.<br>*Test: Start the timer at the invitation. Stop when the guest can influence the same object as the host. Record time spent waiting, choosing and connecting separately.*

- **MP6 · Both see the throw.** Both players see the charge on the thrower, and the same path and landing.<br>*Test: Charge a throw, cancel it and then throw again while a friend watches. Both screens show the cancelled wind-up, then the same flight and landing for the real throw.*

- **MP7 · See and hear your friend.** Character, tool and load readable at 30 metres. Every other player has their name over the head all the time: close up, far away and behind a house. Use the name they already have where the game is played. A player without one gets a funny temporary name that suits the game, different from everybody else's in the room, never "Player 2" or only a colour. The name reaches the ones who join late, and changes at once when the player signs in or changes it. A speaker icon while talking.<br>*Test: Two players, one signed in and one not. Each reads the other's name at 1, 6 and 30 metres and with a wall between them. One changes name while playing and the other sees it within seconds. A third joins late and sees both. Where voice chat is available, the icon follows the person speaking as players take turns.*

- **MP8 · Talk without a microphone.** A ping button.<br>*Test: two players without microphones finish a step.*

- **MP9 · Levels need the crew.** Levels that don't need co-op get criticised. Two players are faster than one and do different things.<br>*Test: Time the same job alone and with a friend using the same tools and workload. The pair finishes sooner and each player can show the part the other made easier.*

- **MP10 · Feel the smallest crew at work.** Watch the fewest players the mode promises handle an ordinary job. A solo player may take a different route. Check whether time spent waiting still leaves a decision to make.<br>*Test: Have the smallest supported group finish the first job unaided. Record idle stretches and ask each player what they decided while the work was moving.*

- **MP11 · Four players keep the frame rate.** Under 300 live physics bodies per place.<br>*Test: Record frame times and active body counts on all four machines during the biggest collapse. Each stays at the target frame rate with fewer than 300 active bodies in the area.*

- **MP12 · Check every required role.** List actions that depend on a second seat. Where solo is supported, try a latch, a helper or a second trip. In a pairs-only mode, tell a lone player how a friend can join and protect the unfinished job.<br>*Test: Run the required sequence in each advertised party size. Drop a partner halfway through, then rejoin. Check both directions of steering and every required lever. A recorded input run can check reachability.*

- **MP13 · Host and join one clear room.** Give the host a shareable link or short code. Tell guests whose world they are entering and what they keep when they leave.<br>*Test: Join from a fresh profile. Compare the room, world owner, shared balance and personal unlocks after leaving and returning.*

- **MP14 · Hold to talk to nearby players.** Where live voice is supported, start with the microphone off. Explain who can hear you and ask before opening it. Use hold to talk by default. Offer V when free, allow rebinding and show the current control in Help (U48). Mark who is speaking. The room server checks membership, blocks and distance before forwarding sound. Fade to silence at the edge of hearing. Let players mute one person or all voice. Stop sending on release, chat, pause, loss of focus or leaving. Keep pings available (MP8). Do not store speech.<br>*Test: Use a test tone. Walk one listener out of range and put another in a different room. Only the nearby listener hears the held key. Try mute, block, release, a new binding, a late permission prompt and a tab switch. Check for silence and no delayed audio. Decline the microphone and finish a job by ping.*

## Guard, load and grow
_Part 22b_

- **J1 · Something always comes for what you own.** The crew owns one thing that earns, and something is always on its way to take or wreck it.<br>*Test: in ten minutes, never more than one minute without something to chase off.*

- **J2 · Guarding has its own ladder.** Hands, simple weapons, sillier weapons, traps and towers you man, and in the end automatic turrets and things that track.<br>*Test: three steps that feel different in the hand, and one automatic that can go wrong in a funny way.*

- **J3 · You earn from what you guard, not from the fight.** Chasing things off pays nothing. What survives is the pay.<br>*Test: a crew that only fights earns less than one that does the job.*

- **J4 · Sell by loading a vehicle that drives up.** A truck, a plane or a boat arrives, and the crew carries the goods on by hand before it leaves.<br>*Test: a clip of the crew loading against the clock while something goes wrong.*

- **J5 · Build out to earn more.** More land, more machines, a bigger vehicle. Every expansion shows in the world and gives more to guard.<br>*Test: three pictures from the same spot: small, half, big.*

- **J6 · Side ways to earn.** Something secret on the side, and a place to gamble the money away.<br>*Test: a player can win or lose money without doing the main job.*

- **J7 · A crew can divide the work.** Offer worthwhile tasks in different places. Keep the required route possible for the smallest group the game supports.<br>*Test: Reduce the crew during a busy handoff. The remaining players can finish the job or pause at a safe place while a required partner returns.*

- **J8 · Clear and simple.** A new player sees what to guard, what is coming and where to sell, without a single sign.<br>*Test: someone who has never seen the game says it right after 15 seconds.*

- **J9 · Always something to work towards.** The next upgrade is always in sight and tempting. The way there is a few minutes of satisfying work, not a new thing every five minutes. Every purchase shows and feels.<br>*Test: in a one-hour run the player always knows the next purchase, and no stretch between two purchases feels dull.*

- **J10 · Everything feels good.** Every action has sound, effect and motion: getting cash, picking up, throwing, loading, building, buying.<br>*Test: a ten second clip per action, with sound. If it feels flat it is not done.*

- **J11 · Money is a thing.** Cash flies, bounces and lies in piles that grow. Pay gets sucked in with a sound that rises.<br>*Test: a still where you can see how rich the crew is without a number.*

- **J12 · No waiting.** Never more than 20 seconds without something for the hands. Waiting is filled with a chore or removed.<br>*Test: the longest empty moment in a one-hour run.*

- **J13 · A surprise every round.** A rare event, a golden item, a strange visitor. The crew never knows exactly what the round will be.<br>*Test: ten rounds, at least five different surprises.*

## What we noticed when we played
_Part 22c_

These observations came from playing Hot Beans. Check whether your game has the same problem before adopting the solution.

- **K1 · Saves.** Several saved worlds. Continue, start new and go back to the menu without quitting. Pause saves and says SAVED. With friends, the host saves.<br>*Test: play, go to the menu, start a new world, go back to the first; everything is still there.*

- **K2 · Help when you are stuck, even after the guide.** A player standing still with the wrong thing, or not knowing the next step, gets one short line on what to do. All game long, not just the first day.<br>*Test: do every step wrong on purpose; within 10 seconds the game says what to do.*

- **K3 · Click or hold, never drag the mouse.** Picking, harvesting and station work take one click or a held button.<br>*Test: the whole first hour plays without dragging the mouse.*

- **K4 · Never drop one thing to take another.** What you carry and the tool you work with fit at the same time, or the tool stays at its station.<br>*Test: no task in the first hour makes you put down what you carry.*

- **K5 · Everything you pick up shows what it is for.** While you carry something, its target lights up: the machine, the crate, the buyer.<br>*Test: a new player picks up each thing and walks straight to the right place.*

- **K6 · Text over heads is small.** Names and labels in the world shrink with distance and are never bigger than the numbers on the screen.<br>*Test: a still at 2 m and at 30 m; the text reads but does not take over.*

- **K7 · Let the world bring you back.** Let players see and hear what brings them back to safety. A rising wave can warn a swimmer and carry them ashore.<br>*Test: Turn back once, then ignore the warning on the next trip. After the rescue, move immediately and check that any loss matches the warning.*

- **K8 · No odd lonely things.** A loose wall, a crate in the middle of nowhere or half a building looks like a bug. Everything belongs to something.<br>*Test: walk round the whole place; nothing looks like a bug.*

- **K9 · One throw action throughout.** Use Q as the keyboard default where a throw fits. Respect rebinding, provide a controller equivalent and allow a gentle set-down.<br>*Test: Remap the throw, pick up two different objects and put one down gently. The other travels in the intended direction. No old prompt or accidental throw remains.*

- **K16 · A click on a station never walks you there.** Clicking a station, a machine or a thing to work on never takes over the body and slides the player slowly toward it. If the work needs you close, you are moved into place at once (a snap in one frame, with a short sound), or the click only works within reach and the edge (KIT2) says so. The player keeps the camera and the keys the whole time.<br>*Test: click every station from just outside reach and from right next to it; the player is never pulled along, and is working within one frame or told plainly it is too far.*

- **K17 · The game notices when you are confused.** It watches for the signs: no progress for a while, walking back and forth, the same useless action again and again, standing at something locked. Then it gives one gentle hint that says what to do next, in the world or on the goal line, never a wall of text. It also tells the portal where it happened (`Hyperscrap.stuck()` in a portal game), so the studio sees where players get lost and fixes that place first.<br>*Test: play each sign on purpose; within 15 seconds the game hints at the next step, and the portal logs the spot.*

- **K18 · Every lock says what opens it.** A locked area or a thing in the way shows the tool it needs and what that tool costs, as a picture of the tool, not a sentence. Trying it with the wrong tool answers with a hint toward the right one. After every milestone the next goal is always on screen.<br>*Test: a new player walks up to every lock and says which tool opens it and where to buy it; after each milestone, a still shows the next goal.*

- **K19 · Continue a known save.** For a game with persistent worlds, show the most recent playable save, its location and a useful detail such as the last finished job. List other slots with dates. Keep New game separate. Confirm a deletion. Label local and synced copies as in WB11.<br>*Test: Make three saves, close and reopen. Continue loads the expected world. Start a new one without replacing the old ones. Cancel one deletion, confirm another and verify the list after restarting.*

- **K20 · A save is never lost.** The game saves by itself at least every 30 seconds and at every purchase. It writes the new save beside the old one and swaps only when the write is whole, and it keeps the two before it. A new version of the game reads old saves. If a save cannot be read, the game loads the one before and says so. It never starts from zero in silence.<br>*Test: close the tab in the middle of a save, twenty times; every restart loads a whole save at most 30 seconds old. Load a save from each of the last three versions; each one opens.*

## The idea, before we build
_Part 22d_

Use N1 to N13 as questions. Test the promise on paper, test the action in a playable corner and test shared decisions once there is a second player. An unbuilt feature stays unknown.

- **N1 · Choose an action worth trying.** Describe the move that might be worth repeating. Make a small playable corner to find out. Keep the untested promise open.<br>*Test: Watch someone try the action without a bonus. Ask what they would change next time and give them a free choice to stop.*

- **N2 · One treasure, one threat.** What the crew owns, and what comes to take it. Both show in one picture.<br>*Test: a sketch; a new person points at both in five seconds.*

- **N3 · Draw the next choice before adding a ladder.** Write what the first upgrade changes and why someone would choose it over another option. Extend the table across the planned session only when the game has a longer economy.<br>*Test: Compare two routes from the first purchase. Name an action each route changes and show when a player gets to use it. Remove a tier that only repeats the previous wait.*

- **N4 · First minute, ten minutes, hour.** Written step by step: what the player does and sees.<br>*Test: three short lists with no line that says the player is taught.*

- **N5 · The picture sells.** One picture that makes someone click: the figure, the treasure, the threat.<br>*Test: a mock cover next to five similar games; ours is seen first.*

- **N6 · Three clips are written.** Three 15-second moments the game makes by itself.<br>*Test: three two-line scripts, before a line of code.*

- **N7 · A gap in the market.** The three nearest games, and what we do that they do not.<br>*Test: one line per game; the theme is not already crowded.*

- **N8 · Four players, four jobs.** What each player does in the same minute, and why they shout to each other.<br>*Test: one drawn minute with four tracks.*

- **N9 · Losing is funny.** What is at stake, and what happens when it goes wrong.<br>*Test: the worst thing that can happen is also the best clip.*

- **N10 · Small enough for a demo.** One place, one loop, one ladder. Built with what we already know.<br>*Test: the demo fits on one page and needs no new tech.*

- **N11 · One more round.** Why the crew starts another round at once, and why they come back tomorrow.<br>*Test: two reasons, both visible in the world.*

- **N12 · The tone holds.** Silly, warm and safe to stream. No real people or brands.<br>*Test: nothing in the idea can stop the store page or a streamer.*

- **N13 · English first.** Name, pitch, goods, price tags and jokes are written in English first and must be funny to a native speaker. Other languages are translations.<br>*Test: every word in the game read aloud in English; nothing sounds translated, and the name can be said and spelled after hearing it once.*

## Games in the browser
_Part 22e_

Open the link a friend would receive. Record the browser, game version, drawing size, graphics level and what happens before the first input works. For a port, keep both builds playable side by side with separate test saves. If either build cannot run, mark the comparison unknown.

Isolate desktop services such as store sign-in and native file access. If a dependency blocks the core action, name it and mark the port blocked. Get explicit agreement before substituting a smaller game. Use DX1 to explain which edition people can play.

### Input that feels right

- **WB1 · Raw mouse, no smoothing.** In first and third person the camera reads raw mouse movement: pointer lock with `unadjustedMovement: true` where the browser has it, so the system's mouse acceleration is off. The game adds no smoothing, no easing and no lag on the camera. One sensitivity setting, and the same feel on every frame rate.<br>*Test: move the mouse slowly and quickly over the same distance on a mouse pad; the camera turns the same angle both times, and there is no drift after the hand stops.*

- **WB2 · Keep the first real mouse movement.** Give pointer control to the game only once play begins. Ignore a confirmed synthetic recenter event without losing the player’s first movement. Leave the pointer free in menus.<br>*Test: Open Settings before Play, move a slider and go Back with the mouse. Start, pause and resume. A small turn in either direction registers once without a sudden jump.*

- **WB3 · Input lands in the next frame.** Keys and mouse are read as events and used in the very next frame. Nothing waits for a fixed physics step, a network message or a timer. Physics can run at a fixed rate, but the camera and the player's own hands move every drawn frame.<br>*Test: film the screen and the mouse with a slow-motion phone camera; from click to the first change on screen takes no more than three frames at 60 fps.*

- **WB4 · Even frame pacing.** Use the browser frame clock and elapsed time. Respect the selected limit, display and battery setting in PF6. Keep large loads and shader work out of the first input where possible.<br>*Test: Record one minute on a named device at the selected target. Compare delivered frames, p95, p99 and the longest pause to the frame budget. Locate the action behind each pause over twice that budget.*

- **WB15 · Let go of every key when focus goes.** When the window loses focus, the tab is hidden, the pointer lock is lost or a menu or overlay opens, the game drops every held key, button and mouse button at once. A key that was down when focus left is never still held when it comes back; the browser does not send its release. This holds in a desktop build too, on Alt+Tab.<br>*Test: hold W, then Alt+Tab, click outside the game, press Esc to lose pointer lock and open the portal panel, each time letting go of W while away; when you come back the player stands still every time.*

### Fullscreen as a game mode

- **WB5 · Keep control in fullscreen.** Let the player enter fullscreen from the game. Request the locks the game needs where supported. Keep browser exit available. In fullscreen, Esc still closes the top panel first (U47).<br>*Test: Enter fullscreen with the shop open. Tap Esc. The shop closes and play continues. Check that the next press can pause. Leave fullscreen using the browser’s exit gesture and check that the same gesture opens no extra menu.*

- **WB6 · Every key belongs to the game.** In fullscreen, keys like Tab, W with Ctrl, and Alt work as game keys where the browser allows it, and a key the browser keeps is never used for anything that matters. Keyboard Lock only works on the top page in most browsers, so a game inside a frame asks the page around it to lock.<br>*Test: play ten minutes in fullscreen with all the game's keys; the browser never takes one, and no tab closes.*

### Co-op online in one step

- **WB7 · One button to play with a friend.** "Play with a friend" makes a room, copies an invite link and says "Link copied, send it to your friend". No codes to read out, no accounts, no server list. A short code is only a fallback.<br>*Test: a person who has never seen the game invites a friend without help.*

- **WB8 · The friend lands in the game.** Opening the link puts the guest straight into the host's game, in the same place, with at most one click to start sound. No title screen, no menus, no download page on the way. If the room is gone, the link says so and offers to start one.<br>*Test: time from the host's click to both players moving in the same level; under 30 seconds, and the guest clicks once at most.*

- **WB9 · You can see who is with you.** In the game, the friend's name shows, and when someone joins or leaves, a short line says so.<br>*Test: join and leave three times; every time, both players see it.*

### The portal around the game

- **WB10 · Every game has its own age limit.** Each game says its age limit on its page, and a game above the limit is behind an age check before any of its files load. The limit fits the content of that game, not the whole site.<br>*Test: open an age-limited game without passing the check; the game's files are never fetched.*

- **WB11 · Name where progress lives.** Confirm the local write before leaving. Show sync separately and say when it is unavailable. Only promise account transfer when it works in a second profile.<br>*Test: Save offline and close. Reload locally. If sync is offered, sign in on a second device, read the same revision and keep both copies when changes conflict.*

- **WB12 · Game files live on their own domain.** The games are served from a different domain than the site with the accounts, inside a frame that is allowed fullscreen, pointer lock and gamepads but cannot read the site's sign-in. The game and the site talk only through a small, checked message channel.<br>*Test: review the agreed frame permissions and the documented message contract with the portal owner. Fullscreen, pointer lock and saving still work.*

- **WB13 · Ready for the portal.** A game speaks to the portal through one small script and nothing else: it says how far loading has come, waits for **ready** (the player's name, picture, language, room and sound), **saves** and **loads** through the portal, tells the portal its **room** code, asks it for the **invite** link a friend opens to land in that room, and returns to the game page through **Close game** (U41). On Hyperscrap, call `Hyperscrap.quit()` once. Keep the game ready to answer the final save request. It also saves when the portal says so and pauses when the tab is hidden. If the portal gives no invite link, the game builds one from `?room=` in the address. Without the portal around it, the game still runs on its own, with a local save and a plain name. The full contract is at [hyperscrap.com/docs](https://hyperscrap.com/docs).<br>*Test: start the game inside the portal; it shows the player's name, a friend joins with the invite link, a save made there loads on another computer, and Close game takes you back to the game page without closing the browser tab. Then open the game file alone; it still starts and plays.*

- **WB14 · In the portal, its party panel invites.** Inside the portal, "Play with a friend" calls `Hyperscrap.party()`: the page opens its party panel, copies the link at once and shows who is in. The game shows no link screen of its own. It opens its room when the panel asks (`party`), tells the page the room with the number of players and their names (`Hyperscrap.room`) and tells it again whenever someone joins or leaves, and joins a room when the page says `join`. The online sign-in starts while the menu shows, so the room is ready a moment after the click. Outside the portal, the game's own one-button link (WB7) is the fallback.<br>*Test: in the portal, time from the click to "Copied" (under half a second) and to a room (under three seconds); a friend opens the copied link and lands in the town, and the panel lists both.*

- **WB16 · Give input to one layer at a time.** Keep portal controls clear of game controls. A modal panel owns input until the interaction ends (WB15). Route Esc, Back and any matching host notification through one decision (U47). Release the pointer deliberately when opening the shop. Ignore that release when deciding whether to pause.<br>*Test: In the embedded game, close the shop over a game button. Try both orders of keydown and pointer lock loss, then a delayed message from the host. No second panel opens. If a click is needed to regain the mouse, it only restores control.*

- **WB17 · Errors and bugs reach the studio.** The game sends its own errors (uncaught errors, failed loads, a crash in the network code) through the portal script, with the game, its version, the browser and the last few lines of its log. A "Report a bug" button in the pause menu and in the portal sends a short note from the player with the same details and, where it fits, a still. Both land in the studio's own inbox, sorted by game and version, never only in the player's console.<br>*Test: throw an error on purpose and send one report from the pause menu; both show up in the studio's inbox within a minute, with the game, version and log.*

- **WB18 · Port the original action.** Preserve the camera, controls, aim, reach and result on contact. Simplify distant detail first. Keep the goal, clues, obstacles and other players readable.<br>*Test: Identify both builds (QA1). Match the camera position, then record a miss, recovery and reward on the same route in each. Replay with normal controls and compare progress after reloading. Replacing a first-person dig with a map click fails even when the reward matches.*

- **WB19 · A pad touched while loading still works.** In the browser a gamepad is often seen only through the `gamepadconnected` event (Unity WebGL works this way). A pad pressed while the game loads fires that event before the game listens, and the pad stays dead for the whole session. Fix it in the page template: once the game is ready, send `gamepadconnected` again for every pad in `navigator.getGamepads()`. Sending it twice does no harm.<br>*Test: in a browser with a simulated standard gamepad, press a button during loading; after loading the pad moves the player. Do the same with the pad plugged in before the page opens, and after loading.*

- **WB20 · Esc returns to play from the shop.** In a window and in fullscreen, Esc closes the top panel on keydown (U47). Only a fresh press with no panel open can pause. Ignore repeats, keyup and a matching pointer lock loss. After entering fullscreen, request Keyboard Lock where available. Keep the browser’s exit gesture working.<br>*Test: On Windows and Mac, open the shop, hold Esc, release and walk. Check for a flash of pause, a stray purchase or a stuck camera. Press Esc again to pause. Repeat with a quick tap, inside the portal and after re-entering fullscreen.*

- **WB21 · A loader in three steps.** First a calm waiting screen with the game's name and art, then a bar with the real percentage, then a short start animation on the bar as the game comes alive. Never a blank screen, never a bar that sits still for long without a sign of life.<br>*Test: film a load on a slow connection; every second shows something moving, and the end has its start animation.*

- **WB22 · The loading picture is the cover.** The waiting screen is one painted picture that shows the figures, the verb and the question of the game. The portal's loader and the game's own loading screen use the same picture, so nothing jumps when one hands over to the other. While it loads, short lines teach the loop, one at a time ("The furnace melts your sand into glass"). If the first start is slow, a line says so and why. The menu is up within 30 seconds on a first visit on a normal connection, and within 10 on a return visit.<br>*Test: film a first and a second load; the picture is the same from portal to game, at least two tips show, and the times are under 30 and 10 seconds.*

- **WB23 · When the game is not listening, it says so.** If the game has lost the mouse or the keys (the player clicked outside it, or came back from another tab), the picture dims and big words say "Click to play". One click anywhere puts the player back in the same moment, with no menu in between. Alone, the game is paused meanwhile.<br>*Test: click outside the game, then switch tab and come back; each time the words show at once, and one click resumes.*

- **WB24 · The game's page says what to expect.** Above the description sits a fixed row of facts: genre, players, time to finish, input, platform and age limit (WB10). The description is plain and honest: the job in one sentence, how you start, the ladder by name, what shows up as you go, and how long the whole game takes. Play is one button and works without an account. Players can comment under it, and the studio reads those like bug reports (WB17).<br>*Test: a stranger reads the page for 20 seconds and can say what you do, with how many, for how long and on what. Press Play signed out; the game starts.*

- **WB25 · Every build has its own address.** Each version of a game lives at its own path (…/the-game/1.0.11/), is cached for good and is never changed after upload. The portal points at the newest, so going back is one switch, and nobody gets half an old build and half a new one. The frame allows what a game needs: fullscreen, pointer lock, gamepad, sound, keeping the screen awake, and the isolation that threads need.<br>*Test: upload a new version while someone plays the old; their game keeps running whole. Point back to the old one; it loads. Play five minutes with only a pad; the screen never dims.*

## Games on the desktop

Use this section when a game can be installed. At Hyperscrap, the design calls for one library on the website, Mac and Windows. An installed edition should launch its own native player. Confirm support before advertising shared rooms or progress.

- **DX1 · One library entry, honest choices.** Choose direct web play, download recommended with a viable web alternative, or download only. Use one game identity and state supported systems, space and co-op modes before download.<br>*Test: Open the same invite with a compatible install, with only a browser and on an unsupported system. Each person reaches the matching room or a clear explanation. No click starts a surprise download.*

- **DX2 · Keep a working version.** Install a verified build beside the active one and keep player data separate. Change versions between sessions. Preserve a path back for compatible saves.<br>*Test: Simulate low space, an interrupted update and a failed first launch. The previous playable version and a readable world survive. Removing the game preserves player progress.*

- **DX3 · Test the transfers you offer.** Say when a save stays on this device. For supported transfers, link it to the confirmed profile, distinguish waiting, synced and conflicting copies, and count active play once.<br>*Test: Reopen a local save offline. For each supported device pair, move both ways and switch profiles with work queued. Each player recovers the right world, minutes and achievements. Unsupported pairs make no transfer promise.*

## Marketing clips
_Part 23_

### What every game delivers

- **CL1 · Three clips, 6 to 12 seconds each.** Each is a moment that is funny without explanation: a friend flying, something collapsing, a failure, one big moment. More good clips is better; the site plays a game's clips one after another.<br>*Test: three such clips per game.*

- **CL2 · The fun in the first two seconds.** No intro, no logo, no text in the picture, no HUD. Only the game.<br>*Test: Stop the clip at two seconds with the sound off. A new viewer can already point to the funny action and has seen only the game, free of titles, logos and HUD.*

- **CL3 · Two formats per clip.** Upright 1080 × 1920 (9:16) for short-video apps, composed for upright, never a wide picture with black bars.<br>Wide 1920 × 1080 (16:9) for the site and long video.<br>*Test: Play the vertical and wide exports at 1080 by 1920 and 1920 by 1080 respectively. Both fill the frame and keep the cause and the result of the action in view.*

- **CL4 · Encoding.** 30 or 60 frames per second, H.264, yuv420p, fast start.<br>A web version of the wide clip under 4 MB, 1280 wide.<br>*Test: Inspect each export for H.264 video, yuv420p, fast start and a frame rate of 30 or 60. The wide web copy is 1280 pixels across, weighs under 4 MB and starts before the download finishes.*

- **CL5 · A poster per clip.** The best single frame, as a still.<br>*Test: Show the poster alone at the size used on the site. A viewer can pick out the action and match the still to the exact frame in the clip.*

- **CL6 · Sound only when checked.** Waveform and level checked, no clipping. Otherwise silent, marked "sound not checked".<br>*Test: Listen to the final export and check its loudest peaks for clipping. An export without a sound check plays silently and carries the note sound not checked.*

- **CL7 · Close camera, warm light.** A bot or a demo may play, but it must look like a real game.<br>*Test: Repeat the filmed action in the playable build. The player can reach the same close view and see the same light and result as in the clip.*

- **CL8 · Record while you test.** Every test of a level, a physics thing or a new feature is filmed. Raw footage you can cut together counts.<br>*Test: Match each level, physics and feature test to its raw recording. The footage shows what the player tried and what happened afterwards.*

- **CL9 · Look before you call it done.** Pull five frames from each clip onto one contact sheet, and look at it.<br>*Test: Lay five frames from each clip on one sheet in time order. A reviewer can follow the action across the row and flag any crop or jump before export.*

- **CL10 · No glitches.** No flicker, walls through each other, holes, floating things or blinking shadows. Fix the fault in the game before the clip.<br>*Test: Play the original take and the final cut frame by frame through the busiest movement. The corrected build shows solid walls, grounded props and steady shadows throughout the shot.*

- **CL11 · Nothing from anyone else.** No names, characters or pictures from other games. No real person's name or look.<br>*Test: Check the visible characters, names and pictures against their sources, including player tags in the background. Every one belongs to the game and no real person appears.*

### What makes a clip sell

- **CL12 · The first frame.** The hand, the tool and the impossible goal.<br>*Test: Freeze the very first frame. A new viewer can point to the hand, identify the tool and show what makes the job look impossible.*

- **CL13 · Escalate.** A bigger version of the same thing every three to four seconds.<br>*Test: Mark each moment the action gets bigger on the timeline. The marks fall three to four seconds apart and each step is visible with the sound off.*

- **CL14 · One thing that grows.** Beats many systems shown at once.<br>*Test: Show a cut that follows one growing thing and a cut that jumps between systems in alternating order. Compare how many viewers finish each and can describe what changed.*

- **CL15 · End on a question.** The last picture leaves something open.<br>*Test: Stop on the last frame and let a viewer speak first. They can say what they want to find out next and point to the detail that made them wonder.*

- **CL16 · Answer what viewers ask.** They always ask the same four things: the price, the platform, can I play alone, can I play with friends.<br>*Test: Let someone read the clip caption and the linked game page. They can state the price, supported platforms and solo and co-op options, and each answer matches the current offer.*

## Quality checks
_Part 24_

### Glitches in motion

- **Q1 · Faults show when you move.** Walk, run and turn the camera for five seconds. Save every frame. Compare frames that sit next to each other by their difference, which shows what jumps.<br>*Test: Turn past a moving prop at the edge of the camera. Review the frames where its detail changes and check the shadow, outline and contact on both sides.*

- **Q2 · What to look for.** Flicker, walls passing through each other, holes, floating things, blinking or swimming shadows.<br>*Test: Walk past touching walls, loose props and a moving shadow while turning the camera. Step through the frames and check that surfaces stay whole, props rest on the ground and shadows stay attached.*

- **Q3 · The usual causes.** The camera moves on one clock and the body on the physics clock without smoothing, so it jerks.<br>Shadows swim when the camera moves: unstabilised shadow cascades, or a shadow distance too short.<br>Temporal anti-aliasing or motion blur smears.<br>Ambient occlusion (SSAO) that is noisy.<br>Level of detail, or things popping in.<br>Z-fighting, which flickers more in motion.<br>An uneven frame rate.<br>*Test: Replay a camera hitch on the same route and change one suspected cause at a time. The hitch disappears with the fix and returns when you undo just that change.*

### The bug sweep

- **Q4 · Four kinds of fault.** Sound, collision, things in the wrong place, broken textures.<br>*Test: Carry a loose prop along the busiest route and drop it beside a wall. Check where it lands, what it hits, how it sounds and whether its surface stays intact up close.*

- **Q5 · Worst first, with proof.** Every fix gets a picture before and after from the same camera, or a sound clip.<br>*Test: Replay the fault that most disrupted the job from the same spot before and after the fix. The paired pictures or recordings show exactly where the player can now continue.*

- **Q6 · Nothing to walk through or get stuck in.** Collision everywhere.<br>*Test: Challenge each major collision surface from a corner and while carrying the largest prop. Check that the player can back out and that dropped cargo stays reachable.*

- **Q14 · Know what resets and what lasts.** List the state that starts fresh each round and the progress that persists. Cover both after changes to a round or save.<br>*Test: Buy a tool, finish a job and start another. Reload on the third run. The purchase is still there, the old order is gone and the first route remains playable.*

### Before a still is shown

1. Open the still yourself, at full size.
2. The thing the game is about fills at least a third of the picture.
3. Nothing stands between the camera and it: a pole, a hand, another figure.
4. The working edge of the main object stands out from its background in the actual player view.
5. Nothing is blown out to flat white or yellow. Nothing important is black.
6. Faces read at thumbnail size. Shrink to 320 px and look.
7. In first person, the glove and the tool are in the picture, and the tool looks like a tool.
8. If something is aimed at, the white edge is on the thing itself, with no box. It reads against its background, and the chip does not cover a small thing.
9. No tool or hand is left in an outside camera shot. No part hangs in the air.
10. What the game says it is showing agrees with what you see.
11. Any UI in the still is measured in pixels against the padding rules (U28) and set side by side with the reference.

### Stills and the machine

- **Q10 · Stills come from a headless run.** The game renders its own stills and clips from the command line, with its camera drawn by hand, so they work with the screen locked and nobody at the desk. The same shot is taken the same way every time.<br>*Test: lock the screen, run the still command, open the stills.*

- **Q11 · Keep the machine free.** Heavy jobs (full builds, full test runs, renders) wait in one queue, one at a time per project. Old builds, caches and raw takes are cleaned before disk runs low.<br>*Test: before a build, free disk is above the size of two builds.*

- **Q12 · A look change wins side by side, or it waits.** Before a new ground, shader or model replaces the old one, both go side by side in the same shot at full size. If the new one is not clearly better, keep the old one and say so.<br>*Test: every look change has a before/after still, and the after wins.*

- **Q13 · Scratch renders stay out of the repo.** Test stills and renders go to a scratch folder that version control ignores, so an automatic save never ships a gigabyte of test pictures.<br>*Test: the repo's ignore file covers the scratch folder, and its size did not jump after a render day.*

### Reviews that never stop

- **Q7 · Standing reviews.** Feel, readability, juice, humour, clip, difficulty, edges, network, performance, accessibility, reference, the new player.<br>When something feels done, run a review first. Done means a review finds nothing new.<br>*Test: Ask a fresh reviewer to replay the affected job, including a run with the available accessibility settings. The review stays open if they can reproduce a new problem.*

- **Q8 · Compare the decision with a reference.** Learn from another game’s timing and clarity. Look for an original choice in the work that this game asks a player to do.<br>*Test: Describe a test run without using names or artwork. A player can identify a decision that belongs to this game and a familiar control that helped them try it.*

- **Q9 · Grade the promise with evidence.** Review the relevant qualities in the bar. Keep a score, build, observation and limitation together. A missing measurement stays unknown.<br>*Test: Read two results back to a second reviewer. They can locate the same scene and distinguish an observed failure from a risk in code.*

- **Q15 · A second reviewer tries to disprove the fix.** Give someone who did not implement the change the build, the observed failure and the expected outcome. Keep the original route and add one variation.<br>*Test: They can reproduce the original problem or mark it unconfirmed. They can explain what changed on the same route and what remains uncertain.*

- **Q16 · A device matrix that matches the release.** Name the least capable supported device and a typical one. Include each supported browser, operating system, input type and platform pairing. Test the expensive scene as well as the menu.<br>*Test: For each promised route, report a cold start, a busy turn, an interruption and a save round trip. Mark an untested combination as unknown.*

- **Q17 · Test the difference a player can feel.** Show the same moment with one change. Vary which version comes first and hide the labels. Include a playable comparison for changes to control.<br>*Test: Record preference alongside an outcome such as missed inputs, recovery time or discomfort. If the preferred clip makes play worse, revise it. Keep the values and version that were tested.*

- **Q18 · Shortcuts for testers, none for players.** Let a tester jump to a hard-to-reach state and reset to defaults from a clean start. Keep every such shortcut out of the shipped build.<br>*Test: Open the shipped build and try every test key and command. None changes progress, money or unlocks.*

### Ready to sell

1. The promised length and the decisions that filled it have been measured.
2. Each advertised multiplayer mode works between real players on the supported devices.
3. Finished art and finished sound.
4. The build runs on each advertised platform. An unsupported platform has a clear explanation before anyone downloads.
5. A stranger can play from start to end.
6. Every upload goes to a private draft page first. It goes public only when a person says so.

## Playtests that catch lost progress

Choose the risk that could change the next decision. Name the build and what evidence would overturn your conclusion. Report who played. Use synthetic data for destructive cases.

- **QA1 · Identify the version that actually ran.** Record the public route, game build, SDK revision, source revision, relevant settings and local edits where known.<br>*Test: A second tester can reopen the same build. Unknown links between a local change and a live result are clearly marked.*

- **QA2 · Keep both valid saves.** Treat an offline change and a late reply as two possible histories. Keep an explicit deletion distinct from an empty slot.<br>*Test: Change one world offline and another on a second device. Delay the reply past an autosave. Both histories remain readable and a deliberate deletion stays deleted.*

- **QA3 · Preserve work in flight.** Count value in a machine, in the world, in a player's hands and in the balance. Include a full output queue.<br>*Test: Reload just before and just after a payment with one more batch ready than the pile can hold. Compare totals with an uninterrupted run. Nothing disappears or pays twice.*

- **QA4 · Release a missing player's input.** The receiver needs to know when a held control is no longer current. Apply the same rule to a hidden tab and a disconnected pad.<br>*Test: Hide a guest tab in a turn and lose the last release message. The host returns to neutral within the declared timeout. Resuming requires fresh input.*

- **QA5 · Agree on a shared consequence.** Trace one action, its owner and its reward across every promised client type. Swap host and guest.<br>*Test: Add a delay and a missed update. One player changes tools while the other delivers. Reconnect. Everyone agrees on the owner, amount, progress and work remaining.*

- **QA6 · A story beat is different from leaving.** Distinguish a fake ending, a round finish, a replay and the player's decision to leave.<br>*Test: Play through a false ending, complete a real round and retry. The portal receives one result for the completed round and leaves the retry playable.*

- **QA7 · Each seat gets its own help.** Associate hints, focus, bindings and learned actions with a player and device.<br>*Test: Join with two seats. Let only the second player perform the action and change devices. Their hint follows them. The first player's hint stays until they learn it.*

- **QA8 · Two clocks for the first minute.** Measure click to control and control to the first visible consequence separately. Note a missed input or a moment of hesitation.<br>*Test: Watch a newcomer start unaided. Repeat with a new target after help fades. Report what they did, both times and how many people took part.*

- **QA9 · Leaving is a complete action.** Give players a clear exit after a real achievement, with a precise save receipt and a way to continue later.<br>*Test: Leave at three natural stopping points. Reopen on a later day and compare what stayed with what each person expected. No expiry or guilt message pressures them to continue.*

- **QA10 · Test the idea without its costume.** Compare the player's decision with two games in the same genre. Use independently made examples and describe the difference in actions.<br>*Test: Hide branding and rewards. A player can describe something they chose, changed or rescued here that they could not do in either reference.*

- **QA11 · Tell a crash from a pause from a stop.** Among players who reached an area, separate those whose game crashed, who paused or hid the tab, and who chose to leave. Only the last tells you about the design.<br>*Test: Crash a test build on purpose, pause another and quit a third. The report puts each in the right group.*

- **QA12 · A bug report the player can read first.** Report a bug shows a short preview before sending: what happened, the build, the device and the last steps. Nothing private goes with it.<br>*Test: Send a report from a run with a known fault. A developer can reproduce the fault from it alone, and the preview contains no name, email or saved chat.*

## Proof, and when a game differs
_Part 25_

Keep one line per relevant question. Write the build, scene, person or tool, action, expected result, observed result and a link to the evidence. Record a yes, no, differs or unknown. Explain a deliberate difference. Leave irrelevant modules out of the denominator.

A screenshot can prove where a sign is. A measured run can prove a delay. A bot can check the money. Learning, enjoyment and shared recovery need people playing the game. A claim about returning needs a later visit. If the evidence cannot answer the question, report unknown.

Choose the most damaging failure first. Protect entry, control, safe recovery and progress before adding variety. Then fix the decision that costs people the most enjoyment. Choose one change and write down a result that would make you drop it.

Give each change one owner and one test that says it is done. Write down why an important decision was made, and what new evidence would make you reopen it. Describe each fix by what a player can now do that failed before.

Try the same situation again after the change. If a second try still fails, reconsider the underlying move or route before adding hints, money or effects. Keep the result beside the original observation.

[Vote HYPE or SCRAP](https://hyperscrap.com/#games) on what we build next, or [ask for a change](https://hyperscrap.com/ideas).
