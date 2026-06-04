import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://employmentrightsexplained.co.uk"),
  title: "Employment Rights Explained — Plain English Answers to UK Employment Law",
  description:
    "Understand your UK employment rights. Plain-English answers to unfair dismissal, redundancy, sick pay, discrimination, and more. No jargon, no fees.",
  keywords: [
    "unfair dismissal",
    "redundancy pay calculator",
    "employment rights",
    "UK employment law",
    "redundancy",
    "constructive dismissal",
    "statutory sick pay",
  ],
  authors: [{ name: "Employment Rights Explained" }],
  creator: "Employment Rights Explained",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://employmentrightsexplained.co.uk",
    siteName: "Employment Rights Explained",
    title: "Employment Rights Explained",
    description:
      "Plain-English answers to UK employment law questions. Understand unfair dismissal, redundancy, sick pay, and your workplace rights.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Employment Rights Explained",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Employment Rights Explained",
    description:
      "Plain-English answers to UK employment law questions.",
    images: ["/og-image.png"],
  },
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  alternates: {
    canonical: "https://employmentrightsexplained.co.uk",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Employment Rights Explained",
              url: "https://employmentrightsexplained.co.uk",
              description:
                "Plain-English answers to UK employment law questions.",
              sameAs: [],
            }),
          }}
        />

        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=pub-8935274984783226"
          crossOrigin="anonymous"
        ></script>

        {/* Propeller Ads Service Worker */}
        <script
          async
          src="https://cdn.propellerads.com/js/pw.js"
          data-propeller="10967304"
        ></script>
      </head>
      <body className="bg-slate-50 text-slate-900">
        <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
          <nav className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold">
              Employment Rights Explained
            </a>
            <p className="text-blue-100 text-sm">Plain English answers to UK employment law</p>
          </nav>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {children}
          <div style={{ margin: '2rem 0 0' }}>
            <ins
              className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client="ca-pub-8935274984783226"
              data-ad-slot="9571238459"
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
            <script dangerouslySetInnerHTML={{ __html: '(adsbygoogle = window.adsbygoogle || []).push({});' }} />
          </div>
        </main>

        <footer className="bg-slate-900 text-slate-200 mt-16 py-8">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
              <div>
                <h3 className="font-bold text-white mb-2">About</h3>
                <p>Plain-English answers to UK employment law questions. No jargon, no fees.</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Disclaimer</h3>
                <p>This site provides information only, not legal advice. For specific situations, consult ACAS or an employment solicitor.</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Help</h3>
                <p>ACAS: 0300 123 1100 (free advice). Employment Tribunal claims: contact within 3 months of dismissal.</p>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-4 text-xs text-slate-400">
              <p>&copy; 2026 Employment Rights Explained. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
