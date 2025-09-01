import './globals.css'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'Modern Blog Platform',
  description: 'A sophisticated blog platform built with Next.js and Cosmic CMS',
  keywords: 'blog, Next.js, Cosmic CMS, technology, travel, lifestyle',
  authors: [{ name: 'Blog Team' }],
  openGraph: {
    title: 'Modern Blog Platform',
    description: 'A sophisticated blog platform built with Next.js and Cosmic CMS',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Access environment variable on server side
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
      </head>
      <body>
        <div className="min-h-screen bg-white">
          <Header />
          <main>
            {children}
          </main>
          <Footer />
          {/* Pass bucket slug as prop to client component */}
          <CosmicBadge bucketSlug={bucketSlug} />
        </div>
      </body>
    </html>
  )
}