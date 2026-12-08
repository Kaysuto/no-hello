import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TranslationProvider } from "@/components/translation-context";
import { CookieWidget } from "@/components/cookie-widget";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nohello.fr/'),
  title: "No Hello",
  description: "Ne dites pas juste « Bonjour » dans le chat. Posez votre question dans le même message pour gagner du temps.",
  keywords: ["no hello", "communication", "etiquette", "chat", "productivity", "remote work", "slack etiquette", "discord etiquette"],
  authors: [{ name: "Kaysuto Kimiya", url: "https://github.com/Kaysuto" }],
  creator: "Kaysuto Kimiya",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://nohello.fr/",
    title: "No Hello — Ne dites pas juste « Bonjour »",
    description: "Posez votre question dans le même message. Pourquoi dire bonjour sans contexte est contre-productif.",
    siteName: "No Hello",
  },
  twitter: {
    card: "summary_large_image",
    title: "No Hello — Ne dites pas juste « Bonjour »",
    description: "Posez votre question dans le même message pour gagner du temps.",
    creator: "@Kaysuto",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TranslationProvider>
            {children}
            <CookieWidget />
            <Toaster />
            <Footer />
          </TranslationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
