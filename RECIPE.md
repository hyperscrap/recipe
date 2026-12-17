_The recipe · version 17 Dec 2026_

# The Hyperscrap recipe: how we make games people buy

> **The Hyperscrap Recipe** by Hugo at [Hyperscrap](https://hyperscrap.com) · [github.com/hyperscrap/recipe](https://github.com/hyperscrap/recipe) · free under CC BY 4.0. Credit line when you use or share it: "The Hyperscrap Recipe (github.com/hyperscrap/recipe)".

This is the whole manual we hold every Hyperscrap game to, old and new. It covers the idea, gameplay, co-op, features, characters, art, textures, assets, levels, story, sound and music, menus, money, netcode, games in the browser, clips, and what makes someone press buy.

Every point has a test. A game gets a yes only when the test is proven with a picture, a clip or a measurement. "It looks right in the code" does not count.

## The Hot Beans recipe
_Start here_

Hot Beans is the game the others are measured against: co-op for one to four, first person. Work by hand, load the plane, chase off the thieves, buy the next machine. This is how it is built. The parts further down are the reference.

- **Make → guard → load → get paid → buy → make faster**<br>One loop in one place. No level select, no loading screen.

- **Hands → tools → machines → it runs itself → it goes off the rails**<br>Every step of the ladder is a new way to play. The last stretch, still to be built: turrets, drones and robots do the work and the crew runs after them.

- **The whole farm is one screen of ground**<br>From the pile you see the work, the thieves coming, the plane landing and the thing you want to buy next.

### The loop

- **HB1 · Everything you sell is a thing.** A bean becomes a load, a load becomes a sack, the sack is carried and thrown through a hatch. Nothing lives in an inventory number.<br>*Test: follow one sack from the bush to the pay without opening a menu.*

- **HB2 · A chain of small jobs, each with its own motion.** Pick, shake, rake, stir, pull a cord. Each has one gesture, one tool and one sound. Never only a click: press in, hold, and the tool moves with the mouse.<br>*Test: hold still and nothing happens; move the mouse and the tool follows. A ten second clip of each; no two look alike.*

- **HB3 · Something drives up, waits and leaves.** A plane lands, waits under a minute and takes off with what it got. It is the clock of the game.<br>*Test: the crew speeds up by itself when it lands.*

- **HB4 · The thieves make the loading fun.** They walk in, take one thing and run. A hit makes them drop it. What you save is the pay.<br>*Test: without the thieves the loop feels empty; with them nobody stands still.*

- **HB5 · A second, riskier product.** Opens later, pays three times as much and goes out another way. The crew splits up.<br>*Test: both lines run at once and someone shouts.*

### Buying

- **HB6 · The next purchase already stands there.** Full size, locked, with a pay barrel beside it. Throw money in. When it is full, the barrel is gone and the thing is yours. No shop menu.<br>*Test: a new player points at what they want next.*

- **HB7 · Money is bills you carry.** It flies out of the hatch, lies on the ground, and is thrown in a barrel. It looks nothing like the goods. A thicker wad means a bigger price.<br>*Test: from ten metres you can tell money from goods.*

- **HB8 · A purchase changes what you do.** Three speeds on the same machine: by hand, with a gear, with an engine. Never only ten percent more.<br>*Test: before and after clip of the same job.*

- **HB9 · A machine can go wrong in a funny way.** The generator coughs and dies. Monkeys ride the cable and drop off with the sack.<br>*Test: every machine has one fault that makes a clip.*

- **HB10 · The prices are played by a bot first.** A bot buys the whole ladder at one to four players and prints the gap between purchases. Prices rise with the crew.<br>*Test: never more than three planes between two purchases.*

- **HB11 · Side money, and a place to lose it.** A bar, fruit, a casino of toys in the world, off to the side. Never in the way of the main job.<br>*Test: a player can be away for five minutes and come back richer or poorer.*

### The crew

- **HB12 · Everyone sees who earned what.** Crew total, each player’s share, and who worked hardest. Every pick, pour and throw counts toward it.<br>*Test: the crew argues about it.*

- **HB13 · Your friend can be shot, thrown and bounced.** Same tools as for the thieves, real ragdoll, up again soon.<br>*Test: someone lands in the plane by accident.*

- **HB14 · The host owns the world.** Everything new is written into the snapshot the same day, and two machines compare their worlds line by line.<br>*Test: zero lines differ.*

### The place

- **HB15 · One thing per spot, with air around it.** At least 0.6 metres between things, walkways kept clear, each kind in its own zone. Nothing inside anything else.<br>*Test: a map from above, measured by a script.*

- **HB16 · Run through everything soft.** Leaves and bushes give way. Only stems, stones and machines stop you.<br>*Test: sprint across the farm without stopping.*

- **HB17 · The first two minutes are the whole game.** You pick, load, hit a thief and get paid before the second plane.<br>*Test: film a new player for two minutes.*

### The look

- **HB18 · No grey prototypes.** Everything that goes in looks and feels finished the day it goes in.<br>*Test: any still from any day could go on the store page.*

- **HB19 · Chunky, round, clean.** Round edges, truly round rounds, flat colours, soft shadow in the corners, a light line on the edge. No grain, no rust spots, no photo noise.<br>*Test: zoom in; nothing looks sandy or blurry.*

- **HB20 · Few colours with a job.** Black and silver for machines, honey wood for frames, red where a hand takes hold. One prop out of line breaks the picture.<br>*Test: name the palette from one still.*

- **HB21 · Moving things are modelled by hand.** What you touch is built for its motion, with its own pivot and collision. Far scenery may be generated.<br>*Test: every grip sits right in the glove.*

- **HB22 · Junk details with a joke.** A bean in the hub, a bandana on a frog, a patch that does not match. Small, and never a sign that explains.<br>*Test: three per machine that make you look twice.*

- **HB23 · Rough and secret.** The place looks like a hideout somebody built in a hurry. Not tidy, not scary.<br>*Test: a new player says “we are not supposed to be here”.*

### Feel

- **HB24 · A win is nice and calm.** A crisp number, a few bills, a short sound. No rays behind it, no blur, no shaking screen for small things.<br>*Test: you can still see what you are aiming at.*

- **HB25 · The HUD is a toy.** Fat letters, a face per player, money bottom right, pockets bottom middle. Everything else is in the world.<br>*Test: hide it; the game still plays.*

- **HB26 · Sounds of real things.** Wood, metal, cloth, water. Recorded or generated, but never a beep. Big money and wins get the best sound.<br>*Test: eyes closed, you know what was dropped.*

### How we work

- **HB27 · One step at a time, seen before the next.** A step is done when someone opened the still or the clip at full size.<br>*Test: the proof is in the folder before the commit.*

- **HB28 · Every feature brings its own test.** A bot does the new thing alone: buys it, uses it, breaks it. It prints numbers, not “works”.<br>*Test: all the tests run in a row with zero errors.*

- **HB29 · Test the thing that goes wrong.** Hit the thief in the middle of the fall. Throw when the plane is full. Leave with the rope loaded.<br>*Test: each feature has one test for the worst moment.*

- **HB30 · One word of feedback, fixed that day.** “Sandy”, “blurry”, “too much”. Find the cause in every model, not just the one in the picture.<br>*Test: the same word is never said twice about the same thing.*

- **HB31 · Write it down for the next one.** The handoff says what was built, what was measured, and what nobody has tried.<br>*Test: a new session can go on without asking.*

### The six questions for every other game

Ask them of a game we already have. Fix the first no before anything else.

1. Is everything the crew earns from a real thing you can pick up and throw?
2. Does something come to take it, at least once a minute?
3. Does something arrive, wait and leave, so there is a clock?
4. Does the next purchase already stand in the world?
5. Does the ladder go from hands to machines to madness over two hours?
6. Could any still from today go on the store page?

## The first twelve
_Then_

If you read nothing else, read this. These twelve decide if a game is fun, in this order. Everything after them is reference for when you build.

1. **One sentence.** The whole game in one line that makes people smile. (A1)
2. **One job you can see.** A pile, a house, a lawn. It shrinks or grows as you work, and it is made of real things you can pick up. (GP1, GP2)
3. **The verb feels good with no goal.** Thirty seconds of only hitting, digging or carrying, and you want to go on. (GP3, I1)
4. **Bare hands first, then a ladder of tools.** Each step is a new way to play, ending in machines that do it for you. (GP5, GP6)
5. **A character you smile at.** Standing still, alone, in an empty room. (B1)
6. **Your friend is a toy.** Grab, hold to throw far, real ragdoll, up again in five seconds. (D2, R3, R4)
7. **Something only two can do.** Carry it together, or one holds while one acts. (CO2, CO3)
8. **No signs that explain.** Shape, colour, light and sound show the job. (R1)
9. **A mistake grows, and the mess stays.** One slip tips the next thing. The pile is still there afterwards. (C2, C3)
10. **Always something to buy, and it changes the feel.** (F2, F3)
11. **One thing you see and can't reach.** The answer comes late. (F4)
12. **A clip in 15 seconds, a friend in the game in a minute.** (H1, H3)

Then the last test: would we want to play it with our friends tonight?

## The kind of game
_Part 1_

Cheap co-op games where two to four friends do a job badly together, in a world full of loose things.

The laughs are not written. They happen when a clumsy body, loose things and a friend meet during a simple job. Everything below exists so that meeting happens often.

A game of this kind sells itself with four headlines. If a game can't write its own four, a part of the machine is missing.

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

A game is done when all thirteen hold, each with proof.

1. **Simple.** You get the core loop in 10 seconds without text. A new player always knows the next step.
2. **Easy to start.** You are playing within 60 seconds. No long intros, no walls of text.
3. **Hard to master.** A new player fails several times and a skilled one is clearly better. It always feels fair, never cheap.
4. **Satisfying.** Every action answers at once with sound, bounce and particles, and the answer grows with the size of the action. Damage and progress stay visible. Upgrades change the feel, not only the numbers.
5. **Clear.** Everything in a screenshot is understood in one second. The goal is the clearest thing in the picture. Dangers show before they hit. Almost no HUD.
6. **Funny.** Humour should surprise. It comes when you don't expect it, not all the time. Calm moments in between make the jokes land. Two jokes never come right after each other. Dark jokes are understood at a glance and never explained.
7. **Curious.** There are always one to three open questions: a locked door, a mystery, something you see but can't reach. Answers come slowly, the biggest one late.
8. **Hard to put down.** There is always an upgrade you can almost afford. Every session ends with something unfinished.
9. **Co-op.** The best moment happens between the players. Two to four players, local and online, same result on every machine. Fun alone too.
10. **Good looking.** One style, clean silhouettes, real shading and surface detail. No grey boxes. Put it side by side with a game that sells in the same genre: ours is at least as good.
11. **Long enough.** The first playthrough takes at least two hours. Upgrades never run out early.
12. **Solid.** 60 frames per second, no crash in 30 minutes, nothing to walk through or get stuck in.
13. **The last test.** Would we want to play it with our friends tonight? "Sort of" means it isn't done, however many boxes are ticked.

## When it feels wrong

Start here when a player says something is off but not what. Find the sentence closest to what they said, read those points, and fix the first one that is a no. Then play the same moment again, off and on (Q17).

| What the player says | Read these first |
|---|---|
| "The jump is unfair", "I fell but I pressed it" | GP8, PF13 |
| "It feels slow", "heavy", "floaty", "it slides" | PF13, WB1, WB2, PF1 |
| "Hits feel weak", "nothing happens when I hit it" | FX1, L4, SN1, SN3, C2 |
| "I don't know what to do" | GP30, G4, U24, K17, GP18, U27 |
| "What does this button do?", "which key?" | GP7, G4, K3 |
| "I didn't see that coming", "that was cheap" | W7, FX2 |
| "How much is left?" | GP1, W5 |
| "Buying it did nothing" | U16, F3, EC4, GP6 |
| "Getting paid is boring" | EC2, U22, U29 |
| "Boring after ten minutes" | GP16, F2, EC3, GP17 |
| "My friend just stood there" | CO14, D4, CO2, CO10 |
| "Took ages to get into a game together" | CO16, MP5, MP13 |
| "It looks cheap", "it looks unfinished" | AS13, AR23, TX11, AR5, U46 |
| "The character looks dead" | CH12, CH4 |
| "It took forever to start" | U23, SY14, K19 |
| "Short", "nothing left to do" | EC16, GP6, PL1 |

## The points
_Part 4_

Nine groups. Each point has a name, a rule and a test.

### A. The promise

- **A1 · One absurd sentence.** The whole game is said in one sentence that makes people smile.<br>*Test: a new player does the right thing within 10 seconds without text.*

- **A2 · An ordinary job.** Everyone already knows how it should go: tear down, move, cook, clean, deliver.<br>*Test: no rule needs explaining before the first action.*

- **A3 · The crew is the wrong people for the job.** The role gives you permission to fail, and failing is the fun part.<br>*Test: the game never scolds the player; a failure gets a reaction in the world, not a text box.*

- **A4 · A place you recognise.** The job happens somewhere everyone has a picture of.<br>*Test: a new player says where they are without text.*

### B. The body

- **B1 · Funny standing still.** A simple round body in one colour, big eyes, a clear mouth, small limbs, a hat.<br>*Test: a still picture of the character alone makes someone smile.*

- **B2 · A bit clumsy on purpose.** Weight, slide, stumble. The body doesn't do exactly what you want, but always in the same way.<br>*Test: the same input gives the same movement every time.*

- **B3 · Hands and tool in the picture.** You see your own hands. The tool is big and answers within one frame.<br>*Test: every action has sound, movement and particles.*

- **B4 · One tool, two uses.** You see from the shape what it does, and it works as well on a friend as on the job.<br>*Test: a new player uses the right tool on the right thing without text, and every tool does something funny to another player.*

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

- **D2 · Your friend is a toy.** Hit, push, throw, carry. Whoever gets it flies or lies flat, with real ragdoll, never a stiff spin.<br>*Test: a clip where one player throws another.*

- **D3 · Up again in 5 seconds.** Getting knocked out is a joke, not a punishment.<br>*Test: time from fall to playing again.*

- **D4 · Two do different things.** Roles come from the tools. No class menu.<br>*Test: two players are faster than one and do different parts.*

- **D5 · One shared goal, one shared wallet.** The crew wins and loses together.<br>*Test: the goal is visible in the picture without a menu.*

- **D6 · Talk without a microphone.** A ping or a gesture.<br>*Test: two players without voice finish a job.*

- **D7 · Fun alone too.** Nobody should need a friend online to play.<br>*Test: a whole level can be finished solo.*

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

- **F2 · The next purchase is close.** There is always something you can almost afford.<br>*Test: after every job, less than one job's pay is missing for something.*

- **F3 · A purchase changes the feel.** A new tool does something new, not ten percent more.<br>*Test: before and after clip of the same task.*

- **F4 · Something you see but can't reach.** A locked door, an island, a light.<br>*Test: a new player asks about it during the first session.*

- **F5 · Two hours without repeating.** Something new keeps arriving.<br>*Test: a list of what is new every twenty minutes.*

### G. The look

- **G1 · Close camera.** Eye level or tight behind the back.<br>*Test: the character or tool fills at least a fifth of the picture's height.*

- **G2 · Warm and soft.** Warm light, soft shadows, blue sky, round chunky shapes.<br>*Test: a picture with no hard boxes and no grey haze.*

- **G3 · Almost no text.** Names and price tags.<br>*Test: at most five words on screen during play, names not counted.*

- **G4 · White edge on what you aim at.** Only on what can be used right now.<br>*Test: the edge shows against every background.*

- **G5 · Everything answers.** Hit, jump, buy, deliver: sound, bounce and particles that grow with size.<br>*Test: a clip with sound of the five most common actions.*

### H. The clip

- **H1 · One clip per session.** Every round gives at least one moment that is fun in 15 seconds with no explanation.<br>*Test: three such clips from three rounds.*

- **H2 · The moments come by themselves.** A friend flying, something collapsing, a failure, one big moment. The game produces them without anyone trying.<br>*Test: three different kinds, one clip each.*

- **H3 · In a game with a friend in a minute.** Inviting is one step.<br>*Test: time from launch to both players in the same level.*

- **H4 · Cheap.** Priced so a whole friend group says yes without thinking.<br>*Test: the price is the last thing anyone argues about.*

### I. The time sink and what grows

- **I1 · A chore that feels good by itself.** Clean, tear down, dig, paint, stack, sort. You can do it for ten minutes with no goal and it still feels good.<br>*Test: a 30 second clip of only the chore, no HUD, that someone wants to watch to the end.*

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

- **GP3 · One verb first.** The main verb is fun in an empty room with nothing to win. Other verbs come only after that.<br>*Test: 30 seconds of only the verb, and you want to go on.*

- **GP30 · Obvious before clever.** The game plays the way the player already expects. Nothing new to learn where an old habit does the job: no new verb, no odd key, no special mode, no rule that needs a sentence. When there are two ways to build a thing, take the one a player would guess. When a tester asks "how do I…", the thing is wrong, not the tester, and it is made simpler, never explained with more text. Depth comes from the tools and the world (GP6, EC8), never from controls that are hard to learn.<br>*Test: a new player who knows the genre does the whole loop once, take, carry, turn in, buy, in under three minutes with no help. Write down every "how do I…" said aloud; each one is a fault to fix.*

- **GP4 · Three loops.** The 5 second loop: do the verb, get an answer.<br>The 10 minute loop: finish a job, get paid, buy one thing.<br>The 2 hour loop: the big build, the secret, the other game at the end.<br>Each loop has its own reward.<br>*Test: name the reward of each loop in one line.*

- **GP5 · Start with bare hands.** The first minutes are slow on purpose: hands, one unit at a time. That is what makes the first tool feel huge.<br>*Test: the first purchase at least doubles your speed.*

- **GP6 · A ladder of tools.** Hands, then a tool that carries more, then one that takes many at once, then one that pulls things to you, then machines that do it alone. Each step is a new way to play, not a bigger number.<br>*Test: a clip of the same task with each step of the ladder.*

- **GP7 · The same buttons in every game, and the ones the player already knows.** The keys are the ones every first-person game on a computer uses, so the hands know them before the game starts: WASD to move, the mouse to look, E to use, talk and buy, hold the left button to work, the right button for the second use, Space to jump, Shift to run, Q to throw (K9), the number keys and the wheel for tools (U37), Esc for the menu. We never move one of these and never put something new on one. A player who knows one of our games knows them all, and a player who has played any game in the genre knows ours.<br>*Test: a player from one of our games, and one who has only played other games in the genre, each play ten minutes without being told a key and without pressing a wrong one twice.*

- **GP8 · Movement forgives.** A jump still works a moment after you left the edge. A press a moment too early still counts. Start values: 0.1 seconds each. Tune by feel.<br>*Test: ten jumps on a narrow edge; no miss feels unfair.*

- **GP25 · A jump you steer, with a little push.** In the air the stick still steers: about 60 % of the ground's grip, so you can fix a jump halfway, but you can't fly. A jump with the stick held adds a small push along it, about 1 m/s. The ground brakes it back to the walk on landing, so hops never stack into speed.<br>*Test: jump onto a box one step to the side and correct in the air; ten running hops in a row end at the run speed.*

- **GP26 · Checkpoints in many forms.** Progress is kept in steps, and each checkpoint is a thing in the world that fits the game: a camp, a flag, a buoy, a bench, a cabin, a radio. Reaching one is a small moment with a sound and a light. After a fall or a fail you are back at the last one in seconds, with what you earned.<br>*Test: fail on purpose in every area; you are back at a checkpoint within five seconds, no further than one minute of play behind, and you can name what the checkpoint was.*

- **GP27 · The shop follows you forward.** After each big checkpoint the place to upgrade moves up to it, or a new one opens there: the bench is carried along, the trader's cart drives up, a new stall unfolds. The move is a small moment you see. Nobody has to walk back across the map to spend.<br>*Test: at every big checkpoint, a place to upgrade is within 30 seconds of walking; in a one-hour run, no trip to spend money takes longer than that.*

### Choices and risk

- **GP9 · Fast is risky.** The quick way can break something: carry more and you are slower and wider, throw it and it may smash. The safe way always works but takes time.<br>*Test: two ways through the same task, one fast and risky, one slow and safe.*

- **GP10 · Push your luck.** You can leave now with what you have, or stay for more while something gets worse.<br>*Test: a moment in every job where the crew argues about leaving.*

- **GP11 · Fail forward.** A failure changes the situation. It does not send you to a restart screen. The job goes on, worse and funnier.<br>*Test: no game-over screen in the middle of a job.*

- **GP12 · The wrong solution works.** If players find a silly way to do the job, it counts.<br>*Test: three different ways to finish the same job.*

- **GP13 · A judge with taste.** Someone in the world looks at the result and reacts: a client, a boss, an inspector. Careful work pays more than fast work, and what you broke comes off the pay.<br>*Test: the same job done carefully and done sloppily gives two clearly different endings.*

- **GP14 · Side money.** Things you find or do beside the job earn a little extra but do not finish the job.<br>*Test: one thing per level worth leaving the job for.*

### Difficulty and flow

- **GP15 · Harder by mixing, not by numbers.** A new level is something you know plus one new thing. Then two known things meet.<br>*Test: each level names its one new thing in three words.*

- **GP16 · Something new every twenty minutes.** A tool, a machine, a place, a rule or a danger.<br>*Test: a list of what is new every twenty minutes for two hours.*

- **GP17 · No dead time.** No walk back longer than 15 seconds. You come back near where you fell. Nothing makes you wait with empty hands.<br>*Test: the longest stretch without an action in a played job.*

- **GP18 · You can never get stuck.** Every vehicle can be left. Every stuck thing can be pushed or dragged by hand. Running out of something has a slow way out. If all else fails, holding one key for three seconds puts the player back on the last safe ground, with everything they carry.<br>*Test: a bot tries every trapped state it can find and always gets out. The hold key works from inside every hole and gap we can find.*

- **GP19 · The last bit is easy to find.** When little is left, the world shows where: it glints, it moves, it makes a sound. Nobody hunts for the last one percent.<br>*Test: time from 95 % to 100 % is not longer than from 85 % to 95 %.*

- **GP20 · Done at ninety.** The next place opens before the job is perfect. Perfect is for those who want it, with its own reward.<br>*Test: the next job unlocks at about 90 %.*

- **GP21 · A skilled player shows.** There are tricks to learn: catch a throw, bounce a load, chain a swing. A skilled crew is about twice as fast as a new one.<br>*Test: time for a new player and a skilled one on the same job.*

- **GP22 · Rituals.** Small things you do with your hands before the job: turn a key, pull a cord, open a can, switch on the radio. They cost seconds and make the place feel real.<br>*Test: one ritual per game that players do even when they do not have to.*

- **GP23 · Breaks are play.** There is always something silly to do instead of the job: a grill, a bin to throw at, a ball. It gives nothing and that is fine.<br>*Test: two players take a break without leaving the level.*

- **GP24 · Replay the job.** When the job is done, show it back fast: a timelapse from one fixed camera, from untouched to finished.<br>*Test: a ten second timelapse worth posting.*

## Co-op gameplay
_Part 6_

The best moment in every game happens between two players. These rules make it happen often.

### Why two are better than one

- **CO1 · One shared job, one shared progress.** Everyone works on the same pile and the same wallet. What one player unlocks, all get. A guest keeps what the crew unlocked while they were there.<br>*Test: join a friend, finish a job, go home; your own game has moved forward.*

- **CO2 · Things too big for one.** Long, wide or heavy things that two to four carry together. Every grip steers. Walk different ways and it turns, jams in the door or drops.<br>*Test: a clip of two players carrying one thing through a door.*

- **CO3 · One holds, one acts.** A ladder, a lamp, a valve, a rope, a hatch. One player keeps it right while the other does the job.<br>*Test: at least three such moments per level.*

- **CO4 · One sees, one does.** One player sees what the other needs: from above, through a window, on the tablet. A ping is enough to pass it on.<br>*Test: two players without microphones solve it.*

- **CO5 · On three.** Some things need everyone at the same moment: lift together, pull two levers within a second.<br>*Test: a clip where the crew counts down and one is late.*

- **CO6 · Throw your friend where you can’t go.** A thrown friend reaches a ledge, a roof or the other side. Each level has at least one spot that is only quick that way.<br>*Test: a shortcut taken by throwing a player.*

- **CO7 · Paths cross.** One door, one stair, one lift. The layout makes players run into each other with their hands full.<br>*Test: a heat map of a played job shows shared choke points.*

- **CO8 · Alone still works.** Everything a crew does, one player can do in a slower way: a cart, a rope, two trips. No bot friend.<br>*Test: a whole level solo.*

### Messing with each other

- **CO9 · Every tool works on a friend.** And does something funny. No damage that matters: dizzy, flat, painted, flying.<br>*Test: one clip per tool used on a player.*

- **CO10 · Down for five seconds, less with help.** You are up alone in 5 seconds. A friend who lifts you has you up in 1. A reason to stay close.<br>*Test: both times measured.*

- **CO11 · Trolling costs a little, never the round.** Breaking the shared thing comes off the shared pay. It never ends the job and never locks anyone out.<br>*Test: a crew that only messes around still gets a funny ending and some pay.*

- **CO12 · The world shows who did it.** Paint in your colour, your footprints, your hat left at the scene. Blame without a text box.<br>*Test: look at a wrecked room and say who did it.*

- **CO13 · Small rivalries inside the crew.** Who carried most, who broke most, who fell most. Shown at the end, one dry award each. The wallet stays shared.<br>*Test: an end card that someone screenshots.*

- **CO14 · Nobody waits with nothing.** A player who is down, early or done can still do something: throw small things, heckle, play with the room.<br>*Test: no player is without an action for more than 10 seconds.*

- **CO15 · Gestures.** Wave, point, dance and one rude one, plus a ping. Enough to play without a microphone.<br>*Test: two silent players finish a job.*

### Getting together

- **CO16 · Join in one step.** An invite, or a short code you can read out loud. Friends only by default.<br>*Test: time from launch to both players in the same level, under a minute.*

- **CO17 · Drop in during a job.** A friend can arrive in the middle and leave in the middle. The job goes on.<br>*Test: join at 50 % of a job.*

- **CO18 · It scales with the crew.** The quota, the load or the place grows with two, three and four players, so four is not four times easier.<br>*Test: job time for one, two and four players stays inside the 5 to 15 minute window.*

- **CO19 · Voice that sits in the world.** Voice gets quieter with distance. Music and effects duck under it.<br>*Test: you can tell where a friend is by ear.*

- **CO20 · The host leaving loses nothing.** Everyone keeps what the crew earned.<br>*Test: the host quits mid-job; the guests still have their share.*

- **CO21 · A way out with strangers.** A vote to remove a player, and no way for a guest to ruin the host’s saved home.<br>*Test: a guest cannot delete or sell what the host owns.*

## Features: what a game ships with
_Part 7_

The first list is in every game. From the second, each game takes what fits.

### In every game

1. Solo play and online co-op for two to four, with invites.
2. One job you can see, made of real things.
3. Grab, carry and hold-to-throw for everything loose, friends included.
4. Real ragdoll, up again in five seconds.
5. A ladder of tools, with at least eight purchases that change how you play.
6. A shop in the world, bought with your hands.
7. At least one machine that is too strong for the job.
8. One secret you see early and reach late.
9. An end card with one dry award per player.
10. Two hours of new things on the first run.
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

Ten things, in the order a buyer meets them. A game that misses one of the first five does not sell, however good the rest is.

- **1 · The clip sells it in 15 seconds.** *(every game)* Someone sees a friend fly or a house come down and gets the whole game.<br>*Test: H1, H2, D2, I2.*

- **2 · One sentence and a face you smile at.** *(every game)* If we can't say it in one line, it isn't ready to build.<br>*Test: A1, B1.*

- **3 · It feels good to just keep going.** *(every game)* The chore and the chaos.<br>*Test: I1, I2, C2, G5.*

- **4 · Your friend is half the game.** *(every game)* Tools that tease, hold to throw far, real ragdoll, and it is fine to skip the job.<br>*Test: B4, B5, D2, D8.*

- **5 · Cheap, and easy to invite to.** *(every game)* In a game with a friend within a minute.<br>*Test: H3, H4.*

- **6 · A home that belongs to the crew.** Rooms, small games, your own stuff.<br>*Test: E1, E8, I8.*

- **7 · One big goal that stands in the world and grows.** Paid for piece by piece, where everyone sees it.<br>*Test: F1, I7.*

- **8 · Always a purchase close, and it changes the feel.** A small machine in your hand, or a big one that can wreck everything.<br>*Test: F2, F3, E7, I4.*

- **9 · It turns into another game late.** Automation and big machines. Reaching that point is the kick.<br>*Test: I5, C5.*

- **10 · Something to wonder about and collect.** A secret or two, and a shelf that fills.<br>*Test: F4, I6.*

### Not everything in every game

Points 1 to 5 are for every game. From 6 to 10, and from group I, each game takes what makes that game better and marks the rest as "differs" with one line of why.

Don't bolt a rocket, a base or robots onto a game where they don't belong. A small game that does three things really well beats one that does ten halfway.

The test for every choice: does the evening with friends get more fun because of this, in this game?

## The order
_Part 9_

Do the steps in order. Don't move on until the step's points have proof. No new features go into a game before steps 1 to 5 are done.

1. **The picture.** A1, N5. One painted picture with the treasure and the threat. If nobody wants to click it, stop here.
2. **The figure and one tool.** B1 to B4, I1, I2. Finished, in the hand, with sound.
3. **The place.** HB15, HB16, HB23, G1 to G3. Finished ground, light and camera before any system.
4. **The verb and the first pay.** HB1, HB3, HB4. One load from start to pay, one thief.
5. **The friend.** D1 to D3, D8, HB13, HB14. Two machines, same world.
6. **The lap and the first purchases.** HB2, HB6 to HB8. The bot plays the prices.
7. **The second product and the machines.** HB5, HB9.
8. **Side money.** HB11.
9. **The ending.** Turrets, drones and robots. The game runs itself and goes off the rails.
10. **The clips and the sale.** H1 to H3. Languages, an hour’s bot run, cover and stills.

### Plan before you build

Every new game gets two documents before the first line of code.

- **O1 · A design document.** What the game is: the idea, the rules, the characters, the levels, the numbers.

- **O2 · A production plan.** In what order it is built, and when each part is perfect.

- **O3 · Milestones in order.** Controls and feel come first.

- **O4 · Hundreds of boxes to tick.** A box is ticked only when it is proven with a test, a bot or a still, and the proof is written next to it.

- **O5 · A detail list for every part.** The same list repeated for every level, mini game or character. It is what keeps the work from running out after an hour.

- **O6 · A quality bar.** Feels good, looks good, funny, hard, and compared with a game that works.

- **O7 · Pick from the kit.** Write the sentence (A1), pick the blocks the game needs from K1 to K15, and build them in the order above.

## House rules
_Part 10_

- **R1 · No signs that explain.** The game is understood from shape, colour, light, sound and what things do when you touch them. If a thing needs a sign, rebuild the thing. Text that belongs in the world can stay: a shop name, a price tag. At most one joke sign per room.<br>*Test: a new player finds the job in 30 seconds without reading anything.*

- **R2 · No cutscenes.** The story is in the world and in what the players do. The one exception is the short opening (SY14).<br>*Test: after the opening, control is never taken from the player.*

- **R3 · Real ragdoll.** A thrown player is a jointed body that hits things, keeps the speed of the throw and gets up softly. Same on every machine.<br>*Test: a clip in motion, not a still.*

- **R4 · Hold to throw far.** Tap is a short toss. Holding charges for about a second. Heavy things go shorter. The charge shows in the world, not in a HUD. Works for every throwable thing.<br>*Test: one clip with a tap, a half and a full throw.*

- **R5 · Nothing glitches in motion.** No flicker, no walls passing through each other, no floating things, no swimming shadows. Faults show when the camera moves, so look for them walking and turning.<br>*Test: five seconds of walking and turning, frame by frame.*

- **R6 · Record while you test.** Every test of a level or a new feature is filmed. Raw footage counts. The fun happens in the first two seconds of a clip: no intro, no logo, no text.<br>*Test: three clips per game, 6 to 12 seconds each.*

- **R7 · Take the shape and the feel, nothing else.** Other games teach us form. No name, character, art, level or text is ever copied.<br>*Test: nothing in the game can be pointed at in someone else's.*

## Characters
_Part 11_

The character is built and judged first, alone, in an empty room. Nothing else is built before it makes someone smile.

Tivolit and the meteorite game hold our best characters so far.

### Shape and proportions

- **CH1 · One simple round body.** A capsule or a bean in one colour, about three heads tall. Variants differ in colour, never in shape.<br>*Test: a still picture of the character alone makes someone smile.*

- **CH2 · Fat low, narrower on top.** The body runs from 0.14 m to 1.45 m above the ground.<br>It is widest low, about 0.39 m from the middle, and a little narrower on top.<br>Arms and legs are short rods with round mitts and boots.

- **CH3 · Big eyes.** Two white eyes at about three quarters of the height, each about a fifth of the head's width.<br>On the bean: each eye is 0.20 m wide, at 1.125 m height, 0.118 m from the middle. That is a seventh of the body height per eye.<br>Retune colours, hat and vest. Keep the proportions and the eye size.

### The face

- **CH4 · Everything in the face moves.** Lids, pupils, brows (17 × 5 cm) and a mouth of three lip pieces around a dark opening.<br>Heavy lids carry the mood. Two big eyes are enough for a reaction.<br>The eyes follow what happens.

- **CH5 · At least four faces.** The face changes on a hit, a fall, a job done and while waiting.<br>Tivolit has six: tired, glad, shocked, grumpy, dizzy, asleep.<br>*Test: one picture per face.*

- **CH6 · Faces read in a thumbnail.** What makes a face read: mouth 11.5 cm wide, mouth opening up to 16 cm, brows tilted up to 28° and lifted up to 5.5 cm.<br>Lids alone do not read.<br>*Test: shrink the still to 320 px wide; every face still reads.*

### Colour, hat and silhouette

- **CH7 · The hat says who you are.** Wider than the body, one per player. A boater, a pom hat, a rain hat, a crushed top hat.<br>Hair is one chunky lump in a strong colour.

- **CH8 · Colours nothing else has.** One colour per role. In Tivolit the vest is lime and the gloves are turquoise, and nothing else in the world has those two. Lime is a person. Turquoise is a hand.<br>Skin tones: F2DDB0, F2A3A0, 9EDDB6, BBAAF0.

- **CH9 · Readable from behind.** A big backpack, as wide as the body, when you see a character from behind.

- **CH10 · Name over the head.** A thin white frame you can see through, and a speaker icon while the player talks. Each player may get their own font.<br>*Test: you can say what your friend is doing from 30 metres.*

### Movement and life

- **CH11 · Clumsy, but always the same way.** Weight, slide, stumble.<br>*Test: the same input gives the same movement every time.*

- **CH12 · Alive when nobody touches it.** Idle movement, blinks, reaction faces, a comic ragdoll.

- **CH13 · Every hurt leaves its own mark.** Paint, soot, splashes, glowing skin. Each way to get hurt has its own funny result on the body.<br>*Test: three kinds of damage, three different results, and the time until playing again.*

- **CH14 · Death is a joke.** A see-through copy rises 3 to 4 metres in one second. Up again within 5 seconds.

- **CH15 · Customers and patients are bodies too.** They go slack and can be dragged and thrown. The wrong solution should work.

### Voice and sounds

- **CH16 · Hear what your friend does.** What a character does can be heard, not only seen. A speaker icon shows who talks.

- **CH17 · Our own characters and voices.** Own characters and jokes. Never copyrighted memes or sounds. Never a real person's voice.

- **CH18 · Short barks, with subtitles.** Characters speak in one to four words at the moment something happens: a warning, a cheer, a complaint. Never a speech. Each bark has a subtitle that can be turned off, and the same line never plays twice in a row.<br>*Test: ten minutes of play; list every bark heard, with its subtitle on screen.*

- **CH19 · One house figure in every game.** All our games share one kind of figure: the same body, the same eyes and the same way of moving, dressed for each game with a hat and clothes (CH7). It is on the cover, in the opening and in the players' hands, so one picture is enough to know whose game it is.<br>*Test: the covers of three of our games side by side; a stranger says they come from the same studio.*

### How a character is judged

1. A still of the character alone, in an empty room. Someone smiles, or it is not done.
2. Character stills use a narrow camera, 40° field of view.
3. One picture per face, each read at 320 px wide.
4. A clip of the character thrown, hitting something and landing. A still does not count.

## Art
_Part 12_

One style per game. Warm, soft, round and bright. Low poly is allowed, never ugly.

### Style

- **AR1 · Warm and soft.** Warm light, soft shadows, blue sky with clouds, green. Round, chunky shapes.<br>No hard boxes. No flat surfaces without life.<br>*Test: a picture with no hard boxes and no grey haze.*

- **AR2 · Strong warm colours.** A clear sky and no grey haze. Clear light moods, like a clear day or a sunset. Lots of things moving in the picture.

- **AR3 · One style that holds together.** Clean silhouettes, one palette, real shading and surface detail. No flat grey or beige boxes.<br>*Test: side by side with a game that sells in the same genre, ours is at least as good.*

- **AR4 · Not too much stuff.** What the player should find or do is the clearest thing in the picture.<br>Decor like stones, sticks and junk is sparse and quiet. The ground feels alive, never messy.<br>*Test: in every still: does the goal show at once, or does it drown in decor?*

- **AR5 · Not too dark.** The lamp is on by default. Darkness is an event with a cause.<br>*Test: nothing is blown out to flat white or yellow, and nothing important is black.*

### Colour

- **AR6 · One colour per role.** In Tivolit, red and cream is the ride. Lime is a person. Turquoise is a hand. Yellow on black means "this comes off".

- **AR7 · Hazard stripes.** Yellow FFC81E on black 17171C, on everything that can break, come loose or open.

- **AR8 · A palette, as an example.** Tivolit's ride: red D23A33, cream F2E6C8, yellow FFC81E, steel 5B6472, dark 23262E.<br>Props: cone orange F2702A, crate B98A4E and 7A5630, drum blue 2E6F8E, iron 2A2F3A.<br>Wrench: steel AEB8C6, grip D23A33, wheel FFC81E.

### Materials and surfaces

- **AR9 · Three finishes.** Matte: metalness 0, smoothness 0.12. Cloth, wood, rubber.<br>Paint: metalness 0.05, smoothness 0.62. Painted metal and plastic. Most things.<br>Steel: metalness 0.75, smoothness 0.7.

- **AR10 · Glow is colour plus bloom.** A bulb is an unlit sphere with its warm colour turned up 3.4 times. Bloom does the rest.<br>Bulbs are 10 to 11 cm on a machine, 24 cm on top of a pole. Strings sag between poles.<br>Bulbs flicker with the machine they sit on and go almost dark when the power is off.<br>By day glow is rare. Use it for the one thing that must pull the eye.

### Light and shadows

- **AR11 · Two light colours, no more.** Warm light on the thing you work on, cool light on its shadow side. Every object shows both.<br>Two light colours per room.<br>*Test: two light colours are visible on the main object.*

- **AR12 · Daylight.** The sun is warm white, intensity about 1.2 to 1.5, with soft shadows.<br>Ambient light: a clear blue sky above, a warm bounce from the ground.<br>Point lights only indoors. Put the effort into soft contact shadows.

- **AR13 · Night.** Warm (1, 0.66, 0.30) for bulbs and lamps. Cool (0.50, 0.64, 1) for the moon.<br>The moon is the main light, soft shadows, intensity 0.5.<br>One work light is the only other lamp with shadows.<br>Lamps near the player stay low. Too bright washes out things at arm's length.<br>Night lives outside the windows. Indoors it is light.

- **AR14 · A real light only where it must light something.** Many bulbs can share one light. In Tivolit, 18 bulbs share one.

- **AR15 · Shadows.** Main shadow map 4096, shadow distance 50 metres, soft shadows on.

### Sky and ground

- **AR16 · Outside by day.** Blue sky, green grass, one warm main colour, soft shadows, white clouds. No haze.<br>The sky is flat blue with a lighter horizon and flat white clouds. Keep a silhouette line at the horizon.

- **AR17 · Inside.** Pastel turquoise with pink or orange. A floor in a clean middle tone. A darker strip at knee height along the walls.

- **AR18 · At night.** A flat navy sky. Big pale clouds just lighter than the sky. A black tree line with a blue rim. Warm lamps.<br>One far-away thing that says where you are, like a wheel of small bulbs.

- **AR19 · Wet ground at night.** The ground mirrors the world: sharp in puddles, smeared between them. Every bulb shows twice. It is half the night look.<br>By day, skip it, or use it at 0.2 strength on a polished floor only.

### Post-processing

- **AR20 · Neutral tonemapping.** Not ACES. ACES greys out saturated toy colours.

- **AR21 · Night settings.** Bloom threshold 1.0, intensity 0.75, scatter 0.72, clamp 10, a warm tint.<br>Vignette 0.26.<br>Exposure +0.25, contrast +10, saturation +14.<br>Retune only intensity and exposure. Keep the threshold at 1.0 so only bright colours glow.

- **AR22 · Day settings.** Bloom intensity 0.25 to 0.35, threshold still 1.0. Only real highlights and lamps glow.<br>Exposure 0, saturation +10, vignette 0.15.

- **AR23 · Clean edges.** Linear colour, HDR on, 4× multisampling, plus edge smoothing on the camera.

### Camera

- **AR24 · Close.** Eye level or tight behind the back. You stand in the middle of the mess.<br>First person: 74° field of view. Wide shots: 58° to 64°.<br>*Test: the character or tool fills at least a fifth of the picture's height.*

- **AR25 · The main thing is big and free.** The thing the game is about fills at least a third of the picture. Nothing stands between it and the camera: no pole, hand or other figure.

- **AR26 · Sell the scale.** A wide picture where the player is 2 % of its height.<br>A landmark far away at the start becomes a place you walk into later.

- **AR27 · Players light the dark.** Lamps you carry or set down glow in one or two colours and light the wall around them. The dark is a job, not a mood.<br>*Test: three lamps set down change what you can see in a dark place.*

- **AR28 · Treasure has its own colour.** What you look for is the only thing in that colour, and it glows a little, so it pops out of a dark wall.<br>*Test: someone new finds the treasure in a still within two seconds.*

- **AR29 · A lamp on F from the first second.** In any game with a dark place, F turns a lamp on and off. Nothing to buy, no battery, no slot, and it never takes the tool out of your hand. It sits a little to the side of the eye so it casts real shadows, and friends see a faint beam where you look.<br>*Test: a new player in a dark place presses F and sees; the tool is still in the hand.*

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

- **TX12 · Glow is saved for lamps and the goal.** Nothing else lights up by itself.<br>*Test: in a dark still, only lamps and the goal glow.*

- **TX13 · Text on a surface follows the sign rule.** A shop name or a price tag. Nothing that explains.

- **TX14 · It works in grey.** Take the colour away and the main thing still stands out from the background.<br>*Test: a grey version of a still; the goal is still the clearest thing.*

- **TX15 · Holes are soft and deep.** Anything dug, carved or broken has a rounded lip and a dark inside, so a hole reads in one look from above.<br>*Test: in a top-down still you can count the holes.*

- **TX16 · A sign is an object somebody made.** Decide who made it and build it their way: painted wood, enamel, cut letters, bulbs, neon. The letters are part of the surface and take its light and wear. Never the menu font, never text floating on a flat panel. Worn, a little crooked, real size, about three words, and no two signs side by side alike.<br>*Test: shrunk to 320 px, no sign looks like part of the HUD.*

- **TX17 · Ground is two surfaces meeting by height.** Grass grows between the stones, sand fills the gaps between pebbles, moss sits in the joints. Where two grounds meet, the higher one wins at the edge; they never fade into each other like a crossfade.<br>*Test: a still at 1.7 m where two grounds meet; you can say which one lies on top.*

- **TX18 · The ground is projected in the world, in metres.** Ground, rocks and walls take their pattern from world position, from above on flat ground and from three sides on rocks. A stone is the same size on every mesh, and nothing stretches on a slope.<br>*Test: a still of a steep rock and the flat ground beside it; no stretched pattern, the same grain size on both.*

- **TX19 · Wet is a state of the same ground.** Wet ground is darker and shinier, the lows fill with puddles first, and porous ground (sand, mud, joints) darkens more than stone. Sand by the water is wet; sand up the beach is dry.<br>*Test: a dry and a wet still of the same spot; the puddles sit in the low spots only.*

- **TX20 · One shared ground library.** Every game takes its sand, grass, dirt, stone and planks from the same studio library and only changes the tint. A better surface there makes every game better at once.<br>*Test: the game's ground materials come from the shared library, tinted to its role colours.*

- **TX21 · Paint the level, then texture it.** One soft colour map covers the whole level: lush, dry and damp patches, worn yards, banks along the water. The tiled ground only adds grain on top. Paths come from the map, not from random noise, and where a path meets grass the edge stays crisp.<br>*Test: a still from high above; you can tell the yard, the path and the river bank apart by colour alone, and no two patches look alike.*

- **TX22 · Paths are laid by hand.** Built paths and squares are stones in a pattern: rectangles in rows, each stone its own tone, sunken joints, a darker kerb along the edge.<br>*Test: a still at 1.7 m; the path reads as a path at a glance and looks laid, not printed.*

- **TX23 · A painted picture keeps its picture.** Signs, posters and photo boards keep their painted texture even in a flat-colour look. Flat colour per face turns a picture into patches.<br>*Test: the same sign in both looks; the picture reads in both.*

## Assets
_Part 14_

Models are few, round and chunky, and built from the same handful of shapes in every game.

- **AS1 · Two shapes build everything.** A profile turned round an axis, or a box with rounded edges. No sharp box anywhere.

- **AS2 · Rounded edges.** Edge radius 1 to 2 cm on small parts, 3 to 6 cm on things from the size of a hand to the size of a crate.

- **AS3 · Enough sides.** Round things get 20 segments. Bolt heads get 6, with flat shading.

- **AS4 · Chunky sizes.** A bolt head is 12 cm. A lever knob is 17 cm. A wrench is half a metre.

- **AS5 · The tool is too big on purpose.** In the hand it is scaled up about one and a half times.<br>Tilt the tool head away from the camera. Pointed back at the camera, a tool reads as a grey bar.<br>*Test: in first person, the glove and the tool are in the picture, and the tool looks like a tool.*

- **AS6 · The shape says what it does.** One tool does one thing, and you see at once which.<br>*Test: a new player uses the right tool on the right thing without text.*

- **AS7 · Tool levels differ in shape.** Not only in colour. Thickness 2 %, 5 % and 9 % of the picture's width, and one new part per level.

- **AS8 · Real size in the shop.** A ware is shown at its real size, with the price on it.

- **AS9 · Loose parts that land well.** Any object can become a loose body that rings, sparks and splashes when it lands, and stays.<br>Its size sets how loud and how deep it sounds.<br>A part that falls keeps the speed it had.

- **AS10 · Debris has a ceiling.** About 20 board pieces and 40 bricks stay per wall section. Past that, the rest goes to sleep.<br>Under 300 live physics bodies per place.

- **AS11 · One kit for every game.** Each part is built once, with its own tuning numbers, and moved between games. A part that works in one game is copied to the next. Change the numbers, not the build.

- **AS12 · Nothing looks unfinished.** No grey boxes. No placeholder look. Nothing that pops in as you move.<br>*Test: every still: does anything look unfinished? Fix the worst first.*

- **AS13 · Nothing hangs in the air.** No floating parts. No tool or hand left in an outside camera shot.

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

- **W1 · The world hangs together.** You walk from the lobby out to the street, the shop, the big machine and the big build. No loading screens in between.

- **W2 · Big shapes first.** A few giant rocks, then groups of trees in three sizes, then small things.

- **W3 · One colour per place.** Each zone has its own mood, its own ground colour and its own things.

- **W4 · Check the edges.** Ends, back sides, the sea, the sky.<br>Where does the player walk and find nothing? What looks empty, unfinished or boring? What would a good game have here? Build the best answer.

### Readable goals

- **W5 · The goal is the clearest thing.** Light up the goal. Give it a clear shape and colour. Let it move or make a sound. Put it in the player's way. Let the first try show what happens.<br>*Test: a new player finds the job in 30 seconds without reading anything.*

- **W6 · The world teaches the rules.** Colour-coded zones. Plain lines on the floor that lead to the goals. Striped warning tape on everything that can break.<br>A shift timer is a wall clock with a coloured sector.

- **W7 · Dangers show before they hit.** A warning comes before every danger.

### Pacing a level

- **W8 · Fast, with no waiting.** Fast movement, instant respawn, short screens you can skip, joke pauses of about one second. Make the level harder rather than the player slower.

- **W9 · Hard because of physics.** Difficulty comes from real physics and ways to fail, not only timers.<br>*Test: a new player fails a new level several times; a bot proves it.*

- **W10 · The first ten minutes.** Every moment of the first run has a clear next step. Find the places where a new player stands still, and fix those first.

- **W11 · A fast path and a curious path.** They differ. Secrets hide off the fast path.

- **W12 · Work comes in waves.** 5 to 7 loose things at once, piling up.

- **W13 · Rules you can twist.** Weather, night, a new danger, one team rule per session. The same place plays a new way.

- **W14 · Speedrun in every level.** A timer, a personal best, hard medal times, a button to restart at once, and a result card worth a screenshot. In co-op it counts as team time.

### Physics objects

- **W15 · A full room of loose things.** 20 or more loose things and 10 figures that can fall over, in every work room.<br>*Test: run through a room; at least ten things have moved.*

- **W16 · More physics.** Seesaws, rope bridges, loose crates, swinging sacks.

- **W17 · Bodies and things share one world.** Slack bodies and loose things collide with each other, so a suitcase can knock a person over. A thrown or hit part knocks down a worker it meets for 3 seconds after the throw.

- **W18 · The shop is the most dressed place.** Around the place you buy: a hut with a funny sign, bunting, props that say who runs it, and a shopkeeper with a pose. Where you work stays clear.<br>*Test: a still of the shop tells a story without a word.*

- **W25 · One value moves everything.** A water level, a tilt, the time of day. Everything loose follows at once.

- **W19 · A big lever.** A lever that empties everything, easy to pull by mistake.

- **W20 · At least two things that go wrong by themselves.** Every level has at least two hazards that go off when someone is sloppy.<br>*Test: one clip per hazard.*

- **W21 · Collision everywhere.** Nothing can be walked through.<br>*Test: a bot runs into every big thing and fails if it ends up inside it or under the floor.*

### Destruction and change

- **W22 · Damage is a hole you see.** Not a meter. A cut in a tree that grows. A hole that burns. Bricks that are missing.

- **W23 · Marks stay.** Cracks, marks and debris stay where they fell.

- **W24 · Growth you can see.** The same camera spot before and after. What you produce lies in a pile you watch grow. The rival or the goal stays on the horizon.<br>*Test: the same wide camera at start and end differs clearly.*

- **W26 · Wide enough for two.** Every door, stair, ramp, jetty and walkway fits two players side by side with room to spare. Steps are even, and there is nothing on the edges to snag on. In co-op a narrow path is a queue, and a queue is not fun.<br>*Test: a walk bench sends two players through every door and up every stair side by side; nobody stops or gets stuck. A still of each stair shows even steps.*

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

- **SY9 · Small, human stakes.** A lawn, a wedding, a rent, a boss. Never the fate of the world, unless that is the joke.

- **SY10 · The ending is played.** The crew uses the big build themselves. It can go wrong in a funny way, and that is an ending too.<br>*Test: two different endings recorded from play.*

- **SY11 · After the ending the game goes on.** The world stays open, with a new place, a new rule or a second question.<br>*Test: something to do the day after the ending.*

- **SY12 · The players write the real story.** Design for moments people retell. The end card names them.<br>*Test: a player tells a friend what happened, in one sentence, the next day.*

- **SY13 · Lore is found, never told.** One line on a thing you collect. Nobody has to read it.

- **SY14 · A thirty-second opening.** The first time a save starts, a short film sets up the situation. At most five shots and thirty seconds, in the game's own world with its own figures. One short, dry line under each shot, and at least one shot with no words at all. "Hold Space to skip" shows from the first frame. The last shot is the figure doing the game's verb on the spot where play begins, and then the player is in. It never plays again for that save.<br>*Test: time it; under 30 seconds and five shots or fewer, skip works from the first frame, and the first frame of play is the place the last shot showed.*

- **SY15 · The cover asks, the ending answers.** The thing the cover picture hints at (the shape in the ice, what lies under the sand) is shown for real at the end, as a big moment in the world that the crew watches and can walk up to. An ending that is only a card is too little (PL11 comes after it).<br>*Test: the cover beside a still of the ending; the same thing is in both, and in the ending it stands in the world at full size.*

### Story without cutscenes

- **ST1 · Almost never a cutscene.** The player keeps control. The camera is never taken. It should feel free. The one exception is the short opening (SY14).<br>*Test: after the opening, control is never taken from the player.*

- **ST2 · Big moments happen while you play.** A big find is shown in the world: sound, particles, a voice or a figure calling out, or the one goal line.

- **ST3 · Story is said while you move.** If there is story, someone says it while you move freely.

- **ST4 · The premise is the joke.** The crew are the last people anyone should hire for the job.

- **ST5 · The laughs come from physics.** Everything is physics, and a mistake grows. A small slip turns a simple job into a bigger problem. That is the engine for laughs, not written jokes.

### Humour

- **ST6 · Humour surprises.** It comes when you don't expect it, not all the time. Calm moments make jokes land. Better few jokes that hit than many that become wallpaper.<br>Each game picks its own dose. A party game gets more. A beautiful, curious game gets rare, dry jokes.<br>*Test: every joke gets a laugh or a clip when played, and two jokes never come right after each other.*

- **ST7 · Break something calm.** A joke is best when it breaks something calm or beautiful. Place it rarely, in unexpected spots, with timing.

- **ST8 · Three fixed jokes.** Every game has an opening gag, a running joke and a closing gag.

- **ST9 · Absurd and fast.** Meme-fast nonsense that turns into a clip: loud sound gags and silly escalation.

- **ST10 · The game says who.** When something goes wrong or right because of one player, the game says who, dry and short: "p2. again." That is what friends argue about and replay for.

- **ST11 · Jokes live in the world.** On signs and vehicles, never in menus. At most one joke sign per room.

- **ST12 · Our own jokes.** Own jokes and characters. Never copyrighted memes or sounds.

### Dark humour

- **ST13 · Dry satire, no gore.** No blood and no gore, so the age rating stays broad. Example: chickens are fed, and then the belt takes them to slaughter.

- **ST14 · Understood in one second.** Put it on the player's path, in view, where the player slows down: a gate, a lift, a failure.<br>Show the build-up and the payoff as the player watches.<br>Use sound, timing and at most one sign with one dry word. Never explain the joke in text.

- **ST15 · What if the player falls in there?.** Ask it for every machine, belt, chute and hazard. Build a dark payoff for the answer.

### Tone

- **ST16 · Dry and underplayed.** Dry gen z humour, never explained. No slogans. No gen z slang.

### Secrets and mystery

- **ST17 · Always one to three open questions.** A locked door, a mystery, something you see but can't reach yet. Answers come slowly, the biggest one late.<br>*Test: a new player asks about it during the first session.*

- **ST18 · A secret in the last third.** Something you can see but not reach yet.

- **ST19 · Expecting beats getting.** Surprise rewards on top of progress you can see.

- **ST20 · A threat shows itself in three steps.** Glimpses, then a shape, then a whole face.

## Systems depth
_Part 17_

Every system has a level it must reach before it counts as done. A quick, thin version does not count.

The base pack is for every game: S01 to S07 and S14 to S21.

The job pack is the game's own verbs: S08 to S13. Each game picks at least three. Every verb gets the same depth: a tool, a preview, a mark left in the world, and an effect on your friend.

### The base pack

- **S01 · Hands.** Hands show in every state: empty, holding, carrying, using, running. No action happens without a hand moving.<br>*Test: five stills, one per state.*

- **S02 · Aim and mark.** The edge shows exactly what the next press affects. One word and one key, next to the thing, not in a corner. The word shows only the first few times; after that the edge is enough.<br>*Test: aim at ten different things; edge and word are right for all of them.*

- **S03 · Take, carry, drop, throw.** Everything loose can be taken. What you carry shows in your hands and bumps into the world.<br>*Test: 20 different things in one level carried and thrown.*

- **S04 · Equip.** Tools are things in the world, never boxes in a menu. Changing tools means putting one down and picking up another.<br>*Test: a clip from wall to hand without a menu opening.*

- **S05 · Swing and hit.** A swing has a wind-up, an arc, a hit and a follow-through. A hit shows three ways: the thing moves, particles fly, a marker appears.<br>*Test: a slow-motion clip of one swing at a wall and one at a friend.*

- **S06 · Damage and ragdoll.** Every way to get hurt has its own funny result that shows on the body. Up again within 5 seconds.<br>*Test: three kinds of damage, three results, and the time until playing again.*

- **S07 · A face that reacts.** At least four faces, changing on a hit, a fall, a job done and while waiting.<br>*Test: one picture per face.*

### The job pack (pick at least three)

- **S08 · Tear down.** At least two layers per wall. No wall vanishes as one whole slab. The pile stays until the job ends.<br>*Test: the same wall after 1, 5 and 20 hits.*

- **S09 · Build.** Building happens with your hands in the world: carry it there, fit it against a shadow, fasten it with a tool. It can be done crooked.<br>*Test: a clip of one part from the ground to fastened.*

- **S10 · Paint.** The paint follows the hand, not a box that fills up. You can paint the wrong way and the wrong thing, your friend included.<br>*Test: a name written on a wall with the roller.*

- **S11 · Clean.** The mess you made is part of the job. Cleaning is as physical as tearing down.<br>*Test: before and after pictures of the same lot.*

- **S12 · Big machines.** At least one machine too strong for the job, that a clumsy player can wreck everything with.<br>*Test: one clip where the machine does the job right, and one where it wrecks it.*

- **S13 · Hazards on site.** Every level has at least two things that can go wrong by themselves when someone is sloppy.<br>*Test: one clip per hazard.*

### Around the job

- **S14 · The room.** At least five things to play with, and each one answers physically.<br>*Test: one round of the room where all five are used.*

- **S15 · The computer.** Whatever has to be a menu lives on a thing in the room. The world keeps going while you use it, and your friends can hit you while you click.<br>*Test: a clip from the floor to a chosen job and back.*

- **S16 · The shop wall.** Wares show at real size, the price sits on them, and you buy with your hands.<br>*Test: a purchase without a menu.*

- **S17 · The trip.** The way to the job is a short moment where the crew sees each other and can mess around. Not a loading screen.<br>*Test: a clip from the room to the first hit.*

- **S18 · The tablet on the job.** The goals live on a thing you hold. The screen is clean when it is down.<br>*Test: one picture with the tablet up and one without.*

- **S19 · The end of the job.** The players end the job with an action of their own. The pay counts up slowly enough to feel it.<br>*Test: a clip from the last action to the pay.*

- **S20 · The home yard.** The big build and the next purchase can be seen from the room every time you come home.<br>*Test: the same view on three different visits.*

- **S21 · Text and buttons on screen.** Four fixed things on screen, never more. Key hints show only what works right now.<br>*Test: count everything in a picture taken in the middle of a job.*

Not yet set: start menu and settings, dressing the character and furnishing, mini games in use, driving, death and return, how hard it gets, how long a job takes. Until they are, they follow the rest of this recipe and the habits of the genre.

## Tech building blocks
_Part 18_

The kit is how the feel gets built: measurements, colours and counts. Each block is built once, with its own tuning numbers, and moved from game to game.

New findings are written in with their source. A number without a source is marked "assumed".

### The ten laws

- **L1 · No HUD during the core action.** No fixed words on screen. Meters are things in the world: a depth board on the pier, a wall clock, a gauge in the cockpit.

- **L2 · The hand and the tool are the character.** A thick glove low on the right, 10 to 25 % of the picture's width, in a colour nothing else in the world has. Two hands only for heavy things and big rewards.

- **L3 · A white edge on exactly what the next press takes.** 2 px. A board, a cluster of bricks, a tool, a friend. One word and one key next to the thing, in the middle of the picture.

- **L4 · Every hit shows three ways.** The thing moves, particles fly, something stays on the ground.

- **L5 · Damage is a hole you see, not a meter.** A cut in a tree that grows. A hole that burns. Bricks that are gone.

- **L6 · Buying and selling happen in the world.** The ware lies on the counter at real size. Payment is a shower of coins, a drone, a truck. No menu.

- **L7 · One value changes the whole world.** The water level, the tilt of a plane, the time of day. Everything loose follows.

- **L8 · The world teaches the rules.** Floor lines, colour-coded boards, striped warning tape on everything that can break. No signs that explain.

- **L9 · One colour per place.** A grey-blue cabin, a red cargo hatch, a purple night, a green forest.

- **L10 · Your friend is in the picture from the first second.** Name over the head, a speaker icon while talking, a hat for identity.

### Hands in first person

- **FP1 · Empty hands.** Nothing in the picture. Only the aim dot in the middle.

- **FP2 · Holding.** The thing shows low on the right, with a little hand and forearm. It bobs with your steps, trails behind when you turn, and has weight.

- **FP3 · Pressing or using.** A short move where the hand reaches toward what you aim at and pulls back, about 0.25 seconds.

- **FP4 · Running.** The hands show low at the edge of the picture in step with your feet, never in the middle.

- **FP5 · Never two stiff hands.** Never two stiff hands that are always out.<br>*Test: four stills per game: empty, holding, pressing, running.*

- **FP6 · You are the character.** With a tool in hand, the hand, arm and sleeve are clearly in view, about a fifth of the picture, in the character's own colours. They are never still: a slow idle sway and breath, a bob with steps, a full use move for every action (swing, pull, pour) and a small kick back when the tool hits something.<br>*Test: a 10-second clip of standing still, walking and using the tool; the arm moves all the time, every use has its own move, and a viewer says whose arm it is.*

### Impact and feel

- **FX1 · Every action gets impact.** Hitstop, shake, particles, squash and stretch, sound and a soft ease. The answer grows with the size of the action.<br>*Test: before and after clips.*

- **FX2 · Warning.** Something shows before a danger hits.

- **FX3 · Motion.** Dust, speed lines, trails.

- **FX4 · Reward.** Coins flying to the counter, confetti, a number that rolls up.

- **FX5 · Marks that stay.** Cracks, marks, debris.

- **FX6 · Clip moments.** A short slow motion, or a freeze and zoom, at a big failure.

- **FX7 · Life in the world.** Wind, dust in the light, birds, steam, grass.

- **FX8 · The goal stays clearest.** With all of the above, the goal is still the clearest thing in the picture.

- **FX9 · Particles.** Four bursts: sparks, puff, splash, glass.<br>Sparks glow: 4.5 cm, live 0.55 seconds, speed 4.5.<br>Puff is soft grey-blue. Splash goes wherever anything meets wet ground.<br>The number of particles grows with the speed of the hit. A hit shakes the camera by its distance.

- **FX10 · What you earn flies to where it is counted.** A coin, a fish or a part you pick up flies from the world into its counter in the HUD, along a curve, with a rising sound, and the counter bumps and ticks up as it lands. A thing that collects on its own, like a piggy bank or a magnet, pulls the coins in visibly and sends them on to the HUD the same way.<br>*Test: a clip of ten pickups with the HUD in view; every one travels to the counter, and the number changes only as it lands.*

- **FX11 · You see the others' good moments too.** Another player's pickup, hit, catch or purchase has the same burst, motion and sound as your own, smaller with distance, and their tool and load show what they are doing.<br>*Test: watch a friend work from 20 m; you can say what they just got without asking.*

- **FX12 · Hits burst in the material.** Every hit throws chunks, dust or sparks made of what was hit, ice as ice and wood as wood, sized by the force, with a sound to match.<br>*Test: hit five materials; a still of each hit tells what was hit without the object in view.*

### The kit

- **K1 · Hands.** The right glove sits low on the right: 10 % of the width when empty, 15 to 25 % with a tool, cut off by the picture's edge.<br>A colour nothing else has: yellow-orange or bright blue. Only a glove, no arm, when the scene is dark.<br>Five states: empty, holding, carrying, using, running. Every action starts with the hand moving there.<br>Long reach: the arm reaches up to 40 % of the width, to touch levers and friends.<br>The left hand may hold its own thing, like a torch, low on the left.<br>Both arms go up only for a big reward.<br>The tool head ends just right of the middle, below the horizon. A sleeve in the vest colour runs off the bottom.<br>Hands hide when riding, lying flat, or in an outside camera.

- **K2 · Aim dot and edge.** A dot in the middle, about 1 % of the screen height. The only fixed HUD part.<br>A 2 px white edge along the aimed thing's own silhouette. Never a box, frame or rectangle around it.<br>On a built thing, it sits on the exact part the next press takes: one bolt, one clamp, the lever. On a friend, the whole body, hat included.<br>A thing without its own shape gets the edge on its nearest visible part, never on a box around it.<br>A dark hairline outside the white makes it read against bright bulbs and paint. By day it matters even more.<br>The line is the same width at any distance and grows with screen size. Things in front still hide it.<br>Next to the thing: a cream rounded chip with a dark key and one word, about 70 px below the aim point at 1080 lines, never more than 130 px from the dot.<br>Refused: no edge, only the name, dimmed.<br>Big targets: a dashed ring wrapped round the target at hit height.<br>Small things: if the thin aim line misses, a 16 cm thick one picks the target nearest the middle.<br>The edge and the hit use the same shape, so the edge never lies.<br>*Test: the edge shows against every background, and never on anything else.*

- **K3 · Click or hold, never drag the mouse.** Picking, harvesting and station work take one click or a held button. A station works while you hold and moves by itself: the crank turns, the saw runs, the pot stirs, and a ring fills (U33). Let go and it stops where it was. No small game with its own rules sits in the way of the work.<br>*Test: the whole first hour plays without dragging the mouse, and every station is worked by holding one button.*

- **K4 · Breaks in layers.** Three layers: boards with stepped ends, bricks in clusters of 4 to 6, and studs that never break.<br>Plaster: the first hit draws cracks over 15 to 20 cells, the next hit knocks the cells loose.<br>A big machine breaks bigger: pieces 5 to 10 times larger, plus fire and black smoke.<br>The pile stays: about 20 board pieces and 40 bricks per wall section. A cap on the count; the rest go to sleep.<br>Under 300 live physics bodies per place, so four players keep the frame rate.<br>*Test: the same wall after 1, 5 and 20 hits.*

- **K5 · Loose world.** Fill the work room with 20 or more loose things and 10 figures that can fall over.<br>Slack bodies and loose things live in the same physics, so a suitcase can knock a person down.<br>Everything loose gets the edge and can be taken, carried and thrown. What you carry shows in your hands and bumps into things.<br>One global value, like a tilt or a level, moves everything loose at once.<br>A big lever that empties everything, easy to pull by mistake.<br>*Test: run through a room; at least ten things have moved.*

- **K5b · Hold to throw far.** For everything you can throw: things, tools and friends. Same button and same feel in every game.<br>A tap: a small toss, or a drop at your feet. Hold: the power charges, full after about one second. Let go: the throw goes where you aim.<br>Distance follows the charge evenly, from about 2 m to the game's longest throw. Heavy things go shorter and charge slower.<br>The charge shows in the world, not in a HUD meter: the hand pulls back, the thing shakes more and more, and its edge turns toward a warm colour. At full power: a small sound and a short flash.<br>Another button cancels the charge without a throw.<br>You can move and look freely while charging. The camera is never taken.<br>A thrown friend is a real ragdoll and flies as far as the charge says.<br>Online, both players see the charge on the thrower, and the same path and landing.<br>On a controller, the same thing on the trigger.<br>*Test: a clip of three throws of the same thing (tap, half, full) landing clearly at different distances, and a bot that measures distance growing with the charge.*

- **K6 · Slack body.** A hit, a throw or a fall makes the body slack at once. Up again within 5 seconds.<br>A real ragdoll, never a stiff figure that spins. The body has joints: head, torso, two arms, two legs, each its own physics part with joint limits. Arms and legs flail, the head lags behind.<br>The body hits the world and other bodies, bounces, slides and ends up lying in a heap. It never passes through walls or floors.<br>Its speed comes from the throw or the blow, in direction and force. Not from a played animation or a made-up spin.<br>Getting up is soft: the body blends back to standing, it does not jump.<br>Online, both players see the same flight and the same landing spot.<br>Every kind of damage leaves its own mark on the body: paint, soot, splashes, glowing skin.<br>Death is a joke: a see-through copy rises 3 to 4 m in one second.<br>Customers and patients are slack bodies too, and can be dragged and thrown. The wrong solution should work.<br>*Test: a clip in motion per game where a figure is thrown, hits something and lands. A still does not count.*

- **K7 · The figure.** A capsule or bean in one colour, three heads tall. Eyes at 75 % of the height, each 20 % of the head's width.<br>Heavy lids carry the mood. Two big eyes are enough for a reaction.<br>The hat is wider than the body and says who you are. Hair is one chunky lump in a strong colour.<br>A big backpack, as wide as the body, when seen from behind.<br>Name tag: a thin white frame, see-through, a speaker icon while talking. Each player may get their own font.

- **K8 · The look of the world.** Outside: blue sky, green grass, one warm main colour, soft shadows, white clouds. No haze.<br>Inside: pastel turquoise with pink or orange. A floor in a clean middle tone. A darker strip at knee height.<br>Night: a flat navy sky, big pale clouds, a black tree line with a blue rim, warm lamps, a wet road that mirrors.<br>Two light colours per room, no more. Night lives outside the windows; inside it is light.<br>Big shapes first: a few giant rocks, then groups of trees in three sizes, then small things.<br>Black and yellow stripes on everything that can break or open.

- **K9 · Water.** Three moods from one surface, blended by the current's speed: rapids (a net of white lines), river (turquoise with glitter), still (a dark mirror).<br>The colour follows the depth: clear with visible stones at ankle depth, full colour at one body length.<br>A foam edge where water meets stone, beach and hull.<br>The camera may go under the surface: blue-green fog, moving light on the bottom.<br>A wet band 20 % darker where the level has been.<br>A whirlpool: a flat disc lighter than the sea, 6 to 8 white spiral bands, a dark middle, 3 to 4 puffs of mist on the edge.

- **K10 · Boat and paddle.** Third-person camera 1.5 to 2 boat lengths behind, 30° down. The horizon never rolls with the boat.<br>One two-handed paddle per player, as long as the body, with a strong yellow blade.<br>The whole upper body leans 20 to 30° into the stroke. The blade shows under the water.<br>No automatic rhythm. Every player paddles on their own button.<br>Nobody is locked to a seat. You can stand and walk in the boat while it moves.<br>The waterline sits at half the tube's height. Water collects in the boat. A wave can push it right under; it floats back up within a second.<br>What we add: falling off, swimming that is fun, climbing back in, messing with friends, choosing a route.

- **K11 · The loop in the world.** Shop wall: five plates, each ware at real size, the price in green numbers above. A ware you take falls as a loose thing.<br>The next upgrade lies out on the counter, where you see it every time you pass.<br>Selling: the goods lie where you worked, and the buyer gives a shower of 6 coins and 8 stars.<br>Delivery: a truck drops a crate that you break open with your tool.<br>The job ends by hand, like nailing up a sign. The pay rolls up like a counter for one second while the hand stays in view.<br>Upgrades pop into one fixed view of the room and one of the yard. The biggest comes last.<br>Tool levels differ in shape, not only colour: thickness 2 %, 5 %, 9 % of the width, one new part per level.

- **K12 · Growth you can see.** The same camera spot before and after.<br>A landmark far away at the start becomes a place you walk into later.<br>A wide picture where the player is 2 % of its height, to sell the scale.<br>Each zone has its own ground colour and its own things.<br>What you produce lies in a pile you watch grow.<br>The rival or the goal stays on the horizon.

- **K13 · Rules in the world.** Zones colour-coded, with lines on the floor that lead to the goals.<br>A shift timer is a wall clock with a coloured sector.<br>Jokes live on signs and vehicles, never in menus.<br>House rule R1 decides how much text is allowed: none that explains, and at most one joke sign per room.

- **K14 · A danger with one rule.** One monster, one rule. "It only moves when it isn't lit" forces one player to stand still with the lamp.<br>The threat shows itself in three steps: glimpses, a shape, a whole face.<br>Glowing eyes that ignore the light. In the dark the screen is almost black, with two dots growing from 1 % to 4 %.<br>One safe room in every zone, with a yellow frame.<br>Work comes in waves: 5 to 7 loose things at once that pile up.

- **K15 · The clip.** The first frame shows the hand, the tool and the impossible goal.<br>The promise is one sentence of at most seven words. It goes in the caption of the post, never in the picture.<br>A bigger version of the same thing every three to four seconds.<br>Clips showing one thing that grows do better than clips showing many systems.<br>The last picture leaves a question: two eyes in a black hole.<br>Viewers always ask the same things: price, platform, can I play alone, can I play with friends.

### Performance

- **PF1 · 60 frames per second at least.** Steady. 60 is the floor, not the cap. An uneven frame rate is a glitch too.

- **PF2 · No crash in 30 minutes.** And the PC build runs.

- **PF3 · Four players, same speed.** Under 300 live physics bodies per place. Debris has a cap, and the rest goes to sleep.

- **PF4 · Cheap light and glow.** A real light only where it must light something. Glow comes from bright colour and bloom. The mirror on wet ground is drawn at half resolution.

- **PF5 · Steady physics.** Physics runs 10 solver passes per step. A falling part keeps the speed it had.

- **PF6 · The game follows the screen, with no cap.** The game draws as fast as the screen refreshes: 60, 120, 144, 165, 240 or 300 Hz and more. No hidden frame cap, and no speed tied to the frame rate. Physics runs on a fixed step with smooth in-between frames, and movement, timers, the camera and the mouse use real elapsed time, so the game plays the same at every rate. A frame cap, if there is one, is a setting the player chooses.<br>*Test: play the same minute at 60 Hz and at 144 Hz or more, and measure the frame rate; it matches the screen. A jump is as high, a throw lands in the same spot, a timer runs out at the same second, and the same mouse move turns the camera the same angle.*

- **PF7 · Measure the frame before you guess.** Time each system per frame in the built game, not the editor, and print the top ten every minute. Fix the biggest line first. In Spear one ground-plant layer that never finished filling cost 4.2 ms of an 8 ms frame; after the fix the game went from 73 to 120 fps. A cache with a time budget counts only the time spent building, and a cache that is never complete is a bug.<br>*Test: a log line with the ten costliest systems per frame, from a built game at 120 fps.*

- **PF8 · Answers you can feel.** A key moves the view in the next frame. A turn of the wheel turns a boat or raft 63 % of the way in 0.25 seconds or less. A mouse move turns the view the same frame, with no smoothing. Write these as numbers in a movement test that runs on every build at 60 and 120 fps.<br>*Test: the movement test's report, passed at both rates.*

- **PF9 · The test holds the pace itself.** Unity's frame limiter misses (56 fps for 60, 106 for 120 on a Mac). A movement test sets no limit and waits out the rest of each frame itself, then waits for three steady seconds after loading before it measures. A row that ran below its rate is void, not passed.<br>*Test: every row in the report shows the rate it actually ran at.*

- **PF10 · Measure against the world's own motion.** Waves, a moving deck or a swinging rope move the player with no key pressed. A delay test compares the speed after the key with the speed just before it, never the position alone. Clear the test spot first: in Spear the raft from the row before sat on the spot and held the swimmer, which read as half a second of lag.<br>*Test: the delay at the surface and under water agree within one frame.*

- **PF11 · Walking you can feel, in numbers.** Walk speed in 0.10 s, standing still in 0.08 s. The first motion comes one frame after the key or the stick. In the air there is 60 % grip. A running jump gives +1 m/s. Ten hops in a row end at the run speed, at 60 fps and at 120 fps. A stick resting at 0.1 does not walk (a deadzone on the move stick, not only the look stick). A key held while the window loses focus is let go (reset the keyboard and the pad on focus loss), so nobody walks off alone.<br>*Test: a built-in movement test drives the real player with a fake keyboard and a fake pad (Input System `AddDevice` + `QueueStateEvent`) on a free 40 m stretch it finds by itself, and prints one row per number with the rate it ran at. Snow Crew: `-movetest -movefps 120`.*

- **PF12 · Three movement bugs every kit has.** (1) A jump hooked to an input callback in `OnEnable` misses every press when the action is set after `AddComponent`: read `WasPressedThisFrame()` each frame, before any early return. (2) Air steering that pulls the speed toward the stick's top speed eats the jump's push in a few frames: in the air, keep the speed above the top while the stick points on, and let only the ground brake. (3) A push added on top of the speed stacks at 120 fps, because the ground brakes only half of it in one frame: cap the speed at the top first, then add the push.<br>*Test: the push row and the ten-hop row of PF11, at 60 and at 120 fps.*

- **PF13 · Speed up and stop in a third of a second.** Measure two times in a simulated run, never by feel: from the key or the stick to 90 % of top speed, and from letting go to standing still. Both are 0.35 s or less. Boats, vehicles and swimmers too, where heavy is easy to tune into slow. The move stick's dead zone is rescaled radially: below the dead zone is zero, and from its edge the input starts again at zero and reaches full at the rim, so a small push past the dead zone gives a small, smooth move instead of a jump, and diagonals are as fast as straight lines.<br>*Test: a sim test prints the time to 90 % and the time to stop, at 60 and 120 fps; both are 0.35 s or less. A stick moved slowly from the centre to the rim gives a speed that rises with no step.*

- **PF14 · Graphics settings, with Next-gen as the default.** Graphics tiers from Low to Next-gen. Next-gen is the default and shows the game at its best: full shadows, light, post-processing and draw distance. Every lower tier looks clearly different and runs faster, so a weak computer can drop to 60 fps. If the game holds well under 60 fps for a while, it offers one step down, it never drops on its own.<br>*Test: a fresh start is on Next-gen; four stills from the same spot, one per tier, look clearly different; Low holds 60 fps on the weakest computer we test.*

## Sound and music
_Part 19_

- **SN1 · Every action makes a sound.** Hit, jump, buy, deliver. The sound grows with the size of the action.<br>*Test: a clip with sound of the five most common actions.*

- **SN2 · Layers of sound.** The pitch varies every time. The pitch rises during a combo. Other sounds duck at big moments.

- **SN3 · Landings by size.** A loose part rings when it lands. Its size sets how loud and how deep it sounds.

- **SN4 · Hear your friend.** What your friend does can be heard from far away.

- **SN5 · A sound at full charge.** A held throw at full power gives a small sound and a short flash.

- **SN6 · Loud sound gags.** Absurd, fast, loud. Made to turn into a clip.

- **SN7 · Our own sounds.** Never copyrighted memes or sounds. Never a real person's voice.

- **SN8 · Sound faults get fixed with proof.** Worst first. Every fix gets a sound clip before and after.

- **SN9 · Sound in clips only when checked.** Waveform and level checked, no clipping. Otherwise the clip is silent and marked "sound not checked".

- **SN10 · The dark has its own sound.** A scary place gets low room tone and rare, odd sounds: a creak far off, something that breathes, a knock behind you. They rise with one danger value and never come on a timer the player can learn.<br>*Test: a clip from safe to danger; the room tone changes before anything is seen.*

- **SN11 · A guide voice, used lightly.** One character talks to you in short spoken lines: a greeting, the next job, a dry joke when you fail. The voice can be made with AI from a designed voice, never a copy of a real person's (SN7). Every line is one sentence, has a subtitle, comes from something that just happened, and never more than about one every 30 seconds. A setting turns it off.<br>*Test: one hour of play; every line is subtitled, no line repeats more than twice, there is never a talking streak, and the setting silences it.*

### Music

- **MU1 · Music comes from a thing in the world.** A radio, a speaker, a jukebox. It can be turned off, carried, thrown and broken, and it sounds like where it is.<br>*Test: carry the radio into another room and hear it move.*

- **MU2 · Quiet most of the time.** The game sounds good with no music at all. Music is a spice.<br>*Test: turn the music off; nothing feels missing in the feel of the tools.*

- **MU3 · Three layers during a job.** Calm, busy, panic. Layers come in as the clock runs down or the mess grows, and drop away when it calms. The layers are stems in one key that play in sync, so a crossfade never jumps; one danger value sets the mix.<br>*Test: a job recorded from start to end; you hear all three.*

- **MU4 · Silence before the joke.** The music stops dead at a big failure. The quiet is the punchline.<br>*Test: a clip of a collapse where the music cuts.*

- **MU5 · One theme you can hum.** Five notes. It plays at the title, on payday and when the big build grows.<br>*Test: someone hums it after one evening.*

- **MU6 · Short stings.** Pay, purchase, job done, job failed. Two seconds or less, all in the same key as the theme.<br>*Test: the four stings played in a row sound like one family.*

- **MU7 · A small band.** Few instruments that sound played by hand: strings you pluck, a whistle, brass, hand drums. A scary or still game uses fewer and lower, and more room tone.<br>*Test: name the instruments after one listen.*

- **MU8 · The tempo follows the job.** Start values: 100 to 120 beats per minute when calm, 140 or more in the last minute.

- **MU9 · Nothing loops short.** No loop under 90 seconds, and the layers shift so two hours do not grate.<br>*Test: twenty minutes of play; nobody reaches for the volume.*

- **MU10 · Under the voices.** Music sits lower than effects, and both duck when a friend talks.<br>*Test: a friend is always heard over the music.*

- **MU11 · Safe to stream.** Only music we own or have clear rights to, played by people. A streamer never gets a clip pulled because of our game.<br>*Test: a list of every track with where its rights come from.*

- **MU12 · Players may bring their own.** If the radio can play the player’s own files, a switch turns that off for streaming.

- **MU13 · The radio shows what is playing.** Whenever the radio plays, a small compact card shows the song and the artist, with the cover or the game's own picture, a thin bar for how far the song has come, and buttons for pause and next, like a music app's mini player. It slides in when a song starts, then stays small in its corner, and it never covers the middle.<br>*Test: let three songs play; each time the card names the right song, and the bar and the buttons work.*

- **MU14 · Every game starts at 50 % volume.** On the first start the master volume is 50 %, music and effects are balanced under it, and the player's choice is saved from then on. Nobody gets blasted by a game they just opened.<br>*Test: clear the save and start the game; the settings show master 50 %.*

## UI, HUD and onboarding
_Part 20_

### The HUD in play

During the core action the screen is clean: the aim dot and nothing else (L1). The rules below are for the little that shows between actions, like money and the tool you hold.

- **U1 · The world fills the screen.** The middle stays empty. The HUD sits in the four corners and in the middle at the top and bottom.

- **U2 · No plain panels or boxes.** Text and icons float with a soft shadow, or sit on small plates made of the game's own material (U36), with uneven, hand-cut edges. Never a grey, glass or square web box.

- **U3 · Every corner has one job.** For example, money bottom right and the tool bottom left.

- **U4 · One round, playful font per game.** Fredoka by default. Never Arial.

- **U5 · Two sizes.** Big values and tiny headings in capitals.

- **U6 · One accent colour.** Everything else is white, plus dark key caps.

- **U7 · Only what is needed now.** At most about six key hints at once. During a job, four fixed things on screen, never more. Key hints show only what works right now.<br>*Test: count everything in a picture taken in the middle of a job.*

- **U8 · Short numbers.** Big numbers are shortened: 12.3K, 1.2M.

- **U9 · Almost no text.** Names and price tags.<br>*Test: at most five words on screen during play, names not counted.*

- **U33 · Time you wait on shows as a ring.** Every action that takes time (cooking, charging, repairing, a cooldown, an automatic step) shows a small round progress ring on the thing or beside the aim dot, filling up, with the seconds left in the middle. Nothing happens silently on its own: when it is done, there is a sound and the thing changes (U29).<br>*Test: start every timed action in the game; each shows a ring with seconds that count down, and ends with a sound.*

- **U34 · Every icon has a tooltip.** Hovering or focusing any icon, in the game and on the portal, shows a short, good-looking tooltip after about a third of a second: one or two words, the key if it has one, in the game's font and colours, never the browser's plain title box. It never covers the thing it explains, and it works with a controller too.<br>*Test: hover every icon in the HUD, the menus and the portal; each shows its tooltip, none is cut off at a screen edge, and none uses the browser's own.*

- **U42 · The prompt says what the press will do.** Aim at anything you can use, and a small plate shows by the aim dot: its name, the key, and the exact result with its numbers ("E · Sell for 12 coins"). A machine also shows its state ("melting: 3 s left"). One more hint sits in a fixed corner and names the single next thing the player can do ("Look down at the sand", then "Pick up"). Both show only while they apply. This is not a sign (U26): it is on the screen, not in the world, and it is gone when you look away.<br>*Test: aim at every usable thing in the game; each prompt names the key and the result, and the number in it is the number you get.*

- **U45 · A small compass to the place you need.** When the place you need next (the base, the buyer, the goal) is far away, a small plate at the top shows its picture and the metres to it. The plate slides along the top edge to sit in the direction of the place, and when the place is behind you or off the screen, an arrow on the plate points the way to turn. It fades out when you look straight at the place and can see it, and when you are within about ten metres, and it comes back when you are far away again. One place at a time, never a row of markers.<br>*Test: walk 60 metres from the base and turn all the way round; the plate follows, the arrow shows when the base is off screen, the metres are right, and the plate is gone when you look at the base up close.*

### Upgrade menus and shops

When something has to be a menu, it follows this layout.

- **U10 · The menu is a thing in the world.** A terminal, a kiosk, a tool wall, in the game's own theme. The band along the top of the frame is each game's own detail, taken from its own world.

- **U11 · The top row.** A big heading on the left. The money in its own panel on the right, with one big button for what you do most, like Sell. A small line says the rate, like "1 coin a grain".

- **U12 · Tabs.** One tab per kind of upgrade, along the top. The chosen tab has the accent colour. A dot on a tab means something new can be bought there.

- **U13 · Cards.** A grid of cards on the left. Each card has a real 3D picture of the thing, its name on a strip below, and the price on a tag in the corner.

- **U14 · The best next buy is ready.** It is marked and chosen when the menu opens. FULL, LOCKED and SAVE FOR show clearly on the cards.

- **U15 · The detail panel.** On the right: a big picture, one sentence on what the thing does, the rows NOW, NEXT and COST, and one big buy button.<br>If you can't afford it, the button says how much is missing ("NEED 11 400 MORE").<br>The panel has a fixed width, so nothing jumps when you change tab.

- **U16 · A purchase shows at once.** The money counts down, the card updates, and there is a sound and a small bounce.

- **U17 · Key hints along the bottom.** Dark key caps and one word: Select, Buy, Leave. Everything works with keyboard and controller.

- **U18 · The game's own coin.** Each game has its own currency, made for that game.

- **U35 · The shop shows only what matters now.** Upgrades for what you own, and the next step of each, nothing more. Far-off things stay hidden, except one teaser of something big. Everything further off folds into one card that says how many there are and what opens them ("6 more locked · needs the Shovel"). A maxed line folds away.<br>*Test: open the shop at three points in a run; every card shown is something the player could want now, and there are never more than about eight.*

- **U36 · Menus made of the world.** Buttons and panels are built from the game's own material: planks, ice, metal, cloth, with thick outlines, a soft drop and a big round font. The title logo is drawn for the game, and the start menu sits over a live view of the world. It should look like a shop-bought game, never like a web form.<br>*Test: put the start menu and the shop next to a well-selling game in the same genre; ours looks at least as finished, and nothing in it is a plain grey box.*

- **U37 · A toolbar you read without looking.** The tools you carry sit in numbered slots at the bottom with real pictures. The one in hand is lit, and a number key or the wheel swaps at once. The shop or bench shows the same loadout, so you see where a new tool goes.<br>*Test: a new player swaps between three tools with number keys within a minute, without being told.*

- **U38 · Locked things are shadows with question marks.** Tools and upgrades you can't get yet show as dark silhouettes with ???, so you see that there is more and roughly what shape, but not what. Each one turns into a real picture the moment it unlocks.<br>*Test: at the start, the shop shows at least three silhouettes; players guess what they are.*

- **U39 · Hints leave once you have got them.** A control hint or a tutorial line fades out within a second after you have done the thing, or after you have clearly looked at it for about two seconds. It does not come back, unless the game sees you are stuck (K17).<br>*Test: do each hinted action once; every hint is gone within a second and does not return in the next ten minutes of normal play.*

- **U40 · Change your look, for free.** A screen to pick colours and a few looks for your character, reached from the menu and the home, free from the start. Friends see your choice.<br>*Test: change look in under 20 seconds; your friend sees the new look at once.*

### Other menus

- **U19 · Few choices, grouped.** For example Continue, Play, Online, Settings, Quit, with the modes one step down. Never a long list of every mode.

- **U41 · A pause menu with five buttons.** Continue, Play with a friend, Settings, Report a bug, Quit, in that order, with Continue already chosen. Every setting lives behind Settings, never loose in the pause menu. Above the buttons, one line says how much of the job is left, in full (GP28), and one says when the game last saved ("Saved 27 s ago").<br>*Test: open the pause menu; it shows those two lines, those five buttons and nothing else, and Esc or one press of Continue puts you back in play.*

- **U20 · One look for all menus.** The same frame as the shop, with the game's own detail on top. The same font, buttons and accent colour, so the whole game feels like one thing.

- **U21 · Centred, with air.** The game shows dimmed and blurred behind. The accent colour only on the button you most often want.

- **U22 · Short, soft motion.** Fade in over 0.15 to 0.3 seconds. Numbers count up. Buttons bounce. Transitions and swipes are soft.

- **U30 · Field of view is a setting in every game.** A field of view slider sits in the picture settings of every game with a 3D camera, from about 60° to 110°, with the game's own value as the default (AR24 for first person). It changes at once while you drag it, is saved, and follows the player to the next session. The hands and the tool in first person keep their own fixed view, so they never stretch.<br>*Test: drag the slider from end to end during play; the view changes live, nothing breaks or clips at either end, and the value is still there after a restart.*

- **U43 · Settings fit on one screen.** One page with no tabs and about nine rows: mouse sensitivity, invert Y, field of view, master, music and sound volume, graphics quality, fullscreen, language. Every row changes at once while you drag it and shows its value as a number. It opens from the main menu and from pause, on top of the live game, and Esc goes back. Key rebinding, where a game has it, is one step down.<br>*Test: change every setting with only the keyboard, then with only the mouse; each one shows live, and all are still there after a restart.*

- **U44 · A few languages from the start.** Every word the player reads comes from one table, never from the code. English is written first (N13). The game ships with at least five languages, picks the browser's on the first start, and has the choice in Settings. The font has every letter those languages need, and the panels hold the longest one.<br>*Test: play the first ten minutes in each language; nothing is cut off, nothing is left in English, and no letter shows as an empty box.*

- **U46 · No menu looks generated.** Before a build ships, run an unslop pass on the main menu, the pause menu, the shop, the HUD and the web page around the game. Check that it works first: no dead button, nothing that moved, no popup in the middle of play, and every failed load says so and offers Try again. Then cut the generated look: cards inside cards, emoji standing in for icons, numbers nobody measured, purple gradients and sparkles, and the tidy default of white cards, thin grey borders and one blue accent. Cover the logo, and the screen should still look like this game. The open tool unslop-anything (github.com/erkamyaman/unslop-anything, MIT) does this pass: `npx unslop-anything detect --json <folder>` for code, and its review for the running screens.<br>*Test: the detector finds nothing it can't explain, every button on those screens does what it says, and a person shown the menus with the logo covered names this game.*

- **U31 · The main menu sits on the live game.** The first screen shows the game's own world moving behind the menu: a slow camera over the real level, its weather and its lights, never a flat colour or a still. A logo made for the game, in the game's font and colours. Few buttons (U19): Play, Play with a friend, Settings, Quit where there is something to quit to. Buttons answer the pointer: they move a little, light up and make a small soft sound on hover and a firmer one on press. A quiet song from the game fades in and fades out on Play. Settings opens on top of the same view. The menu works with mouse, keyboard and controller, and one button is already chosen when it opens. The HUD waits until Play. On the web, the start page is this menu and shows it while the game is still loading.<br>*Test: a still of the menu next to a still of the game; a stranger can tell what the game is and that it is alive. Then drive the whole menu with only a controller, and only a keyboard.*

- **U32 · Controller support is clear per game.** Each game says whether it plays with a controller. Where it does, the whole game works with one: menus, play, shops and co-op invites, and the key hints switch to the controller's buttons the moment it is touched. On the web, the portal's "Connect controller" finds it before the game starts. A game that does not support one is marked plainly on its page and in its menu, so nobody plugs one in and wonders.<br>*Test: play from the menu to the end of a round with only a controller, and see the hints change when you switch. On a game without support, the mark is on the page and the menu.*

### Onboarding

- **U23 · Playing within 60 seconds.** No long intros and no walls of text. Intro text is short and simple: at most two short sentences on a screen, in words a ten-year-old knows, and the player can skip it.<br>*Test: read every intro screen aloud; none takes more than ten seconds.*

- **U24 · The game takes the player by the hand.** Every moment of the first run has a clear next step, shown in the world or on the one goal line. Never a wall of text. The game points, the player does, the game answers at once.<br>*Test: a new player always knows the next step.*

- **U25 · One number lives on the tool.** Keep the HUD small and clear, in the corners. Where it fits, the number that belongs to the tool sits on the tool too: a meter, a small screen, a dive watch.<br>*Test: during a job the HUD shows at most four things, and the tool shows its own number.*

- **U27 · Fix where new players stand still.** Find the places in the first ten minutes where a new player stops, and fix those first.

- **U26 · No signs that explain.** Remove signs, arrows with text, notes, floor text, floating labels and boxes that say what to do, where to go or what a thing is.<br>Show it instead: light up the goal, give the thing a clear shape and colour, let it move or make a sound, put it in the player's way, let the first try show what happens.<br>*Test: one still from every room; count the signs. More than one, or a single one that explains, is wrong.*

- **U28 · Padding is measured, not judged by colour.** Every panel has the same air on all four sides. A key row sits on its own line with a thin rule above it. Nothing sits closer than 12 px to an edge at 1080p. Nothing overlaps its neighbour or sticks out of its card, and a picked card does not grow over the others.<br>*Test: measure the distances in the still in pixels and write them down, then put the still side by side with the reference. A still that was only checked for colour has not passed.*

- **U29 · Feedback moves; it is never only small text.** Got paid, picked up, broke, levelled up: the answer is motion, a burst, a sound and the thing itself changing. A word may come with it, never alone.<br>*Test: hide all text in a clip of the five most common events; each one is still understood.*

## Economy, progression and length
_Part 21_

### Money and buying

- **EC1 · One shared wallet.** The crew wins and loses together.

- **EC2 · Pay is an event.** Selling: a shower of 6 coins and 8 stars. Delivery: a truck drops a crate you break open with your tool. The pay rolls up like a counter for one second.<br>*Test: the result is understood without reading.*

- **EC3 · The next purchase is close.** There is always an upgrade you can almost afford. The next one lies on the counter, where you see it every time you pass.<br>*Test: after every job, less than one job's pay is missing for something.*

- **EC4 · A purchase changes the feel.** Something new, not ten percent more. At least eight such steps are planned from the start.<br>*Test: before and after clip of the same task.*

- **EC5 · Interesting choices.** No option is always the best.

- **EC6 · Upgrades appear where you see them.** Upgrades pop into one fixed view of the room and one of the yard. The biggest comes last.<br>*Test: three pictures from the same door: empty, half full, full.*

- **EC7 · All money to one big thing.** One big build stands in the world and grows piece by piece. You see how far you have come just by looking at it.<br>*Test: pictures of the build at three stages.*

### Progression

- **EC8 · Simple loop, real depth.** The core loop is understood in 10 seconds and still has depth.

- **EC9 · Skilled, free, part of the crew.** The player should feel skilled, get to choose, and belong.

- **EC10 · Harder every lap.** The quota, the time or the house grows.<br>*Test: level 5 is clearly harder than level 1 for the same player.*

- **EC11 · Built to come back to.** Short sessions, something unfinished, something to show a friend.

- **EC12 · Something grows between sessions.** A home, a build, a collection. The crew sees it every time they come back.

- **EC13 · It turns into another game late.** In the last third, automation and big machines change the job from doing to tending.

- **EC18 · Progression is a pillar.** The upgrades form a tree with a few categories, like tools, body and machines. You see the whole shape from the start, with locked nodes as ??? (U38), and each bought node opens the next ones. The tree is how the player plans, so it is worth a look in every session.<br>*Test: a new player opens the tree and says which category they want next and why.*

- **EC19 · Saving for something.** The player can pick one upgrade as the thing they save for. Its picture and a bar sit in the HUD and fill as money comes in, and the game cheers when it is reached.<br>*Test: pick a target; the bar moves with every pickup, and reaching it plays a moment.*

- **EC20 · Show what you can buy now.** Every node you can afford right now has a clear mark, like a green plus, and one button jumps to the best next buy. Nobody has to read prices to find something to buy.<br>*Test: open the tree with money in hand; a new player finds and buys something in under ten seconds.*

- **EC21 · A to-do card and the distance to the goal.** A small card lists the one to three things to do now, ticks them off with a sound, and the goal in the world shows how far it is, in metres or steps.<br>*Test: at any moment of the first hour, a still shows the current task and the distance to it.*

- **EC22 · Achievements as small toasts.** An achievement slides in at the edge, with an icon, a name and a short sound, and leaves on its own after a few seconds. It never covers the middle or stops play.<br>*Test: trigger five in a row; play goes on, the middle stays clear, and each toast reads in one glance.*

- **EC23 · Three bottlenecks, three ladders.** What slows the player is always one of three things: how fast they take, how much they carry, or how fast the base turns it into money. Each has its own ladder and its own tab in the shop, with a small fourth for the body (walking speed, reach). The HUD shows which one is full right now, like FULL in the accent colour on the carry meter, so the player knows which ladder to buy on next.<br>*Test: ask a player after ten minutes what slows them down; they name it, and the shop has a tab for it.*

- **EC24 · The first price is three.** The first upgrade costs about three rounds of the loop, so it is bought inside the first two minutes. The second costs about ten times that. The rate is simple enough to count in your head ("1 coin a grain"), and the shop says it.<br>*Test: a new player owns the first upgrade before two minutes and the second before ten.*

### Length

- **EC14 · At least two hours.** Players can get their money back under two hours. Upgrades must not run out. Don't fill the time with empty content. It holds with four players too, where the work goes faster (CO18).<br>*Test: a bot plays through with one and with four players and measures the time; both are over two hours.*

- **EC15 · Two hours without repeating.** Something new keeps arriving.<br>*Test: a list of what is new every twenty minutes.*

- **EC16 · Too short is the common failure.** Unhappy players quit after about an hour. Games with three levels and one to two hours of content get criticised. Physics levels with one single joke wear thin.

- **EC17 · Leaderboards.** Per level, with friends shown first.

### Why they play long and come back

The pull that keeps a player in the chair and brings them back tomorrow. It is built on fair hooks only: the game earns the next hour, it never traps anyone.

- **PL1 · Hooked in the first minute.** Something good happens within 60 seconds: a reward, a laugh, a thing that breaks. The first purchase comes within five minutes.<br>*Test: ten new players; all get a reward before 60 s and buy something before 5 min.*

- **PL2 · Short loops that close often.** Do, get, spend in under two minutes, inside a bigger goal of ten to fifteen minutes, inside the big build of the whole game. There is always one of each in view.<br>*Test: at any moment of a one-hour run, the player can name the next small, middle and big goal.*

- **PL3 · Rewards that vary.** The same action does not always give the same thing. Most drops are plain, some are good, and now and then a rare golden one, with its own sound. The odds are earned by play, never bought.<br>*Test: a hundred of the main action; at least three kinds of result, and the rare one shows at least once.*

- **PL4 · Honest near-misses.** When you almost made it, the game shows how close: the fish that slipped at 90 %, the record missed by a second, the upgrade 40 coins away. The numbers are real, never faked to tease.<br>*Test: fail ten times on purpose; each fail shows how close it was, and the shown number matches the real one.*

- **PL5 · One more round is one press.** A round is short. The end screen shows what you got, the next goal and a big button to go again, already chosen. No long screens between rounds.<br>*Test: from the end of a round to playing the next takes one press and under five seconds.*

- **PL6 · Stop with something half done.** A session never ends at a wall. There is always a build almost finished or an upgrade almost afforded, it is saved, and the menu says it on the next start ("The rocket is 80 % built").<br>*Test: quit at five random moments; each time, the next start shows what was almost done.*

- **PL7 · Reasons to come back that never punish.** Something new waits on a new day: a visitor, an order, a changed place. It is a bonus that waits for you. No streak resets, nothing rots or is lost while you are away.<br>*Test: come back after one day and after two weeks; both times there is something new, and nothing was taken away.*

- **PL8 · Friends are the best reason.** The shared world shows what friends did while you were away. Playing together gives more than playing apart. Inviting a friend gives you both something fun, like a hat, never something that wins.<br>*Test: one player plays alone for ten minutes; the other sees what changed on their next start.*

- **PL9 · Getting better keeps paying.** Medals, times, personal bests and harder variants of jobs already done, so a skilled player has goals after the story.<br>*Test: after the first full run, there are at least three goals left that need skill, not grinding.*

- **PL10 · Fair, always.** No pay to win, no loot boxes for money, no fake scarcity or countdown to buy, no punishing streaks, no messages that guilt. The game is played long because it is fun, not because it is hard to leave.<br>*Test: list every reason the game gives to play longer or come back; none costs money, and none punishes a break.*

- **PL11 · A souvenir at the end.** When a run or a session ends, a short card shows what happened: a few stats, the things collected, one highlight (the biggest catch, the worst crash) and the dry award per player. It looks good enough to screenshot. Two buttons: Keep exploring, already chosen, and Return to menu. In a portal game the game also calls `Hyperscrap.end({…})` with the same summary, so the portal can offer what to play next.<br>*Test: finish a run; the card shows within two seconds, has stats, items and a highlight, Keep exploring puts you back in play with one press, and the portal logs the end call.*

### A game that can grow

A game is never built on one single joke. An idea must pass these six before it counts.

- **GR1 · The core is a toy, not a level.** It is fun to just keep going with no goal. Then it holds for a hundred hours.

- **GR2 · New places are cheap.** A new level is new data (a lake, a house, a river), not new code. We should be able to ship a new place in a day.

- **GR3 · Every new tool changes how you play.** Not ten percent more. At least eight such steps planned from the start.

- **GR4 · Something grows between sessions.** A home, a build, a collection.

- **GR5 · Rules you can twist.** Weather, night, a new danger, one team rule per session.

- **GR6 · Your friend is the content.** Tools that work on friends never run out.<br>*Test: write ten updates the game could get after release, one line each. If you can't, the idea is too narrow.*

## Multiplayer and netcode
_Part 22_

- **MP1 · Two to four players.** The host decides how many.

- **MP2 · Local and online.** Both work. Local play runs over the home network. Online play runs player to player over Steam.<br>*Test: co-op over the internet works between two computers.*

- **MP3 · Same result on every machine.** Same physics, same ragdoll flight, same landing spot, same throw.

- **MP4 · What a co-op game on PC has.** A lobby and invites, controller support, settings, a save file.

- **MP5 · In a game with a friend in a minute.** Inviting is one step.<br>*Test: time from launch to both players in the same level.*

- **MP6 · Both see the throw.** Both players see the charge on the thrower, and the same path and landing.

- **MP7 · See and hear your friend.** Character, tool and load readable at 30 metres. Name over the head, a speaker icon while talking.

- **MP8 · Talk without a microphone.** A ping button.<br>*Test: two players without microphones finish a step.*

- **MP9 · Levels need the crew.** Levels that don't need co-op get criticised. Two players are faster than one and do different things.

- **MP10 · Fun alone too.** Nobody should need a friend online to play.<br>*Test: a whole level can be finished solo.*

- **MP11 · Four players keep the frame rate.** Under 300 live physics bodies per place.

- **MP12 · Every co-op game is tested with one player.** A part built for two, like two people steering, two levers or one holding while one acts, has a solo way that works: the controls switch to one person, or a helper takes the other seat. A co-op game where one player can only turn one way is broken, not hard.<br>*Test: a bot plays alone with the solo controls and reaches the goal of every level, run automatically on each build.*

- **MP13 · Host or join, two buttons.** The multiplayer menu has two big choices: Host game and Join game. Host gives a short room code, four letters, shown large, plus the invite link. Join asks only for the code and a name that is already filled in, and one line says what you keep: your own money and upgrades. In a portal, the party panel does the same with one click.<br>*Test: a new player hosts, reads the code aloud, and a friend joins by typing it, in under 30 seconds.*

## Guard, load and grow
_Part 22b_

- **J1 · Something always comes for what you own.** The crew owns one thing that earns, and something is always on its way to take or wreck it.<br>*Test: in ten minutes, never more than one minute without something to chase off.*

- **J2 · Guarding has its own ladder.** Hands, simple weapons, sillier weapons, traps and towers you man, and in the end automatic turrets and things that track.<br>*Test: three steps that feel different in the hand, and one automatic that can go wrong in a funny way.*

- **J3 · You earn from what you guard, not from the fight.** Chasing things off pays nothing. What survives is the pay.<br>*Test: a crew that only fights earns less than one that does the job.*

- **J4 · Sell by loading a vehicle that drives up.** A truck, a plane or a boat arrives, and the crew carries the goods on by hand before it leaves.<br>*Test: a clip of the crew loading against the clock while something goes wrong.*

- **J5 · Build out to earn more.** More land, more machines, a bigger vehicle. Every expansion shows in the world and gives more to guard.<br>*Test: three pictures from the same spot: small, half, big.*

- **J6 · Side ways to earn.** Something secret on the side, and a place to gamble the money away.<br>*Test: a player can win or lose money without doing the main job.*

- **J7 · Several things to watch at once.** At least three things that need tending in different places, so the crew splits up and shouts.<br>*Test: one player alone cannot keep up; four can if they talk.*

- **J8 · Clear and simple.** A new player sees what to guard, what is coming and where to sell, without a single sign.<br>*Test: someone who has never seen the game says it right after 15 seconds.*

- **J9 · Always something to work towards.** The next upgrade is always in sight and tempting. The way there is a few minutes of satisfying work, not a new thing every five minutes. Every purchase shows and feels.<br>*Test: in a one-hour run the player always knows the next purchase, and no stretch between two purchases feels dull.*

- **J10 · Everything feels good.** Every action has sound, effect and motion: getting cash, picking up, throwing, loading, building, buying.<br>*Test: a ten second clip per action, with sound. If it feels flat it is not done.*

- **J11 · Money is a thing.** Cash flies, bounces and lies in piles that grow. Pay gets sucked in with a sound that rises.<br>*Test: a still where you can see how rich the crew is without a number.*

- **J12 · No waiting.** Never more than 20 seconds without something for the hands. Waiting is filled with a chore or removed.<br>*Test: the longest empty moment in a one-hour run.*

- **J13 · A surprise every round.** A rare event, a golden item, a strange visitor. The crew never knows exactly what the round will be.<br>*Test: ten rounds, at least five different surprises.*

## What we noticed when we played
_Part 22c_

From a real playtest of Hot Beans. It holds for every game.

- **K1 · Saves.** Several saved worlds. Continue, start new and go back to the menu without quitting. Pause saves and says SAVED. With friends, the host saves.<br>*Test: play, go to the menu, start a new world, go back to the first; everything is still there.*

- **K2 · Help when you are stuck, even after the guide.** A player standing still with the wrong thing, or not knowing the next step, gets one short line on what to do. All game long, not just the first day.<br>*Test: do every step wrong on purpose; within 10 seconds the game says what to do.*

- **K3 · Click or hold, never drag the mouse.** Picking, harvesting and station work take one click or a held button.<br>*Test: the whole first hour plays without dragging the mouse.*

- **K4 · Never drop one thing to take another.** What you carry and the tool you work with fit at the same time, or the tool stays at its station.<br>*Test: no task in the first hour makes you put down what you carry.*

- **K5 · Everything you pick up shows what it is for.** While you carry something, its target lights up: the machine, the crate, the buyer.<br>*Test: a new player picks up each thing and walks straight to the right place.*

- **K6 · Text over heads is small.** Names and labels in the world shrink with distance and are never bigger than the numbers on the screen.<br>*Test: a still at 2 m and at 30 m; the text reads but does not take over.*

- **K7 · Past the edge, something scary happens.** No silent teleport back. Something in the world grabs the player and drags them back.<br>*Test: walk out four ways; every time you see and hear what fetches you.*

- **K8 · No odd lonely things.** A loose wall, a crate in the middle of nowhere or half a building looks like a bug. Everything belongs to something.<br>*Test: walk round the whole place; nothing looks like a bug.*

- **K9 · Throw is on Q in every game.** Tap Q or hold Q to throw. No other key throws, and Q does nothing else.<br>*Test: throw short and long with Q alone; no card names an old key.*

- **K16 · A click on a station never walks you there.** Clicking a station, a machine or a thing to work on never takes over the body and slides the player slowly toward it. If the work needs you close, you are moved into place at once (a snap in one frame, with a short sound), or the click only works within reach and the edge (K2) says so. The player keeps the camera and the keys the whole time.<br>*Test: click every station from just outside reach and from right next to it; the player is never pulled along, and is working within one frame or told plainly it is too far.*

- **K17 · The game notices when you are confused.** It watches for the signs: no progress for a while, walking back and forth, the same useless action again and again, standing at something locked. Then it gives one gentle hint that says what to do next, in the world or on the goal line, never a wall of text. It also tells the portal where it happened (`Hyperscrap.stuck()` in a portal game), so the studio sees where players get lost and fixes that place first.<br>*Test: play each sign on purpose; within 15 seconds the game hints at the next step, and the portal logs the spot.*

- **K18 · Every lock says what opens it.** A locked area or a thing in the way shows the tool it needs and what that tool costs, as a picture of the tool, not a sentence. Trying it with the wrong tool answers with a hint toward the right one. After every milestone the next goal is always on screen.<br>*Test: a new player walks up to every lock and says which tool opens it and where to buy it; after each milestone, a still shows the next goal.*

- **K19 · Continue is the first button.** The main menu opens with Continue on top for the latest save, with a one-line summary: how far, how much money, which tool. A Saves screen lists the other saves with the same summary and the date, and each can be loaded, deleted (after one confirm) or started fresh. New game makes a new save and never overwrites an old one. Saves sync through the portal (WB11), so the list is the same on every computer.<br>*Test: make three saves; Continue starts the newest in one press, the Saves screen loads, deletes and starts a new one, and the same list shows on a second computer.*

- **K20 · A save is never lost.** The game saves by itself at least every 30 seconds and at every purchase. It writes the new save beside the old one and swaps only when the write is whole, and it keeps the two before it. A new version of the game reads old saves. If a save cannot be read, the game loads the one before and says so. It never starts from zero in silence.<br>*Test: close the tab in the middle of a save, twenty times; every restart loads a whole save at most 30 seconds old. Load a save from each of the last three versions; each one opens.*

## The idea, before we build
_Part 22d_

A new idea is not built until all twelve have a yes.

- **N1 · One verb that carries.** The thing you do a thousand times feels good in one finished corner of the game.<br>*Test: one finished corner in a day or two; someone wants to keep going after five minutes.*

- **N2 · One treasure, one threat.** What the crew owns, and what comes to take it. Both show in one picture.<br>*Test: a sketch; a new person points at both in five seconds.*

- **N3 · The whole ladder is drawn.** Tools, guarding, selling and base, from hands to automation, on paper before the build.<br>*Test: a table for two hours with every purchase, how long you work towards it, and why that work feels good.*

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

From a night of putting our games on a web portal. A browser game is held to the same bar as a game on Steam. The player should never feel they are in a web page.

### Input that feels right

- **WB1 · Raw mouse, no smoothing.** In first and third person the camera reads raw mouse movement: pointer lock with `unadjustedMovement: true` where the browser has it, so the system's mouse acceleration is off. The game adds no smoothing, no easing and no lag on the camera. One sensitivity setting, and the same feel on every frame rate.<br>*Test: move the mouse slowly and quickly over the same distance on a mouse pad; the camera turns the same angle both times, and there is no drift after the hand stops.*

- **WB2 · No jumps in the mouse.** The first movement after pointer lock, and any single jump far bigger than the frames around it, is thrown away. A browser sometimes sends one wild value.<br>*Test: lock and unlock the mouse twenty times; the camera never snaps.*

- **WB3 · Input lands in the next frame.** Keys and mouse are read as events and used in the very next frame. Nothing waits for a fixed physics step, a network message or a timer. Physics can run at a fixed rate, but the camera and the player's own hands move every drawn frame.<br>*Test: film the screen and the mouse with a slow-motion phone camera; from click to the first change on screen takes no more than three frames at 60 fps.*

- **WB4 · Even frame pacing.** One `requestAnimationFrame` loop drives everything, and time between frames comes from its timestamp. No `setTimeout` or `setInterval` loops, and no work that blocks a frame now and then (loading, garbage, shader builds mid-game). The game runs at the screen's own rate, with no cap (PF6).<br>*Test: record frame times for one minute of play; no frame takes more than twice the median.*

- **WB15 · Let go of every key when focus goes.** When the window loses focus, the tab is hidden, the pointer lock is lost or a menu or overlay opens, the game drops every held key, button and mouse button at once. A key that was down when focus left is never still held when it comes back; the browser does not send its release. This holds in a desktop build too, on Alt+Tab.<br>*Test: hold W, then Alt+Tab, click outside the game, press Esc to lose pointer lock and open the portal panel, each time letting go of W while away; when you come back the player stands still every time.*

### Fullscreen as a game mode

- **WB5 · Fullscreen is a game mode, not a video.** One button puts the game in fullscreen, locks the mouse and locks the keyboard (Keyboard Lock with Escape), all from the same click. The fullscreen element is the game, not a page or a player around it. Esc works in the game as the pause key; holding Esc leaves fullscreen, and the browser says so.<br>*Test: press fullscreen; one tap of Esc opens the pause menu and the game stays fullscreen; holding Esc leaves it; nothing of the web page shows at any point.*

- **WB6 · Every key belongs to the game.** In fullscreen, keys like Tab, W with Ctrl, and Alt work as game keys where the browser allows it, and a key the browser keeps is never used for anything that matters. Keyboard Lock only works on the top page in most browsers, so a game inside a frame asks the page around it to lock.<br>*Test: play ten minutes in fullscreen with all the game's keys; the browser never takes one, and no tab closes.*

### Co-op online in one step

- **WB7 · One button to play with a friend.** "Play with a friend" makes a room, copies an invite link and says "Link copied, send it to your friend". No codes to read out, no accounts, no server list. A short code is only a fallback.<br>*Test: a person who has never seen the game invites a friend without help.*

- **WB8 · The friend lands in the game.** Opening the link puts the guest straight into the host's game, in the same place, with at most one click to start sound. No title screen, no menus, no download page on the way. If the room is gone, the link says so and offers to start one.<br>*Test: time from the host's click to both players moving in the same level; under 30 seconds, and the guest clicks once at most.*

- **WB9 · You can see who is with you.** In the game, the friend's name shows, and when someone joins or leaves, a short line says so.<br>*Test: join and leave three times; every time, both players see it.*

### The portal around the game

- **WB10 · Every game has its own age limit.** Each game says its age limit on its page, and a game above the limit is behind an age check before any of its files load. The limit fits the content of that game, not the whole site.<br>*Test: open an age-limited game without passing the check; the game's files are never fetched.*

- **WB11 · Saves follow the player.** The game saves through the portal, so progress is the same on another computer or browser after signing in. Signed out, it saves in the browser and offers to move that save to the account on sign-in.<br>*Test: play on one computer, sign in on another; the save is there. Play signed out, then sign in; nothing is lost.*

- **WB12 · Game files live on their own domain.** The games are served from a different domain than the site with the accounts, inside a frame that is allowed fullscreen, pointer lock and gamepads but cannot read the site's sign-in. The game and the site talk only through a small, checked message channel.<br>*Test: from the game's console, try to read the site's cookies and storage; nothing comes back. Fullscreen, pointer lock and saving still work.*

- **WB13 · Ready for the portal.** A game speaks to the portal through one small script and nothing else: it says how far loading has come, waits for **ready** (the player's name, picture, language, room and sound), **saves** and **loads** through the portal, tells the portal its **room** code, asks it for the **invite** link a friend opens to land in that room, and **quits** back to the portal. It also saves when the portal says so and pauses when the tab is hidden. If the portal gives no invite link, the game builds one from `?room=` in the address. Without the portal around it, the game still runs on its own, with a local save and a plain name. The full contract is at [hyperscrap.com/docs](https://hyperscrap.com/docs).<br>*Test: start the game inside the portal; it shows the player's name, a friend joins with the invite link, a save made there loads on another computer, and quit lands on the portal. Then open the game file alone; it still starts and plays.*

- **WB14 · In the portal, its party panel invites.** Inside the portal, "Play with a friend" calls `Hyperscrap.party()`: the page opens its party panel, copies the link at once and shows who is in. The game shows no link screen of its own. It opens its room when the panel asks (`party`), tells the page the room with the number of players and their names (`Hyperscrap.room`) and tells it again whenever someone joins or leaves, and joins a room when the page says `join`. The online sign-in starts while the menu shows, so the room is ready a moment after the click. Outside the portal, the game's own one-button link (WB7) is the fallback.<br>*Test: in the portal, time from the click to "Copied" (under half a second) and to a room (under three seconds); a friend opens the copied link and lands in the town, and the panel lists both.*

- **WB16 · The portal never covers the game's own clicks.** The portal's buttons, panels and notes sit outside the game's frame or in a corner the game leaves free, and they only catch the pointer where they are drawn. A closed or empty layer lets every click and every key through. While a portal panel is open the game pauses its input (WB15), and closing the panel gives the game its pointer back.<br>*Test: with every portal layer closed and open, click every button in the game's menus and every corner of the game; each click reaches the game, and nothing in the game is under a portal button.*

- **WB17 · Errors and bugs reach the studio.** The game sends its own errors (uncaught errors, failed loads, a crash in the network code) through the portal script, with the game, its version, the browser and the last few lines of its log. A "Report a bug" button in the pause menu and in the portal sends a short note from the player with the same details and, where it fits, a still. Both land in the studio's own inbox, sorted by game and version, never only in the player's console.<br>*Test: throw an error on purpose and send one report from the pause menu; both show up in the studio's inbox within a minute, with the game, version and log.*

- **WB18 · The web build looks like the desktop build.** An engine's web export can pick a lower quality level than the desktop by default (in Unity, level 0, Mobile), and one setting there can break the picture: in Unity WebGL a shadow setting on that level dropped every lit draw, so the screen came out pale and the boat was gone. Set the web quality level to the one the desktop uses, and change it only on purpose. After every web build, look at a screenshot taken from that build in a browser, not from the editor.<br>*Test: a screenshot of the web build in a browser and one of the desktop build from the same spot, side by side; the same things are there, lit the same way. Every web build has its screenshot before it ships.*

- **WB19 · A pad touched while loading still works.** In the browser a gamepad is often seen only through the `gamepadconnected` event (Unity WebGL works this way). A pad pressed while the game loads fires that event before the game listens, and the pad stays dead for the whole session. Fix it in the page template: once the game is ready, send `gamepadconnected` again for every pad in `navigator.getGamepads()`. Sending it twice does no harm.<br>*Test: in a browser with a simulated standard gamepad, press a button during loading; after loading the pad moves the player. Do the same with the pad plugged in before the page opens, and after loading.*

- **WB20 · Esc opens the menu on every computer, like a game on Steam.** A press of Esc opens the in-game menu at once, on key down, on Windows and on Mac, in fullscreen and out. Keyboard Lock is asked for again each time fullscreen starts, and only after it has started, so the browser never takes Esc to leave fullscreen. Leaving fullscreen is a long press or a menu button.<br>*Test: on Windows and on Mac, in fullscreen, tap Esc ten times; the menu opens and closes each time, within one frame, and the game stays fullscreen.*

- **WB21 · A loader in three steps.** First a calm waiting screen with the game's name and art, then a bar with the real percentage, then a short start animation on the bar as the game comes alive. Never a blank screen, never a bar that sits still for long without a sign of life.<br>*Test: film a load on a slow connection; every second shows something moving, and the end has its start animation.*

- **WB22 · The loading picture is the cover.** The waiting screen is one painted picture that shows the figures, the verb and the question of the game. The portal's loader and the game's own loading screen use the same picture, so nothing jumps when one hands over to the other. While it loads, short lines teach the loop, one at a time ("The furnace melts your sand into glass"). If the first start is slow, a line says so and why. The menu is up within 30 seconds on a first visit on a normal connection, and within 10 on a return visit.<br>*Test: film a first and a second load; the picture is the same from portal to game, at least two tips show, and the times are under 30 and 10 seconds.*

- **WB23 · When the game is not listening, it says so.** If the game has lost the mouse or the keys (the player clicked outside it, or came back from another tab), the picture dims and big words say "Click to play". One click anywhere puts the player back in the same moment, with no menu in between. Alone, the game is paused meanwhile.<br>*Test: click outside the game, then switch tab and come back; each time the words show at once, and one click resumes.*

- **WB24 · The game's page says what to expect.** Above the description sits a fixed row of facts: genre, players, time to finish, input, platform and age limit (WB10). The description is plain and honest: the job in one sentence, how you start, the ladder by name, what shows up as you go, and how long the whole game takes. Play is one button and works without an account. Players can comment under it, and the studio reads those like bug reports (WB17).<br>*Test: a stranger reads the page for 20 seconds and can say what you do, with how many, for how long and on what. Press Play signed out; the game starts.*

- **WB25 · Every build has its own address.** Each version of a game lives at its own path (…/the-game/1.0.11/), is cached for good and is never changed after upload. The portal points at the newest, so going back is one switch, and nobody gets half an old build and half a new one. The frame allows what a game needs: fullscreen, pointer lock, gamepad, sound, keeping the screen awake, and the isolation that threads need.<br>*Test: upload a new version while someone plays the old; their game keeps running whole. Point back to the old one; it loads. Play five minutes with only a pad; the screen never dims.*

## Marketing clips
_Part 23_

### What every game delivers

- **CL1 · Three clips, 6 to 12 seconds each.** Each is a moment that is funny without explanation: a friend flying, something collapsing, a failure, one big moment. More good clips is better; the site plays a game's clips one after another.<br>*Test: three such clips per game.*

- **CL2 · The fun in the first two seconds.** No intro, no logo, no text in the picture, no HUD. Only the game.

- **CL3 · Two formats per clip.** Upright 1080 × 1920 (9:16) for short-video apps, composed for upright, never a wide picture with black bars.<br>Wide 1920 × 1080 (16:9) for the site and long video.

- **CL4 · Encoding.** 30 or 60 frames per second, H.264, yuv420p, fast start.<br>A web version of the wide clip under 4 MB, 1280 wide.

- **CL5 · A poster per clip.** The best single frame, as a still.

- **CL6 · Sound only when checked.** Waveform and level checked, no clipping. Otherwise silent, marked "sound not checked".

- **CL7 · Close camera, warm light.** A bot or a demo may play, but it must look like a real game.

- **CL8 · Record while you test.** Every test of a level, a physics thing or a new feature is filmed. Raw footage you can cut together counts.

- **CL9 · Look before you call it done.** Pull five frames from each clip onto one contact sheet, and look at it.

- **CL10 · No glitches.** No flicker, walls through each other, holes, floating things or blinking shadows. Fix the fault in the game before the clip.

- **CL11 · Nothing from anyone else.** No names, characters or pictures from other games. No real person's name or look.

### What makes a clip sell

- **CL12 · The first frame.** The hand, the tool and the impossible goal.

- **CL13 · Escalate.** A bigger version of the same thing every three to four seconds.

- **CL14 · One thing that grows.** Beats many systems shown at once.

- **CL15 · End on a question.** The last picture leaves something open.

- **CL16 · Answer what viewers ask.** They always ask the same four things: the price, the platform, can I play alone, can I play with friends.

## Quality checks
_Part 24_

### Glitches in motion

- **Q1 · Faults show when you move.** Walk, run and turn the camera for five seconds. Save every frame. Compare frames that sit next to each other by their difference, which shows what jumps.<br>*Test: five seconds of walking and turning, frame by frame.*

- **Q2 · What to look for.** Flicker, walls passing through each other, holes, floating things, blinking or swimming shadows.

- **Q3 · The usual causes.** The camera moves on one clock and the body on the physics clock without smoothing, so it jerks.<br>Shadows swim when the camera moves: unstabilised shadow cascades, or a shadow distance too short.<br>Temporal anti-aliasing or motion blur smears.<br>Ambient occlusion (SSAO) that is noisy.<br>Level of detail, or things popping in.<br>Z-fighting, which flickers more in motion.<br>An uneven frame rate.

### The bug sweep

- **Q4 · Four kinds of fault.** Sound, collision, things in the wrong place, broken textures.

- **Q5 · Worst first, with proof.** Every fix gets a picture before and after from the same camera, or a sound clip.

- **Q6 · Nothing to walk through or get stuck in.** Collision everywhere.<br>*Test: a bot runs into every big thing and fails if it ends up inside it or under the floor.*

- **Q14 · Play several whole rounds in a row after every fix.** After a fix, play at least three full rounds or days back to back without a restart: start, finish, the end card, the next start. Anything that does not reset between rounds is a P0 bug, the worst kind: a pick you cannot pick again, a basket that shows 100 % but is empty, a timer, a score or a held item from the last round. Every round starts the same as the first.<br>*Test: a bot plays three rounds in a row and compares the state at the start of each; every value matches round one. A person then plays the same three rounds and nothing is stuck.*

### Before a still is shown

1. Open the still yourself, at full size.
2. The thing the game is about fills at least a third of the picture.
3. Nothing stands between the camera and it: a pole, a hand, another figure.
4. Two light colours are visible on the main object.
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

- **Q7 · Standing reviews.** Feel, readability, juice, humour, clip, difficulty, edges, network, performance, accessibility, reference, the new player.<br>When something feels done, run a review first. Done means a review finds nothing new.

- **Q8 · Compare with games that work.** Always with a game that sells, never only with our own last build.

- **Q9 · A score for every point.** The latest build is scored 1 to 5 on each of the 13 points of the bar, from stills, clips and bot data.

- **Q15 · A strong reviewer before release, a builder for the fixes.** Before a game ships, the strongest model you have plays and scores it against the whole recipe, with proof for each point (we use Fable for the review). It writes the gaps worst first into the game's audit file. The fixes are then built by a model that is good at building (we use Opus), and the reviewer looks again once they land. The one who built a thing is never the only one who judges it.<br>*Test: the game has an audit file from a strong reviewer dated after the last big change, and every P0 in it is fixed with proof.*

- **Q16 · Three computers, three browsers.** Before release the web build is played on a weak school laptop, an ordinary laptop with built-in graphics and a gaming computer, in Chrome, Safari and Firefox. Each gets ten minutes of play and a screenshot. A grey square over the picture, a missing shadow or a key the browser steals on any of them is a P0.<br>*Test: one screenshot per computer and browser, with the frame rate and the graphics tier written on each (PF14); none shows a broken picture.*

- **Q17 · Off and on, side by side.** Every point about feel (movement, impact, warnings, motion in menus, pay) is shown as one short clip of the same moment twice: once without the point, once with it, next to each other. If nobody who watches can tell which one is on, the point is not done, or it is not needed. Keep the values that won in the clip, in seconds or frames.<br>*Test: one clip per feel point, off left and on right, with the values written under it; a person who did not build it picks the on side.*

### Ready to sell

1. At least two hours of play, measured.
2. Online co-op works between two computers.
3. Finished art and finished sound.
4. The Windows build runs.
5. A stranger can play from start to end.
6. Every upload goes to a private draft page first. It goes public only when a person says so.

## Proof, and when a game differs
_Part 25_

Every game keeps a score sheet with one line per point: yes, no, differs or unknown, and a link to the proof. A yes without proof counts as unproven.

The three lowest points are always the next job.

A game that is meant to be scary or still may mark a point as "differs" and write why. More than five "differs" on groups A to H means it is another kind of game, and it should be judged as one.

If a game scores low on funny, satisfying or curious twice in a row, it gets fixed in one decided way or paused.

[Vote HYPE or SCRAP](https://hyperscrap.com/index.html#vote) on what we build next, or [ask for a change](https://hyperscrap.com/ideas.html).
