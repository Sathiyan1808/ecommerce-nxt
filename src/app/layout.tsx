import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ethnic Elegance | Premium Indian Ethnic Wear",
    template: "%s | Ethnic Elegance",
  },
  description:
    "Discover the finest collection of Indian ethnic wear - Kanjivaram Silk Sarees, Banarasi Sarees, Lehengas, Sherwanis & more. Free shipping on orders above ₹2,999.",
  keywords: [
    "silk sarees",
    "kanjivaram sarees",
    "banarasi sarees",
    "indian ethnic wear",
    "lehenga",
    "sherwani",
    "wedding sarees",
    "bridal wear",
    "designer sarees",
    "ethnic fashion",
  ],
  authors: [{ name: "Ethnic Elegance" }],
  creator: "Ethnic Elegance",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ethnic Elegance",
    title: "Ethnic Elegance | Premium Indian Ethnic Wear",
    description:
      "Discover the finest collection of Indian ethnic wear - Kanjivaram Silk Sarees, Banarasi Sarees, Lehengas, Sherwanis & more.",
    images: [
      {
        url: "/images/hero_saree_1_1765690477476.png",
        width: 1200,
        height: 630,
        alt: "Ethnic Elegance - Premium Indian Ethnic Wear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethnic Elegance | Premium Indian Ethnic Wear",
    description:
      "Discover the finest collection of Indian ethnic wear - Kanjivaram Silk Sarees, Banarasi Sarees, Lehengas & more.",
    images: ["/images/hero_saree_1_1765690477476.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <CartDrawer />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
