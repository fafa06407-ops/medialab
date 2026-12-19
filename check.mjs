// Run with node --test check.mjs. No browser, network or npm modules needed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Script, runInNewContext} from 'node:vm'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const js = html.split('<script>')[1].split('</script>')[0]

// Evaluate just the app's pure helpers. The full UI is checked in a browser.
function helper(name) {
  const start = js.indexOf('function ' + name + '(')
  assert.notEqual(start, -1)
  const end = js.indexOf('\n}', start)
  assert.ok(end > start)
  return js.slice(start, end + 2)
}
const api = runInNewContext([
  "let lang=0; const t=(...strings)=>strings[lang];",
  ...['luminance','contrastRatio','csvField','catalog'].map(helper),
  '({contrastRatio, csvField, catalog, choose:i=>{lang=i}})'
].join('\n'))

test('HTML has a standalone, syntactically valid script', () => {
  new Script(js)
  assert.doesNotMatch(html, /<(script|link|img)\b[^>]*(src|href)=["'](?:https?:)?\/\//i)
})
test('there are six named resources across three languages', () => {
  for (let lang=0;lang<3;lang++) {
    api.choose(lang)
    const entries=api.catalog()
    assert.equal(entries.length,6)
    assert.equal(new Set(entries.map(entry=>entry[1])).size,6)
    for(const type of [1,2,3]) assert.equal(entries.filter(e=>e[0]===type).length,2)
    for(const entry of entries) assert.ok(entry.slice(1).every(value=>value.trim()))
  }
})
test('contrast is symmetric, bounded and uses linear-light values', () => {
  assert.equal(api.contrastRatio('#ffffff','#000000'),21)
  assert.equal(api.contrastRatio('#ffffff','#ffffff'),1)
  assert.equal(api.contrastRatio('#142237','#fff9e9'),api.contrastRatio('#fff9e9','#142237'))
  assert.ok(api.contrastRatio('#767676','#ffffff')>4.5)
  assert.ok(api.contrastRatio('#777777','#ffffff')<4.5)
})
test('shot exports quote punctuation and preserve Arabic characters', () => {
  assert.equal(api.csvField('لقطة, "قريبة"'),'"لقطة, ""قريبة"""')
  assert.equal(api.csvField('A\nB'),'"A\nB"')
  for (const text of ['=1+2',' +2','@name','\t-6']) {
    assert.equal(api.csvField(text),'"\''+text+'"')
  }
})
