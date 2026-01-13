import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/navigation";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LuxeStore - Premium E-Commerce",
  description: "Discover our premium collection of products",
  keywords: ["ecommerce", "shopping", "premium"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider defaultTheme="dark">
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-border bg-card">
            <div className="container py-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="font-semibold mb-4 text-secondary">LuxeStore</h3>
                  <p className="text-sm text-muted-foreground">
                    Premium quality products for discerning customers.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><a href="/" className="hover:text-secondary">Home</a></li>
                    <li><a href="/products" className="hover:text-secondary">Products</a></li>
                    <li><a href="/contact" className="hover:text-secondary">Contact</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Support</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><a href="/contact" className="hover:text-secondary">Contact Us</a></li>
                    <li><a href="/contact" className="hover:text-secondary">FAQ</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Connect</h4>
                  <p className="text-sm text-muted-foreground">
                    Stay updated with our latest products and offers.
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
                © 2026 LuxeStore. Developed by Artl Studio, LLC.
              </div>
            </div>
          </footer>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
