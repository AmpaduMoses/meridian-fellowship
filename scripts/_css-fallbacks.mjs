// One-off codemod for task 16.1: insert plain-colour fallbacks before oklch( / color-mix( declarations.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const files = []
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (p.endsWith('.css')) files.push(p)
  }
})(path.join(root, 'src'))

// ---------- colour maths ----------
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)
function oklabToRgb([L, a, b]) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
  const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
  return [r, g, bl].map((v) => Math.min(1, Math.max(0, toGam(v))))
}
function rgbToOklab([r, g, b]) {
  const R = toLin(r), G = toLin(g), B = toLin(b)
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}
const fmtNum = (n) => String(Math.round(n * 100) / 100)
function format({ rgb, a }) {
  const [r, g, b] = rgb.map((v) => Math.round(v * 255))
  if (a >= 0.9995) return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
  return `rgba(${r}, ${g}, ${b}, ${fmtNum(a)})`
}

// ---------- parsing ----------
function splitTop(s, sep) {
  const out = []
  let depth = 0, cur = ''
  for (const ch of s) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (depth === 0 && (sep === ',' ? ch === ',' : /\s/.test(ch))) {
      if (cur.trim() || sep === ',') out.push(cur.trim())
      cur = ''
    } else cur += ch
  }
  if (cur.trim() || sep === ',') out.push(cur.trim())
  return out.filter((x, i) => sep === ',' || x !== '' || i < 0)
}
function matchParen(s, open) {
  let depth = 0
  for (let i = open; i < s.length; i++) {
    if (s[i] === '(') depth++
    if (s[i] === ')') { depth--; if (depth === 0) return i }
  }
  return -1
}

let tokens = {}
const unresolved = []

