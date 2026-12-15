
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Form from "@/components/Form";
import ContactPhones from "@/components/ContactPhones";
import { Section, Fa } from "@/components/ui";
import { PAGES } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

const ICONS: Record<string, string[]> = {
  "nuestro-trabajo": ["fa-tractor", "fa-handshake", "fa-truck-fast"],
  "calidad-y-trazabilidad": ["fa-magnifying-glass-location", "fa-certificate", "fa-file-circle-check", "fa-clipboard-check"],
  "distribucion-nacional": ["fa-boxes-stacked", "fa-store", "fa-calendar-check", "fa-handshake"],
};

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = PAGES.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.desc, alternates: { canonical: `/${p.slug}` } } : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.slug === slug);
  if (!p) notFound();

  const icons = ICONS[p.slug] ?? [];

  return (
    <>
      <div className="bg-bosque py-16 text-marfil">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div className="rise">
            <p className="k !text-citrico">LD · Proyecto agrícola</p>
            <h1 className="text-4xl text-marfil md:text-6xl">{p.h1}</h1>
            <p className="mt-6 text-lg text-crema">{p.intro}</p>
          </div>
          <div className="pb-3.5 pr-3.5">
            <Photo name={p.slug} alt={p.photo} label={p.photo} className="shape fl h-[380px] w-full" />
          </div>
        </div>
      </div>

      {p.body && (
        <Section>
          <div className="max-w-2xl space-y-6 text-lg leading-8">
            {p.body.map((t) => <p key={t}>{t}</p>)}
            {p.quote && (
              <blockquote className="border-l-4 border-citrico pl-6 font-serif text-3xl leading-snug text-bosque">
                {p.quote}
              </blockquote>
            )}
          </div>
        </Section>
      )}

      {p.blocks.length > 0 && (
        <Section tone="bg-crema">
          <div className="grid gap-7 md:grid-cols-2">
            {p.blocks.map((b, i) => (
              <article key={b.h} className="card">
                <div className="ico"><Fa n={icons[i] ?? "fa-leaf"} /></div>
                <h2 className="mt-4 text-2xl">{b.h}</h2>
                <p className="mt-2">{b.p}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      {slug === "contacto" && (
        <Section>
          <div className="max-w-4xl">
            <p className="k">Contacto directo</p>
            <h2 className="mb-6 text-3xl">Habla directamente con nuestros socios</h2>
            <ContactPhones />
          </div>
        </Section>
      )}

      {p.form && (
        <Section tone="bg-crema">
          <div className="max-w-3xl">
            <Form kind={p.form} />
          </div>
        </Section>
      )}
    </>
  );
}
