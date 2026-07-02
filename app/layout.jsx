import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/animations.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { SidebarProvider } from '@/context/SidebarContext';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://servicedesk-pro.example.com'),
  title: {
    default: 'ServiceDesk Pro | Manufacturing Service Call Centre',
    template: '%s | ServiceDesk Pro',
  },
  description:
    'Enterprise Service Call Centre Management System for manufacturing operations — customers, engineers, tickets, AMC, warranty and analytics in one place.',
  keywords: [
    'service call centre',
    'CRM',
    'ticketing system',
    'manufacturing service management',
    'AMC tracking',
    'warranty management',
    'field engineer scheduling',
  ],
  authors: [{ name: 'ServiceDesk Pro' }],
  openGraph: {
    title: 'ServiceDesk Pro',
    description: 'Enterprise Service Call Centre Management System for manufacturing operations.',
    type: 'website',
    siteName: 'ServiceDesk Pro',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0f' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <SidebarProvider>{children}</SidebarProvider>
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
