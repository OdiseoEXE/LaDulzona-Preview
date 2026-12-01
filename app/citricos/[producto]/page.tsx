import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { Section, Btn } from "@/components/ui";
import { PENDING, PRODUCTS, SPECS } from "@/lib/site";
type P = { params: Promise<{ producto: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ producto: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { producto } = await params;
  const p = PRODUCTS.find((x) => x.slug === producto);
  return p ? { title: p.title, description: p.desc, alternates: { canonical: `/citricos/${p.slug}` } } : {};
}
export default async function Producto({ params }: P) {
  const { producto } = await params;
  const p = PRODUCTS.find((x) => x.slug === producto);
  if (!p) notFound();
  return (
    <>
      <Section tone="bg-crema"><div className="rise grid items-center gap-10 md:grid-cols-2">
        <div><h1 className="text-5xl md:text-6xl">{p.name}</h1><p className="mt-5 text-lg">{p.lead}</p><div className="mt-8"><Btn href="/contacto">Solicitar presupuesto</Btn></div></div>
        <Photo name={p.slug} alt={`${p.name} de Murcia`} label={p.name.toLowerCase()} className="shape fl h-96 w-full" />
      </div></Section>
      <Section>
        <h2 className="text-3xl">Ficha del producto</h2>
        <dl className="mt-8 grid gap-6 md:grid-cols-2">{SPECS.map((s) => <div key={s} className="border-t border-bosque/20 pt-3"><dt className="font-semibold text-bosque">{s}</dt><dd className="mt-1">{PENDING}</dd></div>)}</dl>
      </Section>
    </>
  );
}
