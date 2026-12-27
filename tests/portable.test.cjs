const {test} = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const root = path.resolve(__dirname, '..')
const relative = 'skills/game-recipe'
const read = p => fs.readFileSync(p, 'utf8')
const manual = read(path.join(root, 'RECIPE.md'))
const guide = read(path.join(root, 'README.md'))
const site = 'references/field-tests.md'
const anchor = text => text.toLowerCase().replace(/[^\p{Letter}\p{Number} -]/gu, '').trim().replace(/ /g, '-')

test('a standalone project install includes the playtests and resolves their links offline', t => {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), 'recipe-install-'))
  t.after(() => fs.rmSync(project, {recursive: true, force: true}))
  const target = path.join(project, '.agents/skills/game-recipe')
  fs.cpSync(path.join(root, relative), target, {recursive: true})
  assert.equal(fs.existsSync(path.resolve(target, '../../RECIPE.md')), false)
  const skill = read(path.join(target, 'SKILL.md'))
  const ref = read(path.join(target, site))
  assert.ok(skill.includes('](' + site + ')'))
  const links = text => Array.from(text.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g), m => m[1])
  for (const [dir, body] of [[target, skill], [path.join(target, 'references'), ref]]) {
    for (const link of links(body).filter(p => !p.startsWith('https:'))) {
      const file = fs.realpathSync(path.resolve(dir, link))
      assert.ok(file.startsWith(fs.realpathSync(target) + path.sep), link)
    }
  }
  const name = skill.match(/^name: (.+)$/m)[1]
  assert.equal(path.basename(target), name)
  assert.ok(read(path.join(target, 'agents/openai.yaml')).includes('$' + name))
  assert.ok(guide.includes('github.com/hyperscrap/recipe/tree/main/' + relative))
})

test('every short playtest points to real checks and can be reached from the quick start', () => {
  const text = read(path.join(root, relative, site))
  const checks = new Set(Array.from(manual.matchAll(/^- \*\*([A-Z]+\d+[a-z]?) ·/gm), m => m[1]))
  const entries = text.split(/^## /m).slice(1).filter(s => /\n\n[A-Z]+\d+[a-z]? · /.test(s))
  const refs = new Set()
  for (const e of entries) {
    const [title, ids, attempt, observation, result] = e.split('\n\n')
    assert.ok(attempt && observation && result, title)
    for (const id of ids.split(' · ')) assert.ok(checks.has(id), title + ': ' + id)
    refs.add(anchor(title))
  }
  assert.equal(refs.size, 21)
  for (const name of ['let-a-friend-get-even', 'check-the-same-fault-twice', 'walk-away-from-the-wheel', 'serve-the-last-drink', 'fit-the-spare-from-the-shop', 'take-the-crew-home', 'close-the-game-from-pause', 'hold-to-talk-nearby', 'walk-up-to-the-radio', 'hold-for-help-during-play', 'close-one-layer', 'when-friends-arrive', 'try-each-graphics-step']) {
    assert.ok(refs.has(name) && guide.includes(site + '#' + name))
  }
  assert.ok(guide.includes('](' + relative + '/' + site + ')'))
  const skill = read(path.join(root, relative, 'SKILL.md'))
  for (const doc of [guide, skill]) {
    for (const m of doc.matchAll(/field-tests\.md#([a-z-]+)/g)) assert.ok(refs.has(m[1]), m[1])
  }
})
