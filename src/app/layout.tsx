import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import FloatingPhone from "@/components/layout/FloatingPhone";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "NostraPizza | Livrare Pizza în Dej, Cluj",
  description:
    "Comandă pizza, paste, burgeri și multe altele cu livrare rapidă în Dej, Cluj. Transport gratuit la comenzi peste 50 Lei. NostraPizza - Mânânci pe saturate!",
  keywords: [
    "pizza dej",
    "livrare mancare dej",
    "pizza delivery dej cluj",
    "comanda mancare online dej",
    "nostra pizza",
    "restaurant dej",
  ],
  openGraph: {
    title: "NostraPizza | Livrare Pizza în Dej, Cluj",
    description:
      "Comandă pizza, paste, burgeri cu livrare rapidă în Dej, Cluj.",
    type: "website",
    locale: "ro_RO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={inter.variable}>
      <body className="font-sans antialiased bg-background text-foreground">
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <TopBar />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster
            position="top-center"
            richColors
            closeButton
            toastOptions={{
              className: "!rounded-xl",
            }}
          />
          <FloatingPhone />
        </CartProvider>
      </body>
    </html>
  );
}
