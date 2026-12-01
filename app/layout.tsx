
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Hermès Itina Mayamba | Député national – Tshangu",
  description:
    "Site officiel de présentation du parcours, de l'action parlementaire et des engagements de Hermès Itina Mayamba, député national élu de la Tshangu.",

  openGraph: {
    title: "Hermès Itina Mayamba | Député national – Tshangu",
    description:
      "Parcours, action parlementaire et engagements citoyens.",
    images: ["/images/hermes-itina-mayamba.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${jakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}
