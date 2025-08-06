/*
 * ADmyBRAND Insights Dashboard - Root Layout
 * Copyright (c) 2024 Soumyadip Changder
 * All rights reserved.
 */

import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ADmyBRAND Insights - AI-Powered Analytics Dashboard',
  description: 'Modern analytics dashboard for digital marketing agencies built with Next.js 14. Created by Soumyadip Changder.',
  keywords: ['analytics', 'dashboard', 'marketing', 'AI', 'Next.js', 'Soumyadip Changder'],
  authors: [{ name: 'Soumyadip Changder', url: 'https://github.com/soumadipchangder' }],
  creator: 'Soumyadip Changder',
  publisher: 'Soumyadip Changder',
  robots: 'index, follow',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.js" async></script>
        <meta name="copyright" content="© 2024 Soumyadip Changder. All rights reserved." />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
