// Kunlik kontributsiyalar GitHub'ning ochiq kalendaridan olinadi: token kerak emas,
// shuning uchun Action ichida ham ishlaydi.
import { readFileSync, writeFileSync } from 'node:fs'

const USER = 'elbekgiyozov'
const FILE = new URL('../data.json', import.meta.url)

export async function refresh() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
  })
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  const html = await res.text()
  const counts = new Map()
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g))
    counts.set(m[1], m[2] === 'No' ? 0 : Number(m[2].replace(',', '')))
  const days = []
  for (const m of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const date = m[0].match(/data-date="([^"]+)"/)?.[1]
    const id = m[0].match(/ id="([^"]+)"/)?.[1]
    if (date) days.push([date, counts.get(id) ?? 0])
  }
  if (days.length < 360) throw new Error(`Kalendar o'qilmadi: ${days.length} kun`)
  days.sort((a, b) => (a[0] < b[0] ? -1 : 1))
  writeFileSync(FILE, JSON.stringify(days))
}

export function load() {
  const days = JSON.parse(readFileSync(FILE, 'utf8')).map(([date, n]) => ({
    date, n, wd: new Date(date + 'T00:00:00Z').getUTCDay(), m: Number(date.slice(5, 7)) - 1,
  }))
  const weeks = []
  for (const d of days) {
    if (!weeks.length || d.wd === 0) weeks.push([])
    weeks.at(-1).push(d)
  }
  let run = 0, streak = 0
  for (const d of days) streak = Math.max(streak, (run = d.n ? run + 1 : 0))
  return {
    days, weeks, streak,
    total: days.reduce((s, d) => s + d.n, 0),
    active: days.filter((d) => d.n).length,
    best: days.reduce((a, b) => (b.n > a.n ? b : a)),
  }
}
