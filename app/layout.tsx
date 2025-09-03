import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Base Tipper - Tip creators on Base, effortlessly',
  description: 'A Base MiniApp allowing users to easily tip creators using USDC on the Base network, with optional tipping goals and recognition features.',
  openGraph: {
    title: 'Base Tipper',
    description: 'Tip creators on Base, effortlessly',
    images: ['/images/og-image.svg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

