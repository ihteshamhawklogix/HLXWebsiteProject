import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteData } from "@/data/siteData";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export const metadata = {
  metadataBase: new URL(siteData.url),
  title: {
    default: `${siteData.name} — ${siteData.tagline}`,
    template: `%s | ${siteData.name}`,
  },
  description: siteData.description,
  keywords: [
    "staffing",
    "offshore staffing",
    "virtual assistants",
    "IT support",
    "healthcare staffing",
    "global talent",
    "HLX Staffing",
  ],
  openGraph: {
    title: `${siteData.name} — ${siteData.tagline}`,
    description: siteData.description,
    url: siteData.url,
    siteName: siteData.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteData.name} — ${siteData.tagline}`,
    description: siteData.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-navy-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
