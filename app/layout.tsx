import type { Metadata } from 'next'
import './globals.css'

// Import all providers
import { AuthProvider } from '@/contexts/AuthContext'
import AuthGuard from '@/components/AuthGuard'
import { PremiumProvider } from '@/contexts/PremiumContext'
import { PayPalProvider } from '@/components/PayPalProvider'

export const metadata: Metadata = {
  title: 'Herox',
  description: 'Herox Best Anime App - Stream and discover your favorite anime',
  
  // Favicon and icons
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/logo192.png.png', sizes: '192x192', type: 'image/png' },
      { url: '/logo512.png.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: '/logo192.png.png', sizes: '192x192', type: 'image/png' }
    ],
  },

  // PWA metadata
  manifest: '/manifest.json',
  
  // Theme colors for mobile browsers (BLACK for navigation areas)
  themeColor: '#000000',
  
  // For mobile browsers
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },

  // Open Graph for social sharing
  openGraph: {
    title: 'Herox',
    description: 'Herox Best Anime App - Stream and discover your favorite anime',
    type: 'website',
    siteName: 'Herox',
    images: [
      {
        url: '/logo512.png.png',
        width: 512,
        height: 512,
        alt: 'Herox App Icon',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary',
    title: 'Herox',
    description: 'Herox Best Anime App - Stream and discover your favorite anime',
    images: ['/logo512.png.png'],
  },

  // Additional mobile optimization
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': 'Herox',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Additional PWA meta tags */}
        <meta name="application-name" content="Herox" />
        <meta name="theme-color" content="#ff914d" />
        <meta name="color-scheme" content="dark" />
        
        {/* Prevent zoom on mobile + fullscreen */}
        <meta 
          name="viewport" 
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
        />
        
        {/* Fullscreen mobile web app */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        {/* Force BLACK theme for system UI */}
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-navbutton-color" content="#000000" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        {/* Android specific black navigation */}
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="color-scheme" content="dark" />
        
        {/* Preload critical assets */}
        <link rel="preload" href="/logo.png" as="image" />
        
        {/* Service Worker Registration */}
        <script dangerouslySetInnerHTML={{
          __html: `
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js')
                  .then(function(registration) {
                    console.log('SW registered: ', registration);
                  })
                  .catch(function(registrationError) {
                    console.log('SW registration failed: ', registrationError);
                  });
              });
            }
          `
        }} />
      </head>
      <body>
        <AuthProvider>
          <PremiumProvider>
            <PayPalProvider>
              <AuthGuard>
                {children}
              </AuthGuard>
            </PayPalProvider>
          </PremiumProvider>
        </AuthProvider>
      </body>
    </html>
  )
}