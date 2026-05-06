import type { Metadata, Viewport } from 'next';
import ServiceWorkerRegistration from '@/components/layout/ServiceWorkerRegistration';
import './globals.css';

export const metadata: Metadata = {
  title: '반응속도 챔피언 ⚡ | 당신의 반응속도를 테스트하세요',
  description: '클래식, 두더지 잡기, 순서 터치 등 다양한 모드로 반응속도를 측정하세요. 일일 챌린지, 리더보드, 업적 시스템까지!',
  keywords: ['반응속도', '반응속도 테스트', '반응속도 게임', '두더지 잡기', '리액션 테스트'],
  authors: [{ name: 'LightOn Plus Lab' }],
  openGraph: {
    title: '반응속도 챔피언 ⚡',
    description: '당신의 반응속도는 얼마나 빠를까요? 지금 바로 테스트하세요!',
    type: 'website',
    locale: 'ko_KR',
    siteName: '반응속도 챔피언',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: '반응속도 챔피언',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '반응속도 챔피언 ⚡',
    description: '당신의 반응속도는 얼마나 빠를까요?',
    images: ['/images/og-image.png'],
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/images/icon-192.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0B1120',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Google AdSense */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script> */}
      </head>
      <body className="min-h-screen antialiased">
        <ServiceWorkerRegistration />
        {children}
      </body>
    </html>
  );
}
