import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import './globals.css'

const description = 'Senior frontend engineer in React, Next.js and TypeScript. Available for roles and freelance projects.'

export const metadata: Metadata = {
  metadataBase: new URL('https://nik-portfolio-website.vercel.app'),
  title: 'Nikunj Dhanani | Senior Frontend Engineer',
  description,
  openGraph: { title: 'Nikunj Dhanani | Senior Frontend Engineer', description, type: 'website' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
