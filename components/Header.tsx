"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { NAV } from "@/lib/site";
const L = [["Nuestros cítricos", "/citricos"], ["Quiénes somos", "/quienes-somos"]];
const R = [["Distribución nacional", "/distribucion-nacional"], ["Solicitar presupuesto", "/contacto"]];
export default function Header() {
  const home = usePathname() === "/";
  const [past, setPast] = useState(false);
  useEffect(() => {
    if (!home) return;
    const f = () => setPast(window.scrollY > (document.getElementById("hero")?.offsetHeight ?? 600) - 90);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [home]);
  const dark = home && !past;
  const links = NAV.map(([t, h]) => <Link key={h} href={h} className="hover:text-citrico">{t}</Link>);
  const cta = <Link href="/contacto" className="rounded bg-citrico px-4 py-2 font-semibold text-bosque">Solicitar presupuesto</Link>;
  const menu = (hide: string) => (
    <details className={`relative ${hide}`}>
      <summary className={`cursor-pointer list-none rounded border px-3 py-2 text-sm ${dark ? "border-marfil/60" : "border-bosque/30"}`}>Menú</summary>
      <nav aria-label="Móvil" className="absolute right-0 mt-2 grid w-60 gap-3 rounded bg-marfil p-5 text-sm text-grafito shadow-lg">{links}{cta}</nav>
    </details>
  );
  if (home) {
    const row = (a: string[][]) => a.map(([t, h]) => <Link key={h} href={h} className="nav-link">{t}</Link>);
    const gap = "gap-[clamp(18px,3vw,52px)]";
    return (
      <header className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${past ? "bg-marfil/95 text-grafito shadow-sm backdrop-blur" : "text-marfil"}`}>
        <div className={`grid grid-cols-[1fr_auto_1fr] items-start px-5 md:px-[6.5vw] ${past ? "py-3" : "pt-[30px]"}`}>
          <nav aria-label="Principal" className={`hidden pt-2 text-[13px] font-medium md:flex ${gap}`}>{row(L)}</nav>
          <Link href="/" className="col-start-2 flex flex-col items-center"><Logo className={past ? "h-12" : "h-16 md:h-20"} /></Link>
          <div className="col-start-3 flex justify-end">
            <nav aria-label="Secundaria" className={`hidden pt-2 text-[13px] font-medium md:flex ${gap}`}>{row(R)}</nav>
            {menu("md:hidden")}
          </div>
        </div>
      </header>
    );
  }
  return (
    <header className="sticky top-0 z-20 border-b border-bosque/10 bg-marfil/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-2">
        <Link href="/" aria-label="La Dulzona, inicio" className="flex shrink-0 items-center">
          <Logo className="h-10 w-auto md:h-11" />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-5 text-[13px] font-medium xl:flex">{links}{cta}</nav>
        {menu("xl:hidden")}
      </div>
    </header>
  );
}
