import Link from "next/link";
import Photo from "@/components/Photo";
import { Section } from "@/components/ui";
import { PRODUCTS } from "@/lib/site";
export const metadata = { title: "Nuestros cítricos: naranja, limón y mandarina de Murcia", description: "Naranjas, limones y mandarinas de la Región de Murcia para venta profesional. Consulta cada ficha y solicita presupuesto.", alternates: { canonical: "/citricos" } };
export default function Citricos() {
  return (
    <Section>
      <h1 className="rise text-4xl md:text-6xl">Nuestros cítricos</h1>
      <div className="mt-12 grid gap-10">
        {PRODUCTS.map((p) => (
          <Link key={p.slug} href={`/citricos/${p.slug}`} className="grid items-center gap-6 md:grid-cols-2">
            <Photo name={p.slug} alt={`${p.name} de Murcia`} label={p.name.toLowerCase()} className="h-72 w-full" />
            <div><h2 className="text-4xl">{p.name}</h2><p className="mt-2 max-w-prose">{p.lead}</p><p className="mt-4 font-semibold text-bosque underline">Ver ficha</p></div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
