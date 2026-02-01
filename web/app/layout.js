export const metadata = {
  title: '🔥 Landing Page Roaster - Brutal AI Feedback',
  description: 'Get brutally honest AI feedback on your landing page. Specific, actionable fixes to increase conversions. Free, no signup.',
  keywords: 'landing page, conversion optimization, AI feedback, website analysis, CRO, marketing tool',
  openGraph: {
    title: '🔥 Landing Page Roaster',
    description: 'Get brutally honest AI feedback on your landing page',
    url: 'https://web-silk-sigma-64.vercel.app',
    siteName: 'Landing Page Roaster',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '🔥 Landing Page Roaster',
    description: 'Get brutally honest AI feedback on your landing page. Free.',
  },
  robots: 'index, follow',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://web-silk-sigma-64.vercel.app" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
