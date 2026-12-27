import { svg, r, rng, num, MONTHS } from './svg.mjs'

const T = {
  dark: { sky: ['#0d1440', '#4a2a78', '#e8683f'], far: '#2c2160', mid: '#1c1748', b: ['#10112e', '#15163a', '#1a1840'], lit: '#ffd36b', off: '#2a2958', road: '#0a0a1c', dash: '#ffd36b', ink: '#fff6e0', snow: '#6d4d94' },
  light: { sky: ['#3fa9f5', '#9bd8ff', '#fff1c9'], far: '#8fb9dc', mid: '#6d9cc7', b: ['#f4e4c8', '#e9d2ae', '#f8efdd'], lit: '#1f6fb2', off: '#cdb891', road: '#3b4250', dash: '#ffffff', ink: '#0c2540', snow: '#ffffff' },
}
const G = 392

const cobalt = (night) => `<g><path d="M4 30Q3 21 14 19L27 17Q36 6 48 5H72Q84 5 95 17L112 20Q121 22 120 32V37H4Z" fill="#ffd21f"/><path d="M32 17Q39 9 49 9H58V17ZM62 9H71Q80 9 88 17H62Z" fill="${night ? '#1b2350' : '#23425f'}"/><path d="M4 28H120" stroke="#1a1a1a" stroke-width="3" stroke-dasharray="5 5"/><rect x="51" y="-2" width="20" height="7" rx="2" fill="#fff"/><g fill="#15151a"><circle cx="28" cy="37" r="9"/><circle cx="96" cy="37" r="9"/></g><g fill="#c9ccd6"><circle cx="28" cy="37" r="4"/><circle cx="96" cy="37" r="4"/></g>${night ? '<path d="M120 26L190 18V44L120 33Z" fill="#ffe9a3" opacity=".35"/>' : ''}</g>`

function tower(x, c, night) {
  return `<g fill="${c}"><path d="M${x - 3} 60H${x + 3}L${x + 7} 200H${x - 7}Z"/><path d="M${x - 1.500} 18H${x + 1.500}V62H${x - 1.500}Z"/><path d="M${x - 14} 186H${x + 14}L${x + 10} 204H${x - 10}Z"/><path d="M${x - 11} 142H${x + 11}L${x + 8} 154H${x - 8}Z"/><path d="M${x - 6} 200L${x - 52} ${G}H${x - 42}L${x} 236L${x + 42} ${G}H${x + 52}L${x + 6} 200Z"/><path d="M${x - 5} 200H${x + 5}V${G}H${x - 5}Z"/></g><circle class="${night ? 'bl' : ''}" cx="${x}" cy="18" r="3.500" fill="#ff4b3e"/>`
}

