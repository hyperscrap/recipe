const {test} = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')

const read = file => fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8')
const recipe = read('RECIPE.md')
const readme = read('README.md')
const instructions = read('AGENTS.md')
const skill = read('skills/game-recipe/SKILL.md')
const plugin = JSON.parse(read('.claude-plugin/plugin.json'))
const index = JSON.parse(read('.claude-plugin/marketplace.json'))
const checks = recipe.split('\n').filter(s => /^- \*\*[A-Z]+\d/.test(s))
const rows = checks.map(s => s.match(/^- \*\*([A-Z]+\d+[a-z]?) · ([^*]+)\*\* (.+?)<br>\*Test: (.+)\*$/))

test('named checks have a stable ID, advice and a single nonempty test', () => {
  assert.ok(checks.length > 0)
  assert.deepEqual(checks.filter((_, i) => !rows[i]), [])
  for (const [line, id, title, advice, proof] of rows) {
    assert.equal(line.split('*Test: ').length, 2, id)
    for (const field of [title, advice, proof]) assert.ok(field.replace(/<br>/g, '').trim(), id)
  }
  const unique = n => new Set(rows.map(r => r[n].trim().toLowerCase())).size
  assert.equal(unique(1), rows.length, 'IDs')
  assert.equal(unique(4), rows.length, 'test instructions')
})

test('point references resolve, including the former K collisions and movement variants', () => {
  const points = new Map(rows.map(([, id, title]) => [id, title]))
  for (const [, id] of (recipe + '\n' + instructions + '\n' + skill).matchAll(/\b([A-Z]{1,4}\d{1,3}[a-z]?)\b/g)) {
    assert.ok(points.has(id), 'unknown check ' + id)
  }
  for (const id of ['GP8a', 'GP8b', 'GP9a', 'GP9b', 'KIT5b', 'QA10', 'DX3', 'LT6']) assert.ok(points.has(id), id)
  assert.match(points.get('KIT2'), /aim/i)
  assert.match(points.get('KIT3'), /contact point/i)
  assert.match(points.get('K3'), /click/i)
  assert.match(recipe, /edge \(KIT2\)/)
})

