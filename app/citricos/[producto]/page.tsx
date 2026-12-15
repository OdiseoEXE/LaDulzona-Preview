
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { Section, Btn } from "@/components/ui";
import { PRODUCTS } from "@/lib/site";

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
      <Section tone="bg-crema">
        <div className="rise grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="k">Catálogo LD</p>
            <h1 className="text-5xl md:text-6xl">{p.name}</h1>
            <p className="mt-5 text-lg">{p.lead}</p>
            <div className="mt-8">
              <Btn href="/contacto">Solicitar presupuesto</Btn>
            </div>
          </div>
          <Photo name={p.slug} alt={`${p.name} seleccionada para distribución`} label={p.name.toLowerCase()} className="shape fl h-96 w-full" />
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <p className="k">Catálogo de variedades</p>
          <h2 className="text-3xl md:text-4xl">Variedades de {p.name.toLowerCase()}</h2>
          <p className="mt-3">
            Consulta las características principales, la época habitual de recolección y los calibres comerciales de cada variedad.
          </p>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {p.varieties.map((v, i) => (
            <article key={v.name} className="card !p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-2xl">{v.name}</h3>
                <span className="rounded-full bg-[#E6ECDD] px-3 py-1 text-xs font-bold text-bosque">
                  Variedad {i + 1}
                </span>
              </div>

              <p className="mt-4 leading-relaxed">{v.description}</p>

              <div className="mt-5 border-t border-bosque/15 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-bosque">
                  Época habitual de recolección
                </p>
                <p className="mt-1 font-semibold">{v.harvest}</p>
              </div>

              <div className="mt-4 border-t border-bosque/15 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-bosque">
                  Calibres comerciales
                </p>
                <p className="mt-1 text-sm leading-relaxed">{v.calibres}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="bg-crema">
        <div className="max-w-4xl">
          <p className="k">Información técnica</p>
          <h2 className="text-3xl">Escala de calibres de {p.name.toLowerCase()}</h2>
          <p className="mt-3 leading-relaxed">{p.calibreNote}</p>

          <div className="mt-6 rounded-lg border border-bosque/15 bg-white/60 p-5">
            <h3 className="text-lg font-semibold text-bosque">Calibres a medida</h3>
            <p className="mt-2 leading-relaxed">
              Los calibres indicados son referencias comerciales habituales.
              Adaptamos la selección y confección de cada producto a las
              necesidades de nuestros clientes y a las especificaciones de
              cada pedido. Consúltanos para preparar tu pedido a medida.
            </p>
          </div>

          <p className="mt-4 text-sm text-grafito/70">
            Los diámetros son referencias de la escala comercial europea.
            La disponibilidad real de cada calibre depende de la campaña,
            la parcela, la selección y el lote. Los meses indicados son
            orientativos y pueden adelantarse o retrasarse según las
            condiciones meteorológicas y la zona de cultivo.
          </p>

          <p className="mt-3 text-xs text-grafito/60">
            Referencias:{" "}
            <a className="underline" href="https://ivia.gva.es/documents/161862582/162348673/calendarios_recoleccion_general.pdf/3cfb1c16-22a8-40cd-8c57-ceae070b3fce" target="_blank" rel="noreferrer">
              calendario de recolección del IVIA
            </a>
            {" · "}
            <a className="underline" href="https://boe.es/buscar/doc.php?id=DOUE-L-2023-81539&lang=es" target="_blank" rel="noreferrer">
              normativa europea de calibres
            </a>
            {" · "}
            <a className="underline" href="https://www.mercalicante.com/es/guia-visual/limon-1.html" target="_blank" rel="noreferrer">
              información varietal del limón
            </a>
            {" · "}
            <a className="underline" href="https://cocalni.com/productos/" target="_blank" rel="noreferrer">
              calendario varietal de mandarina
            </a>.
          </p>

          <div className="mt-8">
            <Btn href="/contacto">Consultar disponibilidad y formatos</Btn>
          </div>
        </div>
      </Section>
    </>
  );
}
