import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Bahaeddine Saim – PMO Qualité Fournisseur chez Framatome",
  description:
    "PMO en alternance chez Framatome à Lyon et étudiant à l’EPITA Paris. Découvrez mon parcours et mes projets en Power BI, data et IA.",
  metadataBase: new URL("https://bahaeddinesaim.github.io/saimbahaeddine-portfolio"),
  openGraph: {
    title: "Bahaeddine Saim – PMO Qualité Fournisseur chez Framatome",
    description:
      "Pilotage de projets, tableaux de bord Power BI et projets en intelligence artificielle.",
    url: "https://bahaeddinesaim.github.io/saimbahaeddine-portfolio",
    siteName: "Portfolio – Saim Bahaeddine",
    locale: "fr_FR",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-50">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

