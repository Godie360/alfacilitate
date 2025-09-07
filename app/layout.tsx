import type { Metadata, Viewport } from 'next'
import { Inter, Roboto_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import PageTransition from '@/components/page-transition'

// Load fonts
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
})

// Metadata for SEO
export const viewport: Viewport = {
  themeColor: '#9cca9c',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://alfacilitate.com'),
  title: 'al facilitate | Professional Master of Ceremony Services',
  description: 'Professional Master of Ceremony specializing in weddings, corporate events, and special occasions. Creating memorable experiences with charisma, professionalism, and seamless event coordination.',
  keywords: 'master of ceremony, MC services, wedding MC, corporate events, event coordination, Tanzania',
  authors: [{ name: 'al facilitate' }],
  creator: 'al facilitate',

  // Favicon configuration
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'manifest',
        url: '/site.webmanifest',
      },
    ],
  },

  // Open Graph metadata for social media sharing
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://alfacilitate.com',
    title: 'al facilitate | Professional Master of Ceremony Services',
    description: 'Professional Master of Ceremony specializing in weddings, corporate events, and special occasions. Creating memorable experiences with charisma, professionalism, and seamless event coordination.',
    siteName: 'al facilitate',
    images: [
      {
        url: '/placeholders/placeholder-1200x630.svg',
        width: 1200,
        height: 630,
        alt: 'al facilitate - Professional Master of Ceremony Services',
      },
    ],
  },

  // Twitter card metadata
  twitter: {
    card: 'summary_large_image',
    title: 'al facilitate | Professional Master of Ceremony Services',
    description: 'Professional Master of Ceremony specializing in weddings, corporate events, and special occasions. Creating memorable experiences with charisma, professionalism, and seamless event coordination.',
    creator: '@alfacilitate',
    images: ['/placeholders/placeholder-1200x630.svg'],
  },

  // Canonical URL
  alternates: {
    canonical: 'https://alfacilitate.com',
  },

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${robotoMono.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PageTransition>
            {children}
          </PageTransition>
        </ThemeProvider>
      </body>
    </html>
  )
}
