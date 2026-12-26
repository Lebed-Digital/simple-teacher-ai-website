// Turns a question list in content/printables/<id>.json into a printable PDF:
// one page per list, then cut-apart cards (10 to a page).
// Run by hand when the questions change (it needs Chrome and an internet connection for the fonts):
//   node scripts/make-printable.mjs morning-meeting-jan-feb
// The PDF is committed, so the normal site build does not need Chrome.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const id = process.argv[2]
if (!id) throw new Error('Which printable? e.g. node scripts/make-printable.mjs morning-meeting-jan-feb')
const data = JSON.parse(readFileSync(path.join(root, 'content/printables', `${id}.json`), 'utf8'))

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe']
  .find((p) => p && existsSync(p))
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const PER_PAGE = 10
const chunks = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n))
const footer = '<footer><span>simpleteacherai.com</span><span>Free to print for your own classroom</span></footer>'

const listPage = (l) => `<section class="page list" style="--c:${l.color};--t:${l.tint}">
<header><p class="kicker">Morning meeting</p><h1>${esc(l.name)}: ${l.questions.length} questions</h1><p class="intro">${esc(l.intro)}</p></header>
<ol>${l.questions.map((q) => `<li><span>${esc(q)}</span></li>`).join('')}</ol>${footer}</section>`

const cardPages = (l) => chunks(l.questions, PER_PAGE).map((qs, page) => `<section class="page cards" style="--c:${l.color};--t:${l.tint}">
<div class="grid">${qs.map((q, i) => `<div class="card"><p class="tag">${esc(l.name)} · Card ${page * PER_PAGE + i + 1}</p><p class="q">${esc(q)}</p><p class="site">simpleteacherai.com</p></div>`).join('')}</div></section>`).join('\n')

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(`${data.title}: ${data.subtitle}`)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Figtree:wght@400;600;700&display=block" rel="stylesheet">
<style>
@page { size: Letter; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Figtree, Arial, sans-serif; color: #1e1d26; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 8.5in; height: 11in; overflow: hidden; break-after: page; position: relative; }
.page:last-child { break-after: auto; }
.list { padding: 0.6in 0.7in 0.5in; display: flex; flex-direction: column; }
.list header { border-top: 6pt solid var(--c); padding-top: 0.18in; }
.kicker { color: var(--c); font-size: 10pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
h1 { font-family: Fraunces, Georgia, serif; font-size: 30pt; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; color: #14131a; margin-top: 4pt; }
.intro { font-size: 11.5pt; line-height: 1.45; color: #56555f; margin-top: 7pt; max-width: 6.7in; }
ol { list-style: none; counter-reset: n; flex: 1; display: flex; flex-direction: column; justify-content: space-between; margin: 0.24in 0 0.2in; }
li { counter-increment: n; display: flex; align-items: center; gap: 0.16in; font-size: 13.5pt; line-height: 1.3; }
li::before { content: counter(n); flex: none; width: 0.33in; height: 0.33in; border-radius: 50%; background: var(--t); color: var(--c); font-size: 10.5pt; font-weight: 700; display: grid; place-items: center; }
footer { display: flex; justify-content: space-between; border-top: 0.75pt solid #dedde4; padding-top: 7pt; font-size: 9pt; font-weight: 600; color: #56555f; }
.cards { padding: 0.5in 0.45in; }
.grid { height: 100%; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(${PER_PAGE / 2}, 1fr); border-top: 1pt dashed #9b9aa5; border-left: 1pt dashed #9b9aa5; }
.card { border-right: 1pt dashed #9b9aa5; border-bottom: 1pt dashed #9b9aa5; padding: 0.16in 0.24in 0.13in; display: flex; flex-direction: column; justify-content: space-between; }
.tag { color: var(--c); font-size: 9pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
.q { font-family: Fraunces, Georgia, serif; font-size: 18pt; font-weight: 600; line-height: 1.22; color: #14131a; text-wrap: balance; }
.site { font-size: 7.5pt; font-weight: 600; color: #85848e; }
</style></head><body>
${data.lists.map(listPage).join('\n')}
${data.lists.map(cardPages).join('\n')}
</body></html>`

if (html.includes('—')) throw new Error('Em dash in the printable')
const work = mkdtempSync(path.join(tmpdir(), 'printable-'))
const page = path.join(work, `${id}.html`)
writeFileSync(page, html)
const out = path.join(root, data.file)
mkdirSync(path.dirname(out), { recursive: true })
const started = Date.now()
const r = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${path.join(work, 'profile')}`,
  '--virtual-time-budget=15000', '--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL(page).href], { encoding: 'utf8', timeout: 90000 })
if (!existsSync(out) || statSync(out).mtimeMs < started - 1000) throw new Error(`Chrome did not write the PDF: ${r.stderr}`)
console.log(`make-printable: ${data.file} (${Math.round(statSync(out).size / 1024)} KB, ${data.lists.reduce((n, l) => n + l.questions.length, 0)} questions)`)
