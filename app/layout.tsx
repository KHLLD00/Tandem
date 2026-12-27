import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const inter = localFont({
  variable: '--font-inter',
  src: [
    { path: '../fonts/inter-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/inter-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/inter-latin-600-normal.woff2', weight: '600' },
  ],
})
// latin-ext carries the Naira sign
const interExt = localFont({
  variable: '--font-inter-ext',
  src: [
    { path: '../fonts/inter-latin-ext-400-normal.woff2', weight: '400' },
    { path: '../fonts/inter-latin-ext-500-normal.woff2', weight: '500' },
    { path: '../fonts/inter-latin-ext-600-normal.woff2', weight: '600' },
  ],
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02AF, U+1E00-1EFF, U+20A0-20C0' }],
})

export const metadata: Metadata = {
  title: 'Tandem | Premium access. Shared smarter.',
  description: 'Find, share and manage eligible subscriptions in Nigeria. See your contribution before you pay.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${interExt.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
