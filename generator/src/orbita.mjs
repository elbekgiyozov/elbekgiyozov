import { svg, r, num } from './svg.mjs'

const T = {
  dark: { bg: '#0a0b0f', ink: '#ecedf1', mute: '#a5a9b6', line: '#2b2f3a', orb: '#5a4038', card: '#14161c', hot: '#ff6a3d', low: '#3a2620' },
  light: { bg: '#fff4ee', ink: '#17120f', mute: '#6b574d', line: '#efcfc0', orb: '#e9ab93', card: '#ffffff', hot: '#f04e1d', low: '#f6cdbb' },
}

function hero(d, t) {
  const cx = 416, cy = 218, r0 = 92
  const bars = d.days.map((x, i) => {
    const a = (i / d.days.length) * Math.PI * 2 - Math.PI / 2
    const len = x.n ? 7 + Math.sqrt(x.n / d.best.n) * 62 : 3
    const [c, s] = [Math.cos(a), Math.sin(a)]
    return `<path d="M${r(cx + c * r0)} ${r(cy + s * r0)}L${r(cx + c * (r0 + len))} ${r(cy + s * (r0 + len))}" stroke="${x.n ? t.hot : t.low}" opacity="${x.n ? r(0.45 + 0.55 * Math.min(1, x.n / 20)) : 1}"/>`
  }).join('')
  let electrons = ''
  const orbits = [[395, 100, -15, 17], [395, 100, 15, 23]].map(([rx, ry, rot, dur], i) => {
    const path = `M${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0`
    const dots = [0, 0.5].map((o) => `<circle r="9" stroke="${t.bg}" stroke-width="4" fill="${i === 1 ? t.ink : t.hot}"><animateMotion dur="${dur}s" begin="${-r(dur * (o + 0.13 * i))}s" repeatCount="indefinite" path="${path}"/></circle>`).join('')
    electrons += `<g transform="translate(${cx} ${cy}) rotate(${rot})">${dots}</g>`
    return `<g transform="translate(${cx} ${cy}) rotate(${rot})"><path d="${path}" fill="none" stroke="${t.orb}" stroke-width="1.5"/></g>`
  }).join('')
  return svg(840, 520, {
    title: `atom — ${num(d.total)} contributions in the last year drawn as a ring`,
    fonts: ['M8', 'M6'],
    css: `.w{font:260px M8,sans-serif;fill:${t.ink};letter-spacing:-14px}.s{font:25px M6,sans-serif;fill:${t.mute}}.k{font:27px M8,sans-serif;fill:${t.ink}}.n{animation:p 4s ease-in-out infinite;transform-origin:${cx}px ${cy}px}@keyframes p{50%{transform:scale(1.09)}}`,
    body: `<rect width="840" height="520" rx="22" fill="${t.bg}"/>${orbits}
<text class="w" x="264" y="308" text-anchor="end">at</text><text class="w" x="560" y="308">m</text>
<g stroke-width="1.7" stroke-linecap="round">${bars}</g>
<circle class="n" cx="${cx}" cy="${cy}" r="46" fill="${t.hot}"/>${electrons}
<text class="k" x="36" y="452">Elbek Giyozov</text><text class="s" x="36" y="486">I build web products in Tashkent</text>
<text class="k" x="804" y="452" text-anchor="end">${num(d.total)} contributions</text><text class="s" x="804" y="486" text-anchor="end">one ray for each day of the year</text>`,
  })
}

function tile(p, i, t) {
  const f = Math.min(1, p.commits / 300), R = 40, C = 2 * Math.PI * R
  return svg(410, 132, {
    title: `${p.name}: ${p.what}`,
    fonts: ['M8', 'M6'],
    css: `.a{font:29px M8,sans-serif;fill:${t.ink}}.b{font:18px M6,sans-serif;fill:${t.mute}}.c{font:21px M8,sans-serif;fill:${t.ink}}.o{animation:o ${9 + i * 1.7}s linear infinite;transform-origin:66px 66px}@keyframes o{to{transform:rotate(360deg)}}`,
    body: `<rect x=".75" y=".75" width="408.5" height="130.5" rx="18" fill="${t.card}" stroke="${t.line}" stroke-width="1.5"/>
<circle cx="66" cy="66" r="${R}" fill="none" stroke="${t.low}" stroke-width="5"/><circle cx="66" cy="66" r="${R}" fill="none" stroke="${t.hot}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${r(C * f)} ${r(C)}" transform="rotate(-90 66 66)"/>
<g class="o"><circle cx="66" cy="${66 - R}" r="7" fill="${t.ink}"/></g><text class="c" x="66" y="73.500" text-anchor="middle">${p.commits}</text>
<text class="a" x="126" y="62">${p.name}</text><text class="b" x="126" y="92">${p.what}</text>`,
  })
}

export function build(d, { featured }) {
  const out = {}
  for (const k of ['dark', 'light']) {
    out[`hero-${k}.svg`] = hero(d, T[k])
    featured.forEach((p, i) => (out[`${p.id}-${k}.svg`] = tile(p, i, T[k])))
  }
  return out
}
