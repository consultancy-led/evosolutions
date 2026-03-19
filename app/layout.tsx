import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://evosolutioninfo.com";
const googleTagId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;

export const metadata: Metadata = {
  title: "Evosolutions | PhD, Research & Data Science Consulting",
  description:
    "Evosolutions provides practical support for PhD applications, research communication, data science interview prep, and CV optimisation.",
  keywords: [
    "PhD support",
    "data science interview prep",
    "CV optimisation",
    "research consulting",
    "statistics help",
    "Evosolutions",
  ],
  openGraph: {
    title: "Evosolutions | PhD, Research & Data Science Consulting",
    description:
      "Practical consulting for PhD applications, research strategy, data science interviews, and CV improvement.",
    url: siteUrl,
    siteName: "Evosolutions",
    type: "website",
  },
  alternates: {
    canonical: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Evosolutions | PhD, Research & Data Science Consulting",
    description:
      "Practical consulting for PhD applications, research strategy, data science interviews, and CV improvement.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {googleTagId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${googleTagId}');
              `}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
