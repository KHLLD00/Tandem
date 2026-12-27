import Link from 'next/link'
import Explore from '@/components/Explore'
import Header from '@/components/Header'
import SeatSplit from '@/components/SeatSplit'

const steps = [
  ['Find your fit', 'Explore digital services and discover groups with room for you.'],
  ['Join or start a group', 'Choose an available group or create one of your own, with clear details from the start.'],
  ['Stay in control', 'Keep track of your memberships, contributions and renewal dates in one place.'],
]

const benefits = [
  ['Make room in your budget', 'Share the cost of eligible plans and see your contribution before you join.'],
  ['Group management, made simpler', 'Keep an eye on members, available spots and group activity in one place.'],
  ['Clear from the beginning', 'Know the contribution, renewal date and group conditions before you commit.'],
  ['One home for your subscriptions', 'See your active, pending and past memberships together.'],
  ['Stay ahead of payments', 'Keep track of contributions and upcoming renewal dates, without the guesswork.'],
]

const safety = [
  ['Know who you are sharing with', 'Account checks help create a more accountable community.'],
  ['Understand the terms first', 'Review each group’s conditions and contribution before you decide.'],
  ['A clearer payment trail', 'Keep a record of contributions and the groups they relate to.'],
  ['Help when you need it', 'Know where to turn if a group or payment issue comes up.'],
]

const faqs = [
  ['How does subscription sharing work?', 'Tandem brings people together around subscription plans that allow sharing. Members contribute towards an eligible plan, while the group follows the provider’s own rules for membership and access.'],
  ['How do I join a group?', 'Choose a service, compare the available groups and review the contribution and conditions. Once you join, you can follow your membership and payment details in Tandem.'],
  ['Can I create my own group?', 'Yes. Choose an eligible service and plan, set up your group details and available places, then invite people or make the group available to others.'],
  ['How much will I pay?', 'Each group displays its contribution before you join. You can review the amount, payment frequency and renewal details before making a decision.'],
  ['What happens when a subscription renews?', 'Your group details show the renewal schedule, so members can plan ahead and keep track of upcoming contributions.'],
  ['Can I leave a group?', 'Membership changes are subject to the group’s conditions. Review the cancellation and refund terms before joining.'],
  ['Can every subscription be shared?', 'No. Sharing rules vary by provider, plan and location. Tandem highlights the applicable conditions so groups can be formed around eligible plans.'],
  ['What should I never share?', 'Never give another member your personal account password or sensitive sign-in details. Follow the service provider’s official invitation and access process.'],
]

const Actions = ({ invert = false }) => (
  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
    <Link href="/get-started" className={`btn ${invert ? 'bg-white text-violet-deep hover:bg-violet-soft' : 'bg-violet text-white hover:bg-violet-deep'}`}>Get started</Link>
    <a href="#explore" className={`btn border ${invert ? 'border-white/50 text-white hover:bg-white/10' : 'border-line bg-white hover:border-violet'}`}>Explore subscriptions</a>
  </div>
)

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="wrap grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="font-semibold text-violet-deep">Premium access. Shared smarter.</p>
            <h1 className="mt-4 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Your favourite subscriptions. Better shared.</h1>
            <p className="mt-6 max-w-lg text-lg text-muted">Bring your subscriptions together with people who want the same great access. Find a group, start one of your own and keep everything organised with Tandem.</p>
            <Actions />
          </div>
          <SeatSplit />
        </section>

        <section id="how" className="border-y border-line bg-white py-16 lg:py-24">
          <div className="wrap">
            <h2 className="text-3xl sm:text-4xl">A simpler way to share subscriptions.</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map(([title, body], i) => (
                <li key={title} className="border-t-2 border-violet pt-5">
                  <span className="text-sm font-semibold text-violet-deep">Step {i + 1}</span>
                  <h3 className="mt-2 text-2xl">{title}</h3>
                  <p className="mt-2 text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="explore" className="wrap py-16 lg:py-24">
          <h2 className="text-3xl sm:text-4xl">Find a subscription that fits.</h2>
          <p className="mt-3 max-w-xl text-muted">Explore popular services and understand their sharing requirements before you join or create a group.</p>
          <Explore />
          <Link href="/get-started" className="btn mt-8 border border-line bg-white hover:border-violet">Explore all groups</Link>
        </section>

        <section id="about" className="border-y border-line bg-white py-16 lg:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <h2 className="text-3xl sm:text-4xl">More of what you love, with less to manage.</h2>
            <dl>
              {benefits.map(([title, body]) => (
                <div key={title} className="grid gap-1 border-t border-line py-5 sm:grid-cols-2 sm:gap-6">
                  <dt className="font-heading text-xl font-semibold">{title}</dt>
                  <dd className="text-muted">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="safety" className="dark-surface bg-navy py-16 text-white lg:py-24">
          <div className="wrap">
            <p className="mb-3 font-semibold text-violet-light">Share with confidence</p>
            <h2 className="max-w-xl text-3xl sm:text-4xl">Know the details before you join.</h2>
            <p className="mt-4 max-w-2xl text-[#b3aec7]">Clear group conditions, visible contributions and helpful records make it easier to know where you stand.</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {safety.map(([title, body]) => (
                <li key={title} className="rounded-2xl border border-[#36314f] bg-[#1b1930] p-6">
                  <h3 className="text-xl text-violet-light">{title}</h3>
                  <p className="mt-2 text-[#b3aec7]">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="wrap py-16 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl sm:text-4xl">Good to know before you join.</h2>
            <div className="mt-8">
              {faqs.map(([q, a]) => (
                <details key={q} name="faq" className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold">
                    {q}<span aria-hidden="true" className="text-2xl font-normal text-violet transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap pb-16 lg:pb-24">
          <div className="dark-surface rounded-3xl bg-violet-deep px-6 py-14 text-white sm:px-14">
            <h2 className="max-w-lg text-4xl sm:text-5xl">Ready to make more of your subscriptions?</h2>
            <p className="mt-4 text-lg">Find your people, discover eligible plans and make sharing simpler with Tandem.</p>
            <Actions invert />
          </div>
        </section>
      </main>

      <footer className="dark-surface bg-navy py-14 text-sm text-white">
        <div className="wrap grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <img src="/tandem-logo-dark.svg" alt="Tandem" width={146} height={45} />
            <p className="mt-3 text-[#b3aec7]">Premium access. Shared smarter.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start">
            {[['How it works', '#how'], ['Explore subscriptions', '#explore'], ['About', '#about'], ['Help and support', '#faq']].map(([l, h]) => (
              <a key={h} href={h} className="py-2.5 hover:underline">{l}</a>
            ))}
          </nav>
          {/* Legal and social destinations are not written yet, so these are not links */}
          <ul className="text-[#b3aec7]">
            {['Terms of service', 'Privacy policy', 'X', 'Instagram'].map((l) => (
              <li key={l} className="py-2.5">{l} (coming soon)</li>
            ))}
          </ul>
        </div>
        <p className="wrap mt-10 text-[#b3aec7]">Service names and logos belong to their respective owners. Availability and sharing eligibility depend on each provider’s terms.</p>
      </footer>
    </>
  )
}
