import { readFileSync } from 'node:fs'

const font = (file) => readFileSync(new URL(`../fonts/${file}.woff2`, import.meta.url)).toString('base64')
const face = (name, file) => `@font-face{font-family:${name};src:url(data:font/woff2;base64,${font(file)}) format("woff2")}`

export const FONTS = {
  M8: face('M8', 'manrope'),
  M6: face('M6', 'manrope5'),
  U: face('U', 'unbounded'),
  G: face('G', 'golos'),
}

export const r = (n) => Math.round(n * 10) / 10
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
export const num = (n) => n.toLocaleString('en-US')
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function rng(seed) {
  let a = [...String(seed)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function svg(w, h, { title, fonts = [], css = '', body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${esc(title)}</title><style>${fonts.map((f) => FONTS[f]).join('')}${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>\n`
}