function hero(d, t, night) {
  const rand = rng('tashkent'), W = 840 / d.weeks.length
  const max = Math.max(...d.weeks.map((w) => w.reduce((s, x) => s + x.n, 0)))
  let far = '', city = '', labels = '', prev = -1
  const stars = night ? Array.from({ length: 90 }, () => [rand() * 840, rand() * 190]).filter(([x, y]) => x > 500 || y < 30 || y > 168).map(([x, y]) => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(0.6 + rand() * 1.200)}" opacity="${r(0.3 + rand() * 0.7)}"/>`).join('') : ''
  for (let x = 0; x < 840; ) {
    const w = 24 + rand() * 40, h = 40 + rand() * 90
    far += `<path d="M${r(x)} ${r(G - h)}h${r(w)}V${G}h${-r(w)}Z"/>`
    x += w
  }
  d.weeks.forEach((w, i) => {
    const sum = w.reduce((s, x) => s + x.n, 0)
    const h = 20 + (sum / max) * 196, x = i * W, y = G - h
    city += `<rect x="${r(x)}" y="${r(y)}" width="${r(W + 0.3)}" height="${r(h)}" fill="${t.b[i % 3]}"/>`
    if (sum > max * 0.6) city += `<path d="M${r(x + W / 2)} ${r(y)}v-14" stroke="${t.b[i % 3]}" stroke-width="2"/>`
    const share = w.filter((x) => x.n).length / w.length
    for (let yy = y + 7, row = 0; yy < G - 8; yy += 10, row++)
      for (const c of [0, 1]) {
        const on = rand() < share * 0.85
        city += `<rect${on && night && rand() < 0.07 ? ` class="f" style="animation-delay:${-r(rand() * 9)}s"` : ''} x="${r(x + 2.800 + c * 6)}" y="${r(yy)}" width="4" height="5" fill="${on ? t.lit : t.off}"/>`
      }
    const m = w[0].m
    if (m !== prev && i < d.weeks.length - 2) {
      if (i) labels += `<text class="m" x="${r(x)}" y="414">${MONTHS[m]}</text>`
      prev = m
    }
  })
  const sun = night
    ? `<path d="M694 50A36 36 0 1 1 658 100A32 32 0 0 0 694 50Z" fill="#fff0c2"/>`
    : `<circle cx="690" cy="86" r="38" fill="#fff6c8"/><g fill="#fff" opacity=".9" class="cl"><path d="M430 104a20 20 0 0 1 36-12 16 16 0 0 1 28 12Z"/><path d="M560 60a14 14 0 0 1 26-8 12 12 0 0 1 20 8Z"/></g>`
  return svg(840, 480, {
    title: `A Tashkent skyline built from ${num(d.total)} contributions, one building per week`,
    fonts: ['U', 'G'],
    css: `.t{font:62px U,sans-serif;fill:${t.ink};letter-spacing:-2px}.s{font:23px G,sans-serif;fill:${t.ink}}.m{font:15px G,sans-serif;fill:#fff;opacity:.85}.f{animation:f 9s steps(1) infinite}@keyframes f{40%{fill:${t.off}}70%{fill:${t.lit}}}.bl{animation:b 1.600s steps(1) infinite}@keyframes b{50%{opacity:.15}}.car{animation:c 15s linear infinite}@keyframes c{from{transform:translate(-200px,422px)}to{transform:translate(860px,422px)}}.cl{animation:d 40s ease-in-out infinite alternate}@keyframes d{to{transform:translateX(120px)}}`,
    body: `<defs><linearGradient id="s" x2="0" y2="1">${t.sky.map((c, i) => `<stop offset="${[0, 0.55, 1][i]}" stop-color="${c}"/>`).join('')}</linearGradient><clipPath id="r"><rect width="840" height="480" rx="16"/></clipPath></defs><g clip-path="url(#r)"><rect width="840" height="400" fill="url(#s)"/><g fill="#fff">${stars}</g>${sun}
<path d="M0 300L90 232L150 262L250 190L330 250L420 206L520 262L610 204L700 252L780 214L840 250V400H0Z" fill="${t.far}"/><path d="M250 190L222 211L246 214L256 226L270 212L282 213ZM610 204L584 220L606 224L618 234L634 218ZM90 232L70 247L92 250L106 240Z" fill="${t.snow}"/>
<g fill="${t.mid}">${far}</g>${tower(586, t.mid, night)}<path d="M40 ${G}V300H52Q56 236 112 232Q168 236 172 300H184V${G}Z" fill="${night ? '#1f6f8f' : '#25a5b8'}"/><path d="M52 300H172M60 278H164M74 256H150" stroke="${night ? '#59b7cf' : '#c9f3f2'}" stroke-width="3"/><path d="M112 232v-14" stroke="${t.mid}" stroke-width="3"/>
${city}<rect y="${G}" width="840" height="88" fill="${t.road}"/><path d="M0 468H840" stroke="${t.dash}" stroke-width="3" stroke-dasharray="26 20" opacity=".8"/>${labels}
<text class="t" x="34" y="86">atom</text><text class="s" x="36" y="122">I build web products in Tashkent.</text><text class="s" x="36" y="152">This city is my last ${num(d.total)} contributions.</text>
<g class="car">${cobalt(night)}</g></g>`,
  })
}

