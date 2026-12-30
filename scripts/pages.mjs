// Writes one HTML file per route so GitHub Pages serves each URL with a 200
// status and its own metadata. Runs after `vite build`.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { siteUrl, pages } = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo.json'), 'utf8'))
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const replace = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`pages.mjs: ${pattern} not found in dist/index.html`)
  return html.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`)
}

const attr = (selector, name) => new RegExp(`(<[^>]*${selector}[^>]*${name}=")[^"]*(")`)

for (const [route, { file, title, description }] of Object.entries(pages)) {
  const url = siteUrl + route
  let html = template
  html = replace(html, /(<title>)[^<]*(<\/title>)/, title)
  html = replace(html, attr('name="description"', 'content'), description)
  html = replace(html, attr('rel="canonical"', 'href'), url)
  html = replace(html, attr('property="og:title"', 'content'), title)
  html = replace(html, attr('property="og:description"', 'content'), description)
  html = replace(html, attr('property="og:url"', 'content'), url)
  fs.writeFileSync(path.join(dist, file), html)
  console.log(`pages: ${route} -> dist/${file}`)
}
