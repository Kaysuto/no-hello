import type { Metadata } from "next";
import { Radio_Canada, Radio_Canada_Big } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TranslationProvider } from "@/components/translation-context";
import { Footer } from "@/components/footer";
import "./globals.css";

const radioCanada = Radio_Canada({
  variable: "--font-radio-canada",
  subsets: ["latin"],
});

const radioCanadaBig = Radio_Canada_Big({
  variable: "--font-radio-canada-big",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nohello.fr/'),
  title: "No Hello",
  description: "Ne dites pas juste « Bonjour » dans le chat. Posez votre question dans le même message pour gagner du temps.",
  keywords: ["no hello", "communication", "etiquette", "chat", "productivity", "remote work", "slack etiquette", "discord etiquette"],
  authors: [{ name: "Kaysuto Kimiya", url: "https://github.com/Kaysuto" }],
  creator: "Kaysuto Kimiya",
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
        className={`${radioCanada.variable} ${radioCanadaBig.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TranslationProvider>
            {children}
            <Toaster />
            <Footer />
          </TranslationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
