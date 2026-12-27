# Twelve playtests you can run today

Choose a question someone playing your game can answer. Keep screenshots, timings and player observations separate. For a before and after comparison, use the same build settings and change one thing. A second attempt by the same person measures practice too.

## The object floats

AS13 · KIT3

**Try it.** Pick up a familiar object, turn, stop and put it down. Film from the side. Repeat with a jump or a friend lifting the carrier while the object is still held. In co-op, check both views. Pause on the last held frame and the first free frame.

**Look for** a gap at the grip, a prop passing through the player or a jump on release. Watch the frame where the animation changes.

**Keep the fix if** the object sits where the character holds it through the turn and interruption, releases once and lands at the same target as before. Leave aim and collision alone when only the drawing is wrong.

## A friend joined and stood still

CO17 · MP5 · CO3

**Try it.** Invite someone new halfway through a shared task. Let the host keep working without instructions. Mark invitation, control, first change to a shared object and the first choice that changes the host's next move. Let the guest leave.

**Look for** the distinction between being connected, being able to act and knowing what to do. Ask what was already done when the guest arrived. Record help and unfinished work. If the host finishes alone, record that outcome.

**Keep the fix if** a fresh guest can tell what remains, make a useful choice and leave the job playable. Two automated clients can verify shared state. Understanding stays unknown until a person tries.

**What counts as evidence**

- MP5 measures invitation to influence over the same object in under a minute. Report the actual interval. If timing or shared influence is missing, the result is unknown even when both clients connected.
- CO17 needs a new player joining an unfinished task, contributing without directions and leaving it playable. A scripted passenger cannot demonstrate understanding.
- CO3 needs people to swap roles and describe where each partner changed their plan. Differences between two automated runs only describe those runs.

## Nothing happens at the start

QA8 · GP3 · U48

**Try it.** Give a first-time player the link or launch icon and stay quiet. Mark the click, the first input the game accepts and the first change the player notices. Repeat the task with a different target after help disappears.

**Look for** waiting before control, a missed input or uncertainty after control. Note the device and whether the hint matches the actual binding. Keep a stalled attempt in the results.

**Keep the fix if** another newcomer can reach and repeat the first action. Report both waits separately. A fast load alone leaves discovery untested.

## The jump feels late

GP9b · PF13

**Try it.** Pick a ledge the player actually uses. Record an early press, one at the edge and a late press. Replay the same inputs at two supported update rates and include a stop before the ledge.

**Look for** which press was accepted, the takeoff frame, where the feet land and how far the character slides. Compare distance in the game's own units and time in milliseconds.

**Keep the fix if** the intended presses work at both rates, a deliberate miss still misses and the player can stop where the task demands. Ask a person how the jump feels before claiming that changed.

## One click buys twice

U47 · U48

**Try it.** Use a disposable game shop with no real purchases. Hold the confirm input while a dialog closes over a second action. Try a remapped key and the other supported input devices.

**Look for** two consequences from a single press or a prompt naming the previous key. Record the balance and selected item before the press, after the transition and after release.

**Keep the fix if** a single press changes the balance once, the prompt matches the current control and a new press still works immediately.

## The face disappears on a phone

CH6 · CH9

**Try it.** Capture the same action in two different emotional states from the normal camera. Show each full frame at the smallest size people will see, including a rear view if the player usually faces away.

**Look for** what a viewer who has never seen the scene can name without the caption. Record mistaken readings. If the face occupies only a few pixels, try changing the pose before adding detail.

**Keep the fix if** fresh viewers can distinguish the intended states at that size. A close-up is useful for drawing the face. Only the actual framing tests whether it reads.

## A delivery vanishes on reload

QA3 · QA5

**Try it.** Make a disposable test save. Count items waiting, in transit and already credited. Complete one delivery without interruption. Repeat from the same state and reload just before and just after credit. In co-op, swap who delivers.

**Look for** the same item in two places, an extra payment or a missing load. Compare each player's view after reconnecting and record each delivery and payment.

**Keep the fix if** each unit ends in one place and the balance and work remaining agree with the uninterrupted run. Skip the second seat for a solo game.

## I have an idea but no game yet

N1 · GP3 · QA10

**Try it.** Write the player's choice in one sentence. Build just enough to try two approaches and see a different consequence. Let people stop or retry without a prize.

**Look for** the first thing someone tries again when free to stop. Ask what they expected to change on the second attempt. If they stop, keep the reason in their own words.

**Keep the idea if** someone can explain the decision and deliberately change the outcome. A working prototype proves a choice is possible. Whether someone wants another turn needs a player.

## Hold for help during play

G3 · GP7

**Try it.** Let a returning player take a new tool. Hold H while moving between two objects. Move the camera and release H. Rebind the action and try again. While holding help, open a menu, open chat or switch windows. Try each interruption separately where supported. Use the equivalent input on each supported device.

**Look for** hints next to the right objects, a visible target and uninterrupted control. No label should cover the next action or remain after release or an interruption. In co-op, let a guest rejoin behind the player. Ask the player to find them using the name, distance and arrow. A solo player should see no empty roster.

**Keep the fix if** the returning player can release help and use the tool without losing any input. In co-op they can also find their friend.

## Close one layer

U47 · WB15 · WB16

**Try it.** Open the shop in the actual game window. Hold Esc while standing beside a purchasable item. Release it and walk away.

**Look for** a single change. Check that the purchase count stays put, the camera follows and no pause page appears. A second press can pause. Repeat from a nested confirmation, with a controller and inside the portal where supported. Test pointer release just before and just after the key.

**Keep the fix if** each press goes back a single step. If the browser requires a click to regain control, check that this click does nothing else.

## When friends arrive

CO18 · MP12

**Try it.** Repeat the same route and seed with each supported crew size from one to four. Record time to first upgrade and finish, what each player did, and any stretch with nothing to do. Join halfway through a delivery, drop a player and reconnect. Check a saved game too.

**Look for** a decision for everyone. A coordinated group keeps a useful lead. If a full crew skips a decision, change one future task and replay.

**Keep the fix if** each seat counts once. A disconnect must never erase progress, double a payout, change an accepted price or strand the last player.

## Try each graphics step

U43 · U62 · U63 · G3

**Try it.** Face a busy scene. In Settings, try Potato, Low, Medium, High and Ultra on the Graphics row where supported. Keep the view still. On a small screen try 75%, 100%, 125% and 150% on the separate UI size row. At 150%, use Keys to change the interact key. Go Back one step at a time, then approach a usable object while holding H.

**Look for** a light highlight on each selection and a line under Graphics that describes the visible change. Compare screenshots, frame times and memory use. Check that you can reach every row and that the new key appears beside the target. In co-op, check a moving friend’s name, direction and distance.

**Keep the fix if** the weakest supported device stays playable, the menu fits at each UI size and the player can change one thing and get straight back to the same room. Reopen the game and verify the manual choice survives. Skip graphics steps the game cannot distinguish.

## Record a result

- Game, build, device, input and number of people or automated clients
- What the player tried and what should happen
- What happened, with a time or a frame from each relevant view
- One change, what stayed fixed and the result on the same task
- What would rule out the change and what still needs a person or another device

The Game Recipe by Hyperscrap (github.com/hyperscrap/recipe) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
