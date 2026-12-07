import type { Metadata } from "next";
import { pageMetadata, siteName, siteUrl } from "@/lib/seo";
import { assetPath } from "@/lib/utils";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";
import "./live.css";
import "./port.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata("Rosewill Loving Arms Covenant House | Survivor Support", "Learn about Rosewill Loving Arms Covenant House and its mission to support youth survivors of sexual trauma with safe housing and care.", "/"),
  icons: { icon: [{ url: assetPath("/logos/icon-48.png"), sizes: "48x48", type: "image/png" }], apple: [{ url: assetPath("/logos/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }] },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  alternateName: "Rosewill Loving Arms",
  url: siteUrl,
  logo: `${siteUrl}/logos/rosewill-logo-enhanced.png`,
  founder: { "@type": "Person", name: "Wileen Stokes" },
  description: "Rosewill Loving Arms Covenant House supports youth survivors of sexual trauma with a mission focused on safe housing, healing, and stability.",
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />{children}<ScrollToTop /></body></html>;}
