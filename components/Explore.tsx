'use client'
import { useState } from 'react'
import { siApplemusic, siClaude, siGoogle, siNetflix, siSpotify, siYoutube } from 'simple-icons'

type Access = 'open' | 'household' | 'team' | 'check'

const access: Record<Access, { label: string; note: string; tone: string }> = {
  open: { label: 'Eligible family plans', note: 'Sharing is subject to the provider’s family-group rules and regional requirements.', tone: 'bg-[#e3f4ec] text-ok' },
  household: { label: 'Household required', note: 'Members may need to live at the same address, depending on the provider’s rules.', tone: 'bg-[#fdf1da] text-warn' },
  team: { label: 'Eligible team plans', note: 'Access is subject to the provider’s team, organisation and seat requirements.', tone: 'bg-tint text-muted' },
  check: { label: 'Check plan eligibility', note: 'Review the current plan terms before creating or joining a group.', tone: 'bg-tint text-muted' },
}

const services: { name: string; category: string; access: Access; icon?: { path: string; hex: string }; note?: string }[] = [
  { name: 'Microsoft 365', category: 'Productivity', access: 'open', note: 'Explore eligible family plans and their member requirements.' },
  { name: 'Google One', category: 'Cloud storage', access: 'open', icon: siGoogle, note: 'Explore eligible family plans and regional requirements.' },
  { name: 'Netflix', category: 'Entertainment', access: 'household', icon: siNetflix },
  { name: 'YouTube Premium', category: 'Entertainment', access: 'household', icon: siYoutube },
  { name: 'Spotify', category: 'Music', access: 'household', icon: siSpotify },
  { name: 'Apple Music', category: 'Music', access: 'check', icon: siApplemusic },
  { name: 'ChatGPT', category: 'Productivity', access: 'team' },
  { name: 'Claude', category: 'Productivity', access: 'team', icon: siClaude },
  { name: 'Canva', category: 'Design', access: 'check' },
  { name: 'Adobe Creative Cloud', category: 'Design', access: 'check' },
]

const categories = ['All', ...new Set(services.map((s) => s.category))]

export default function Explore() {
  const [category, setCategory] = useState('All')
  const shown = services.filter((s) => category === 'All' || s.category === category)

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}
            className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-violet aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <li key={s.name} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tint font-semibold" aria-hidden="true">
                {s.icon ? <svg viewBox="0 0 24 24" className="size-6" fill={`#${s.icon.hex}`}><path d={s.icon.path} /></svg> : s.name[0]}
              </span>
              <div>
                <h3 className="text-lg">{s.name}</h3>
                <p className="text-sm text-muted">{s.category}</p>
              </div>
            </div>
            <p className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-semibold ${access[s.access].tone}`}>{access[s.access].label}</p>
            <p className="mt-2 text-sm text-muted">{s.note ?? access[s.access].note}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
