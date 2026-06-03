import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QueryProvider } from "@/components/providers/QueryProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pawly.ma | La Super-App des Animaux au Maroc",
  description: "Achetez les meilleurs produits, consultez un vétérinaire, trouvez un toiletteur ou un promeneur de chien près de chez vous et gérez la santé de votre animal depuis une seule application.",
  keywords: ["croquettes chien maroc", "nourriture chat maroc", "animalerie maroc", "vétérinaire casablanca", "promeneur de chien casablanca", "pension chien maroc", "pet sitter maroc"],
  openGraph: {
    title: "Pawly.ma | La Super-App des Animaux",
    description: "Tout pour votre compagnon en un seul endroit.",
    url: "https://pawly.ma",
    siteName: "Pawly.ma",
    locale: "fr_MA",
    type: "website",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#FF7A00",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} font-sans antialiased h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <QueryProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
