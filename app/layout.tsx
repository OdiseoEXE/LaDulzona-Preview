import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import { NAV, SITE } from "@/lib/site";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  robots: process.env.NEXT_PUBLIC_NOINDEX ? { index: false, follow: false } : undefined,
  title: { default: "La Dulzona | Cítricos de Murcia", template: "%s | La Dulzona" },
  description: "La Dulzona cultiva, selecciona y comercializa cítricos de Murcia para mayoristas y distribuidores de toda España.",
  openGraph: { siteName: "La Dulzona", locale: "es_ES", type: "website" },
  verification: { google: process.env.NEXT_PUBLIC_GSC_TOKEN },
};
const org = { "@context": "https://schema.org", "@type": "Organization", name: "La Dulzona", url: SITE.url, logo: `${SITE.url}/logo.png`, description: "Cultivo y comercialización de cítricos de la Región de Murcia.", areaServed: "ES", address: { "@type": "PostalAddress", addressRegion: "Región de Murcia", addressCountry: "ES" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3">Saltar al contenido</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Header />
        <main id="main">{children}</main>
        <footer className="bg-bosque py-12 text-crema">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-8 px-5 text-sm">
            <div><Logo light className="h-24" /><p className="mt-2">De nuestra tierra, a toda España.</p></div>
            <nav aria-label="Pie" className="grid gap-2">{NAV.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}<Link href="/contacto">Contacto comercial</Link></nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