function evalColor(expr) {
  expr = expr.trim()
  if (expr === 'transparent') return { rgb: [0, 0, 0], a: 0 }
  let m = /^#([0-9a-f]{6})$/i.exec(expr)
  if (m) return { rgb: [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255), a: 1 }
  m = /^#([0-9a-f]{3})$/i.exec(expr)
  if (m) return { rgb: [0, 1, 2].map((i) => parseInt(m[1][i] + m[1][i], 16) / 255), a: 1 }
  if (/^rgba?\(/i.test(expr)) {
    const n = expr.slice(expr.indexOf('(') + 1, -1).split(/[\s,\/]+/).filter(Boolean).map(Number)
    return { rgb: n.slice(0, 3).map((v) => v / 255), a: n[3] ?? 1 }
  }
  m = /^var\(\s*(--[\w-]+)\s*(?:,(.*))?\)$/s.exec(expr)
  if (m) {
    if (tokens[m[1]] !== undefined) return evalColor(tokens[m[1]])
    if (m[2]) return evalColor(m[2])
    return null
  }
  if (expr.startsWith('oklch(')) {
    const inner = expr.slice(6, -1)
    const [main, alpha] = inner.split('/').map((x) => x.trim())
    const [L, C, H] = main.split(/\s+/).map(Number)
    let a = 1
    if (alpha) a = alpha.endsWith('%') ? parseFloat(alpha) / 100 : Number(alpha)
    const h = (H * Math.PI) / 180
    return { rgb: oklabToRgb([L, C * Math.cos(h), C * Math.sin(h)]), a }
  }
  if (expr.startsWith('color-mix(')) {
    const parts = splitTop(expr.slice(10, -1), ',')
    const stops = parts.slice(1).map((p) => {
      const mm = /^(.*?)(?:\s+(\d+(?:\.\d+)?)%)?$/s.exec(p.trim())
      return { color: mm[1].trim(), pct: mm[2] === undefined ? undefined : Number(mm[2]) }
    })
    if (stops.length !== 2) return null
    let [s1, s2] = stops
    if (s1.pct === undefined && s2.pct === undefined) { s1.pct = 50; s2.pct = 50 }
    else if (s1.pct === undefined) s1.pct = 100 - s2.pct
    else if (s2.pct === undefined) s2.pct = 100 - s1.pct
    const c1 = evalColor(s1.color), c2 = evalColor(s2.color)
    if (!c1 || !c2) return null
    const w1 = s1.pct / 100, w2 = s2.pct / 100
    const a = w1 * c1.a + w2 * c2.a
    if (a === 0) return { rgb: [0, 0, 0], a: 0 }
    const l1 = rgbToOklab(c1.rgb), l2 = rgbToOklab(c2.rgb)
    const lab = [0, 1, 2].map((i) => (w1 * c1.a * l1[i] + w2 * c2.a * l2[i]) / a)
    return { rgb: oklabToRgb(lab), a: Math.min(1, a) }
  }
  return null
}

// Replace each top-level colour function in a value with its plain equivalent.
function plainValue(value) {
  let out = '', i = 0
  while (i < value.length) {
    const rest = value.slice(i)
    const m = /^(oklch|color-mix)\(/.exec(rest)
    if (m && (i === 0 || !/[\w-]/.test(value[i - 1]))) {
      const end = matchParen(value, i + m[0].length - 1)
      const expr = value.slice(i, end + 1)
      const c = evalColor(expr)
      if (!c) return null
      out += format(c)
      i = end + 1
    } else { out += value[i]; i++ }
  }
  return out
}

// ---------- token tables for antimeridian.css ----------
function readTokens(block) {
  const t = {}
  for (const m of block.matchAll(/(--am-[\w-]+)\s*:\s*([^;]+);/g)) t[m[1]] = m[2].trim()
  return t
}
const amPath = path.join(root, 'src/styles/antimeridian.css')
const amText = fs.readFileSync(amPath, 'utf8')
const darkBlock = amText.slice(amText.indexOf('.am-root {'), amText.indexOf('}', amText.indexOf('.am-root {')))
const darkTokens = readTokens(darkBlock)
const morningStart = amText.indexOf('.am-root.am-morning {')
const morningBlock = amText.slice(morningStart, amText.indexOf('}', morningStart))
const morningTokens = readTokens(morningBlock)
const hexTokens = {}
for (const [k, v] of Object.entries(darkTokens)) {
  if (!/oklch\(|color-mix\(/.test(v)) continue
  hexTokens[k] = plainValue(v.replace(/\/\s*(\d+)%/, (_, p) => '/ ' + p / 100))
}
// Token values used for resolving var() inside colour functions (dark scope)
const baseResolved = {}
for (const [k, v] of Object.entries(darkTokens)) baseResolved[k] = v
const morningResolved = { ...baseResolved, ...morningTokens }

// ---------- declaration scanner ----------
const stripLead = (s) => s.replace(/^(?:\s|\/\*[\s\S]*?\*\/)*/, '')

function processFile(file) {
  const text = fs.readFileSync(file, 'utf8')
  const isAm = path.resolve(file) === path.resolve(amPath)
  tokens = /DaylightPage/.test(file) ? morningResolved : baseResolved
  const edits = [] // { at, insert }
  let depthParen = 0, segStart = 0, inComment = false
  const prevDeclByBlock = [] // stack of last declarations (prop -> plain?) per block
  prevDeclByBlock.push({})
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (inComment) { if (ch === '*' && text[i + 1] === '/') { inComment = false; i++ } continue }
    if (ch === '/' && text[i + 1] === '*') { inComment = true; i++; continue }
    if (ch === '(') depthParen++
    else if (ch === ')') depthParen--
    else if (depthParen === 0 && (ch === '{' || ch === '}' || ch === ';')) {
      const seg = text.slice(segStart, i)
      if (ch === '{') prevDeclByBlock.push({})
      else if (ch === '}') {
        // last declaration without semicolon
        handle(seg, segStart, i)
        prevDeclByBlock.pop()
      } else handle(seg, segStart, i)
      segStart = i + 1
    }
  }
  function handle(seg, segOffset) {
    const lead = seg.length - stripLead(seg).length
    const body = seg.slice(lead)
    const m = /^([\w-]+)\s*:([\s\S]*)$/.exec(body)
    if (!m) return
    const prop = m[1], value = m[2].trim()
    const cur = prevDeclByBlock[prevDeclByBlock.length - 1]
    const hasModern = /oklch\(|color-mix\(/.test(value)
    if (!hasModern) { cur[prop] = 'plain'; return }
    if (prop.startsWith('--')) return // handled by token pattern
    if (cur[prop] === 'plain') return // already has a fallback
    const plain = plainValue(value)
    if (plain === null) { unresolved.push(`${path.relative(root, file)}: ${prop}: ${value.replace(/\s+/g, ' ')}`); cur[prop] = 'modern'; return }
    cur[prop] = 'modern'
    const at = segOffset + lead
    // indentation of the declaration line
    const lineStart = text.lastIndexOf('\n', at - 1) + 1
    const indent = /^\s*/.exec(text.slice(lineStart, at))[0]
    const sameLine = text.slice(lineStart, at).trim() === ''
    // reindent continuation lines the same way as the original
    const orig = value
    const origLines = orig.split('\n')
    const plainLines = plain.split('\n')
    const decl = `${prop}: ${plainLines.join('\n')};`
    edits.push({ at, insert: decl + (sameLine ? '\n' + indent : ' ') })
  }
  let out = text
  for (const e of edits.sort((a, b) => b.at - a.at)) out = out.slice(0, e.at) + e.insert + out.slice(e.at)

  if (isAm) out = tokenPattern(out)
  if (out !== text) { fs.writeFileSync(file, out); console.log('updated', path.relative(root, file), edits.length) }
}

function tokenPattern(src) {
  // Replace token values in .am-root and .am-morning blocks with hex, then append @supports block.
  const supportsRoot = [], supportsMorning = []
  function rewrite(blockStartMarker, bucket, tokenSource) {
    const start = src.indexOf(blockStartMarker)
    const end = src.indexOf('\n}', start)
    let block = src.slice(start, end)
    block = block.replace(/^(\s*)(--am-[\w-]+)(\s*:\s*)([^;]*?oklch\([^;]*);/gm, (all, ind, name, colon, val) => {
      const hexVal = plainValue(val.replace(/\/\s*(\d+)%/, (_, p) => '/ ' + p / 100).replace(/\s*\/\*.*$/, ''))
      bucket.push(`${ind}${name}: ${val.trim()};`)
      return `${ind}${name}${colon}${hexVal};`
    })
    src = src.slice(0, start) + block + src.slice(end)
  }
  rewrite('.am-root {', supportsRoot)
  rewrite('.am-root.am-morning {', supportsMorning)
  const strip = (l) => l.replace(/;\s*\/\*[\s\S]*$/, ';')
  src += `
/*
 * Modern colour tokens (Requirement 14.5). The base blocks above hold plain hex or rgba
 * values for browsers without oklch(). Browsers that support oklch() take these instead.
 */
@supports (color: oklch(0 0 0)) {
  .am-root {
${supportsRoot.map((l) => '  ' + strip(l)).join('\n')}
  }

  .am-root.am-morning {
${supportsMorning.map((l) => '  ' + strip(l)).join('\n')}
  }
}
`
  return src
}

// Tokens map for dark scope should resolve oklch tokens as-is
for (const f of files) processFile(f)
if (unresolved.length) { console.log('UNRESOLVED:'); unresolved.forEach((u) => console.log(u)) }