const SHOP = [['#e5352b', '#fff'], ['#ffb000', '#fff'], ['#0f8f7e', '#fff'], ['#2456d6', '#fff'], ['#d63384', '#fff'], ['#ffd21f', '#1a1a1a']]
const WIN = {
  maktabtop: '<path d="M96 146h78v-28l-39-20-39 20Z" fill="#fff"/><path d="M135 98V78l18 6-18 6" fill="#e5352b" stroke="#e5352b"/><path d="M106 122h12v10h-12ZM152 122h12v10h-12ZM127 126h16v20h-16Z" fill="#e5352b"/>',
  kindergo: '<g fill="#e5352b"><rect x="92" y="120" width="26" height="26"/></g><rect x="122" y="120" width="26" height="26" fill="#2456d6"/><rect x="107" y="92" width="26" height="26" fill="#ffb000"/><circle cx="164" cy="133" r="13" fill="#0f8f7e"/>',
  atomjs: '<rect x="88" y="88" width="94" height="58" rx="5" fill="#0b2b27"/><path d="M112 104l-12 13 12 13M158 104l12 13-12 13M141 100l-12 34" fill="none" stroke="#7ff0d8" stroke-width="5" stroke-linecap="round"/>',
  classhub: '<rect x="86" y="86" width="98" height="60" rx="3" fill="#13402f" stroke="#c79a5b" stroke-width="5"/><path d="M100 130V116M116 130V106M132 130V112M148 130V98M164 130V104" stroke="#fff" stroke-width="6"/>',
  blokk: Array.from({ length: 28 }, (_, i) => `<rect x="${94 + (i % 7) * 12}" y="${92 + Math.floor(i / 7) * 13}" width="10" height="11" fill="${['#e5352b', '#ffb000', '#2456d6', '#0f8f7e', '#fff', '#d63384'][(i * 5 + Math.floor(i / 4)) % 6]}"/>`).join(''),
  atomtaxi: `<g transform="translate(73 100)">${cobalt(false)}</g>`,
}
function shop(p, i, t, night) {
  const [c, on] = SHOP[i]
  const stripes = Array.from({ length: 9 }, (_, k) => `<path d="M${15 + k * 26.700} 52h26.700v14a13.300 11 0 0 1-26.700 0Z" fill="${k % 2 ? '#fff' : c}"/>`).join('')
  return svg(270, 204, {
    title: `${p.name}: ${p.what}`,
    fonts: ['U', 'G'],
    css: `.a{font:25px U,sans-serif;fill:${on}}.b{font:16px G,sans-serif;fill:#fff}`,
    body: `<rect width="270" height="204" rx="10" fill="${t.b[1]}"/><rect x="8" y="8" width="254" height="44" rx="6" fill="${c}"/><text class="a" x="135" y="39" text-anchor="middle">${p.name}</text>
<rect x="22" y="56" width="226" height="98" fill="${night ? '#ffdf94' : '#d4effa'}"/>${WIN[p.id]}<path d="M22 154H248" stroke="${night ? '#5b3d2a' : '#8a6a45'}" stroke-width="6"/><path d="M62 72V152M208 72V152" stroke="${t.b[1]}" stroke-width="4"/>${stripes}
<path d="M0 162H270V194a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10Z" fill="${t.road}"/><text class="b" x="135" y="189" text-anchor="middle">${p.what}</text>`,
  })
}

export function build(d, { featured }) {
  const out = {}
  for (const k of ['dark', 'light']) {
    out[`hero-${k}.svg`] = hero(d, T[k], k === 'dark')
    featured.forEach((p, i) => (out[`${p.id}-${k}.svg`] = shop(p, i, T[k], k === 'dark')))
  }
  return out
}
