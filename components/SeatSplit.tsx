'use client'
import Link from 'next/link'
import { useState } from 'react'

const PLAN_PRICE = 12000
const MAX_SEATS = 6
const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

export default function SeatSplit() {
  const [seats, setSeats] = useState(4)
  const share = Math.ceil(PLAN_PRICE / seats)

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-30px_rgb(23_22_44/0.35)] sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">See how a shared cost adds up</p>
          <p className="text-sm text-muted">Illustrative monthly plan cost: {naira(PLAN_PRICE)}</p>
        </div>
        <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-semibold text-violet-deep">Example</span>
      </div>

      <p className="mt-6 text-sm text-muted">Estimated share per person</p>
      <p className="font-heading text-6xl font-semibold tracking-tight tabular-nums" aria-live="polite">
        {naira(share)}<span className="text-base font-medium tracking-normal text-muted"> / month</span>
      </p>

      <div className="mt-5 flex h-16 gap-1" aria-hidden="true">
        {Array.from({ length: MAX_SEATS }, (_, i) => (
          <div
            key={i}
            className={`flex min-w-0 items-center justify-center rounded-lg text-xs font-semibold transition-all duration-300 ${
              i >= seats ? 'w-4 border border-dashed border-line' : i === 0 ? 'flex-1 bg-violet-deep text-white' : 'flex-1 bg-violet-soft text-violet-deep'
            }`}
          >
            {i < seats && (i === 0 ? 'You' : i + 1)}
          </div>
        ))}
      </div>

      <label htmlFor="seats" className="mt-5 flex justify-between text-sm font-medium">
        <span>Group members</span>
        <span className="tabular-nums">{seats} of {MAX_SEATS}</span>
      </label>
      <input id="seats" type="range" min={2} max={MAX_SEATS} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="h-11 w-full accent-violet" />

      <p className="border-t border-line pt-4 text-sm text-muted">Illustrative split of the full plan cost across the selected number of members.</p>
      <Link href="/get-started" className="btn mt-5 w-full bg-violet text-white hover:bg-violet-deep">Explore groups</Link>
      <p className="mt-2 text-center text-xs text-muted">Illustration only. Actual contributions depend on the plan, group size and any applicable fees.</p>
    </div>
  )
}
