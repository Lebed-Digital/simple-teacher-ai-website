// Writes a ready-made HTML file for every idea, blog post, and list page into dist/ after `vite build`.
// Why: the site is a React app, so without this every URL first sends the homepage's title, description
// and an empty page. Link previews (Facebook, LinkedIn, texts) and many AI search tools never run the
// page's code, so they only ever saw the homepage. Now each URL sends its own title, description,
// canonical link and readable text. React still takes over the page as before.
// Runs automatically as the last step of `npm run build`. Nothing to do by hand when a batch is added.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { parse as parseYaml } from 'yaml'
import { marked } from 'marked'

const SITE = 'https://www.simpleteacherai.com'
const root = new URL('..', import.meta.url)
const read = (p) => readFileSync(new URL(p, root), 'utf8')

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const template = read('dist/index.html')
const ROOT_DIV = '<div id="root"></div>'
if (!template.includes(ROOT_DIV)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html')

// Swap one tag in the template, and fail loudly if it is missing so a changed index.html can't ship stale tags.
function swap(html, re, replacement, what) {
  if (!re.test(html)) throw new Error(`prerender: ${what} not found in dist/index.html`)
  return html.replace(re, replacement)
}

function render({ path, title, description, type = 'website', jsonLd, body }) {
  const url = `${SITE}${path}`
  let html = template
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`, '<title>')
  html = swap(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`, 'meta description')
  html = swap(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${esc(url)}" />`, 'canonical')
  html = swap(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${type}" />`, 'og:type')
  html = swap(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${esc(url)}" />`, 'og:url')
  html = swap(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`, 'og:title')
  html = swap(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`, 'og:description')
  html = swap(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`, 'twitter:title')
  html = swap(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`, 'twitter:description')
  if (jsonLd) {
    // Same id the React pages use (useSeoMeta), so React replaces it instead of adding a second copy.
    const ld = JSON.stringify(jsonLd).replace(/</g, '\\u003c')
    html = html.replace('</head>', `  <script id="page-jsonld" type="application/ld+json">${ld}</script>\n  </head>`)
  }
  const nav = '<nav><a href="/">Simple Teacher AI</a> · <a href="/ideas">All ideas</a> · <a href="/blog">Blog</a> · <a href="/#newsletter">Newsletter</a></nav>'
  return html.replace(ROOT_DIV, `<div id="root"><div class="prerender">${nav}<main>${body}</main></div></div>`)
}

let count = 0
function write(path, page) {
  const dir = new URL(`dist${path}/`, root)
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), render({ path, ...page }))
  count++
}

// ---------- Ideas ----------
const ideas = JSON.parse(read('src/ideas/ideas.json'))
const ideaLink = (i) => `<li><a href="/ideas/${esc(i.slug)}">${esc(i.title)}</a></li>`

for (const [index, idea] of ideas.entries()) {
  const related = ideas.filter((i) => i.category === idea.category && i.id !== idea.id).slice(0, 3)
  const prev = ideas[index - 1]
  const next = ideas[index + 1]
  const segments = idea.segments
    .map((s) => (s.type === 'note' ? s.html : `<h2>${esc(s.label)}</h2>\n<pre>${esc(s.text)}</pre>`))
    .join('\n')
  const body = `<article>
<h1>${esc(idea.title)}</h1>
<p>${esc(idea.summary)}</p>
<ul>
<li>Category: ${esc(idea.category)}</li>
<li>Grades: ${esc(idea.grades)}</li>
<li>Subject: ${esc(idea.subjects.length ? idea.subjects.join(', ') : 'Any subject')}</li>
<li>Takes about: ${esc(idea.time)}</li>
<li>Tool: ${esc(idea.tool)}</li>
</ul>
${segments}
<h2>We tested it</h2>
${idea.verdictDetail ? `<p>Result: ${esc(idea.verdictDetail)}.</p>` : ''}
${idea.testHtml}
${idea.sourcesHtml ? `<h2>Sources</h2>\n${idea.sourcesHtml}` : ''}
<p>Never put student names or identifying details into an AI tool, and use the tool your district approved.</p>
</article>
${related.length ? `<h2>More ${esc(idea.category.toLowerCase())} ideas</h2>\n<ul>${related.map(ideaLink).join('')}</ul>` : ''}
<ul>${prev ? `<li>Previous: <a href="/ideas/${esc(prev.slug)}">${esc(prev.title)}</a></li>` : ''}${next ? `<li>Next: <a href="/ideas/${esc(next.slug)}">${esc(next.title)}</a></li>` : ''}</ul>`

  // Title, description and JSON-LD match src/ideas/IdeaPage.tsx.
  write(`/ideas/${idea.slug}`, {
    title: `${idea.title} | Simple Teacher AI`,
    description: `${idea.summary} ${idea.status === 'untested' ? '' : `We tested it: ${idea.verdict.toLowerCase()}.`}`.trim(),
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: idea.title,
      description: idea.summary,
      datePublished: idea.date,
      author: { '@type': 'Person', name: 'Gregory Lebed' },
      publisher: { '@type': 'Organization', name: 'Simple Teacher AI' },
      mainEntityOfPage: `${SITE}/ideas/${idea.slug}`,
    },
    body,
  })
}

