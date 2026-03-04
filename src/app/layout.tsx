import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import TopLoader from "@/components/TopLoader";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wmh.co.id"),
  title: {
    default: "PT. Wijaya Mitra Husada | Distributor Alat Kesehatan Ortopedi",
    template: "%s | PT. Wijaya Mitra Husada",
  },
  description:
    "PT. Wijaya Mitra Husada adalah distributor terkemuka alat kesehatan ortopedi berkualitas tinggi di Indonesia — produk spine, trauma, nail, dan arthroplasty dari brand ternama dunia.",
  keywords: [
    "alat kesehatan ortopedi",
    "distributor ortopedi Indonesia",
    "spine implant",
    "trauma plate",
    "intramedullary nail",
    "arthroplasty",
    "PT Wijaya Mitra Husada",
    "WMH",
    "orthopedic medical devices",
  ],
  authors: [{ name: "PT. Wijaya Mitra Husada" }],
  openGraph: {
    title: "PT. Wijaya Mitra Husada | Distributor Alat Kesehatan Ortopedi",
    description:
      "Distributor terkemuka alat kesehatan ortopedi di Indonesia — melayani 60+ rumah sakit dengan produk spine, trauma, nail, dan arthroplasty berkualitas dunia.",
    url: "https://wmh.co.id",
    siteName: "PT. Wijaya Mitra Husada",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PT. Wijaya Mitra Husada — Distributor Alat Kesehatan Ortopedi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT. Wijaya Mitra Husada | Distributor Alat Kesehatan Ortopedi",
    description:
      "Distributor terkemuka alat kesehatan ortopedi di Indonesia — melayani 60+ rumah sakit.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <TopLoader />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
