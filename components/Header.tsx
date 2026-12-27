'use client'
import Link from 'next/link'
import { useState } from 'react'

const links = [
  ['Home', '#top'],
  ['How it works', '#how'],
  ['Explore subscriptions', '#explore'],
  ['Why Tandem', '#about'],
  ['FAQ', '#faq'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/95 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#top"><img src="/tandem-logo-light.svg" alt="Tandem home" width={122} height={38} /></a>
        <nav aria-label="Main" className="hidden gap-7 text-sm font-medium lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-violet-deep">{label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link href="/get-started" className="text-sm font-semibold hover:text-violet-deep">Log in</Link>
          <Link href="/get-started" className="btn min-h-11 bg-violet text-sm text-white hover:bg-violet-deep">Get started</Link>
        </div>
        <button className="btn min-h-11 border border-line bg-white px-4 text-sm lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="wrap flex flex-col pb-5 lg:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-line py-3 font-medium">{label}</a>
          ))}
          <Link href="/get-started" className="py-3 font-medium">Log in</Link>
          <Link href="/get-started" className="btn bg-violet text-white">Get started</Link>
        </nav>
      )}
    </header>
  )
}