// Title and description match src/ideas/IdeasPage.tsx.
const categories = [...new Set(ideas.map((i) => i.category))]
write('/ideas', {
  title: `${ideas.length} Tested AI Ideas for Teachers | Simple Teacher AI`,
  description: `Copy-and-paste AI prompts for teachers. All ${ideas.length} were run on a sample class and checked line by line, with notes on what the AI got wrong.`,
  body: `<h1>${ideas.length} tested AI ideas for teachers</h1>
<p>Copy-and-paste prompts for planning, differentiation, feedback, and parent emails. Each one was run on a sample class, with notes on what the AI got wrong.</p>
${categories.map((c) => `<h2>${esc(c)}</h2>\n<ul>${ideas.filter((i) => i.category === c).map(ideaLink).join('')}</ul>`).join('\n')}`,
})

// ---------- Blog ----------
// Same parsing as src/blog/posts.ts (that file uses Vite-only imports, so it can't be loaded here).
const posts = readdirSync(new URL('posts/', root))
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const raw = read(`posts/${f}`)
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
    const fm = m ? parseYaml(m[1]) ?? {} : {}
    return {
      slug: f.replace(/\.md$/, ''),
      title: fm.title,
      subtitle: fm.subtitle,
      excerpt: fm.excerpt,
      date: fm.date,
      html: marked.parse(m ? m[2] : raw, { async: false }),
      faq: fm.faq ?? [],
    }
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1))

for (const post of posts) {
  if (!post.title || !post.excerpt) throw new Error(`prerender: post ${post.slug} is missing a title or excerpt`)
  const faq = post.faq.length
    ? `<h2>Frequently asked questions</h2>\n${post.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n')}`
    : ''
  // Title, description and JSON-LD match src/blog/BlogPostPage.tsx.
  write(`/blog/${post.slug}`, {
    title: `${post.title} | Simple Teacher AI`,
    description: post.excerpt,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      author: { '@type': 'Person', name: 'Gregory Lebed' },
      publisher: { '@type': 'Organization', name: 'Simple Teacher AI' },
      mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    },
    body: `<article>\n<h1>${esc(post.title)}</h1>\n<p>${esc(post.subtitle)}</p>\n${post.html}\n${faq}\n</article>`,
  })
}

// Title and description match src/blog/BlogListPage.tsx.
write('/blog', {
  title: 'Blog | Simple Teacher AI',
  description: 'Practical, honest AI advice for teachers: what actually saves time, what to avoid, and how to keep student information private.',
  body: `<h1>Blog</h1>\n<ul>${posts.map((p) => `<li><a href="/blog/${esc(p.slug)}">${esc(p.title)}</a>: ${esc(p.excerpt)}</li>`).join('')}</ul>`,
})

// ---------- Guide ----------
// Title and description match src/blog/GuidePage.tsx.
write('/guide', {
  title: 'ChatGPT Starter Guide for Teachers | Simple Teacher AI',
  description: 'Download a free one-page ChatGPT starter guide for teachers with practical classroom prompts and student privacy reminders.',
  body: `<h1>ChatGPT Starter Guide for Teachers</h1>
<p>New to ChatGPT? Start simple. This free one-page guide gives teachers 10 practical ways to use ChatGPT for real classroom tasks, plus an important reminder about protecting student privacy.</p>
<p><a href="/chatgpt-teacher-guide.pdf">Download the free guide (PDF)</a></p>`,
})

console.log(`prerender: wrote ${count} pages (${ideas.length} ideas, ${posts.length} posts, 3 list pages)`)
