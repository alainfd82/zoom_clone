import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'sonner';
import '@stream-io/video-react-sdk/dist/css/styles.css';
import 'react-datepicker/dist/react-datepicker.css';
import { SpeedInsights } from '@vercel/speed-insights/next';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Yoom',
  description: 'Video Calling App',
  icons: {
    icon: '/icons/logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkProvider
        appearance={{
          layout: {
            logoImageUrl: '/icons/yoom-logo.svg',
            socialButtonsVariant: 'iconButton',
          },
          elements: {
            badge: { background: '#0e78f9', color: '#fff' },
            userButtonPopoverActionButton: { color: '#fff', '&:hover': { color: '#0e78f9' } },
            userButtonPopoverActionButtonIcon: { color: '#fff' },
            userButtonPopoverCard: { background: '#252a41' },
            logoBox: { height: '40px' },
            dividerLine: { background: '#252a41', height: '2px' },
            socialButtonsIconButton: { border: '3px solid #565761' },
            providerIcon__apple: {
              filter: 'invert(1)',
            },
            formFieldInputShowPasswordButton: { color: '#fff' },
          },
          variables: {
            colorText: '#fff',
            colorPrimary: '#0e78f9',
            colorBackground: '#1c1f2e',
            colorInputBackground: '#252a41',
            colorInputText: '#fff',
          },
        }}
      >
        <body className={`${geistSans.variable} ${geistMono.variable} bg-dark-2 antialiased`}>
          {children}
          <Toaster />
          <SpeedInsights />
        </body>
      </ClerkProvider>
    </html>
  );
}