test('mischief is a first-round question across games and a two-way test outside the vehicle examples', () => {
  const core = recipe.split('## Gameplay\n')[1].split('## Co-op gameplay')[0]
  const start = recipe.split('## Start with one playable moment')[1].split('## Hot Beans')[0]
  const exercise = read('skills/game-recipe/references/field-tests.md').split('## Let a friend get even\n')[1].split('\n## ')[0]
  for (const part of [instructions, readme, start, core, exercise, skill]) assert.match(part, /\bGP36\b/)
  for (const [part, headings] of [
    [start, ['### Improve an existing game today', '### Try a new game', '### Choose the relevant checks']],
    [skill, ['## Improve an existing game', '## Build a new game']]
  ]) {
    for (const heading of headings) {
      const section = part.split(heading + '\n')[1]?.split('\n#')[0]
      assert.match(section ?? '', /\bGP36\b/, heading)
    }
  }
  for (const prompt of readme.match(/^.*raw\.githubusercontent\.com\/hyperscrap\/recipe\/main\/RECIPE\.md.*$/gm).filter(line => /^(Use|Read) /.test(line))) {
    assert.match(prompt, /\bGP36\b/)
  }
  const [, , , move, proof] = rows.find(([, id]) => id === 'GP36')
  assert.match(move, /ordinary move/)
  assert.match(move, /card/)
  assert.match(proof, /Swap roles.*as fast as possible.*without permission/)
  assert.match(exercise, /voice off.*host/)
  assert.match(exercise, /saved progress.*Only the players/)
  assert.match(skill, /field-tests\.md#let-a-friend-get-even/)
  assert.match(skill, /solo-only/)
  assert.match(recipe, /\| "I can't mess with my friends" \| GP36,/)
  assert.match(recipe, /\| "My friend won't let me play" \| GP36, D2, CO11/)
})

test('a port review is reachable from the guide, skill and player complaints', () => {
  const intro = recipe.split('### Choose the relevant checks\n')[1].split('\n## ')[0]
  for (const entry of [intro, readme, skill]) assert.match(entry, /\bWB18\b/)
  const complaints = recipe.split('## When it feels wrong\n')[1].split('\n## ')[0]
  const routes = complaints.split('\n').filter(row => row.startsWith('| "'))
    .map(row => row.split('|')[2].trim().split(', '))
  for (const group of [['WB18', 'QA1', 'Q17'], ['W4', 'Q6', 'K7'], ['AR12', 'LT3', 'LT4']]) {
    assert.ok(routes.some(route => group.every(id => route.includes(id))), group.join(', '))
  }
})

test('the radio exercise travels with the recipe and describes real controls and sound', () => {
  const radio = rows.find(([, id]) => id === 'MU13')
  const guide = read('skills/game-recipe/references/field-tests.md')
    .split('## Walk up to the radio\n')[1].split('\n## ')[0]
  for (const phrase of ['cover art', 'title and genre', 'waveform', 'elapsed and total time', 'bound keys', 'Music setting', 'Walking away']) {
    assert.ok(radio[3].includes(phrase), phrase)
  }
  for (const phrase of ['372 px', '84 px', '56 rounded bars', 'reduced motion', 'changing Music affects only you', 'its drawing stops']) {
    assert.ok(guide.includes(phrase), phrase)
  }
  assert.match(skill, /field-tests\.md#walk-up-to-the-radio/)
  assert.match(recipe, /\| "I can still change the song across the room" \| MU13, MU1, MU15 \|/)
})

test('release, agent prompts and published check count agree', () => {
  const version = recipe.match(/^_The recipe · version (\d+\.\d+\.\d+) · /)?.[1]
  assert.ok(version)
  assert.equal(version, plugin.version)
  assert.ok(readme.includes('Version ' + version + ' includes ' + rows.length + ' individually named checks'))
  assert.equal(index.plugins[0].name, plugin.name)
  assert.ok(skill.includes('name: ' + plugin.name + '\n'))
  const source = 'https://raw.githubusercontent.com/hyperscrap/recipe/main/RECIPE.md'
  for (const text of [instructions, readme, skill]) assert.ok(text.includes(source))
})

test('local quick-start links, anchors and the twelve questions stay in sync', () => {
  const slug = title => title.trim().toLowerCase().replace(/[^\p{Letter}\p{Number} _-]/gu, '').replace(/ /g, '-')
  const anchors = doc => new Set(Array.from(doc.matchAll(/^#+ (.+)$/gm), match => slug(match[1])))
  for (const doc of [readme, instructions, recipe]) {
    for (const [, file, hash] of doc.matchAll(/\]\((RECIPE\.md)?#([^)]+)\)/g)) {
      assert.ok(anchors(file ? recipe : doc).has(hash), hash)
    }
  }
  const twelve = doc => doc.split('## The first twelve\n')[1].split('\n## ')[0].match(/^\d+\. .+$/gm)
  assert.equal(twelve(recipe).length, 12)
  assert.deepEqual(twelve(readme), twelve(recipe))
})

test('the shop, fullscreen and browser checks all route Escape to the top panel first', () => {
  const points = new Map(rows.map(([, id, title, advice, proof]) => [id, {title, advice, proof}]))
  const ids = ['U47', 'WB20', 'WB16', 'WB5']
  const route = recipe.split('\n').find(line => line.startsWith('| "Esc closed the shop'))
  const exercise = read('skills/game-recipe/references/field-tests.md').split('## Close one layer\n')[1].split('\n## ')[0]
  for (const id of ids) {
    assert.ok(route?.includes(id) && exercise.includes(id), id)
    const point = points.get(id)
    assert.match(point.advice, /Esc/)
    assert.match(point.proof, /shop|affordable item/i)
    if (id !== 'U47') assert.match(point.advice, /\bU47\b/)
  }
  for (const id of ['U47', 'WB20']) assert.match(points.get(id).advice, /fresh press.*pause/i)
  for (const check of [/hold Esc/i, /balance/, /pause/, /pointer/, /host/, /controller/]) assert.match(exercise, check)
})

test('closing from pause protects each player and hold to talk stays local to the room', () => {
  const point = id => checks.find(s => s.startsWith('- **' + id + ' · '))
  for (const item of [/Continue first/, /Close game last/, /without scrolling/, /guest/, /host/, /failed save/, /fullscreen/]) {
    assert.match(point('U41'), item)
  }
  assert.match(point('WB13'), /Hyperscrap\.quit\(\).*final save request/)
  for (const item of [/microphone off/, /hold to talk by default/, /rebinding/, /room server/, /distance/, /mute/, /block/, /release/, /loss of focus/, /different room/]) {
    assert.match(point('MP14'), item)
  }
  for (const anchor of ['close-the-game-from-pause', 'hold-to-talk-nearby']) {
    assert.ok(skill.includes('field-tests.md#' + anchor))
  }
})

test('a crew can follow one symptom from the guide to a matching playable test', () => {
  const names = read('skills/game-recipe/references/field-tests.md')
  const points = new Map(rows.map(([,id,,advice,proof]) => [id, advice + ' ' + proof]))
  const covered = new Set()
  const quick = readme.split('\n').filter(line => line.startsWith('| '))
  const routes = recipe.split('## When it feels wrong\n')[1].split('\n## ')[0].split('\n')
  for (const [name, target] of [
    ['Check the same fault twice', /leak/], ['Walk away from the wheel', /autopilot/],
    ['Serve the last drink', /tray/], ['Fit the spare from the shop', /module/],
    ['Take the crew home', /crash/]
  ]) {
    const link = 'field-tests.md#' + name.toLowerCase().replaceAll(' ', '-')
    const symptom = quick.find(line => line.includes(link)).split('|')[1].trim()
    const [ids, ...steps] = names.split('## ' + name + '\n\n')[1].split('\n## ')[0].split('\n\n')
    const route = routes.find(line => line.startsWith('| "' + symptom + '" |'))
    assert.ok(skill.includes(link), name)
    assert.match(steps.join(' '), target)
    assert.deepEqual(route.split('|')[2].trim().split(', '), ids.split(' · '))
    for (const id of ids.split(' · ')) covered.add(id)
  }
  for (const [n, word] of ['pump','lever','litres','drift','intake','draft','soda','oven','plunger','foam','cash','gear','stairs','retry'].entries()) {
    const id = 'S' + (22 + n)
    assert.ok(covered.has(id) && points.get(id).toLowerCase().includes(word), id)
  }
  assert.match(points.get('S32'), /ramp.*one price.*cash and stock/)
  const store = names.split('## Fit the spare from the shop\n')[1].split('\n## ')[0]
  assert.match(store, /player height.*label, prompt and single debit.*whose hands/s)
  assert.match(points.get('S02'), /two touching bags.*last frame.*same bag/)
  assert.match(store, /\(S02\).*last highlighted part.*second buyer/s)
  assert.match(points.get('CO22'), /bluff.*false alarm/)
  assert.match(points.get('CO23'), /decline voice.*muted listener/)
})

test('the farm trip covers both players, the animal, the runway and the actual builds', () => {
  const point = new Map(rows.map(([line, id]) => [id, line]))
  assert.match(point.get('HB32'), /Swap shooter.*cover.*purchase.*escape.*one debit/)
  assert.match(point.get('HB33'), /eyes.*recoil.*Hide names.*both grips/)
  assert.match(point.get('HB34'), /three shots.*same monkey.*two monkeys.*once.*jump.*police/)
  assert.match(point.get('HB35'), /join in flight.*jump off.*partial.*full.*earns nothing/)
  assert.match(point.get('HB36'), /turn back.*invisible wall.*loses the load/)
  assert.match(point.get('HB38'), /during a flight.*18 sacks with 27.*50% higher speed.*one charge/)
  assert.match(point.get('HB39'), /hypnotised pickers.*spiral eyes.*thief nearby.*host credits the load, once/)
  assert.match(point.get('HB37'), /browser, macOS and Windows.*one revision.*reload.*unplayed/)
})

test('a desktop launch respects window size through a save and a room', () => {
  const [, , , advice, proof] = rows.find(([, id]) => id === 'U49')
  assert.match(advice, /resizable window.*launcher.*fullscreen.*Settings.*previous window/)
  assert.match(proof, /macOS and Windows.*new profile.*fullscreen session.*first frame.*save.*smaller window.*friend moves/)
  assert.match(recipe, /"The game took over my screen" \| U49, WB5/)
})

test('one shot has different consequences for each hazard', () => {
  const point = new Map(rows.map(([line, id]) => [id, line]))
  assert.match(point.get('HB40'), /once before the grab.*repeat and take it first.*one drop/)
  assert.match(point.get('HB41'), /just before the search ends.*standing still.*behind cover.*guest.*quiet reward/)
  assert.match(point.get('HB42'), /same spot.*dodge the bite.*open mouth.*swallowed friend/)
  assert.match(point.get('HB43'), /Hide names.*across the belt.*jump.*model changes/)
})
