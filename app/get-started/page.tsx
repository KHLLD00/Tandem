import Link from 'next/link'

export default function GetStarted() {
  return (
    <main className="wrap flex min-h-svh max-w-xl flex-col items-start justify-center gap-5">
      <img src="/tandem-logo-light.svg" alt="Tandem" width={160} height={50} />
      <p className="font-semibold text-violet-deep">Premium access. Shared smarter.</p>
      <h1 className="text-4xl">Your subscriptions, all in sync.</h1>
      <p className="text-muted">Discover eligible subscription groups, find the right fit and keep track of your memberships in one place.</p>
      <Link href="/#explore" className="btn bg-violet text-white hover:bg-violet-deep">Explore subscriptions</Link>
      <Link href="/" className="text-sm font-medium text-muted hover:text-violet-deep">Back to home</Link>
    </main>
  )
}
