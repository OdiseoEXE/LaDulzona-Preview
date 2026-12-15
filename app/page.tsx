
import Link from "next/link";
import ScrollHero from "@/components/ScrollHero";
import Photo from "@/components/Photo";
import ContactPhones from "@/components/ContactPhones";
import { Section, Btn, Fa } from "@/components/ui";
import { PAGES, PRODUCTS } from "@/lib/site";

export const metadata = {
  title: { absolute: "LD | Naranjas, limones y mandarinas" },
  description: "Catálogo de naranjas, limones y mandarinas para mayoristas y distribuidores. Variedades y calendario de recolección.",
  alternates: { canonical: "/" }
};

const phases = PAGES.find((p) => p.slug === "nuestro-trabajo")!.blocks;
const PH = ["fa-tractor", "fa-handshake", "fa-truck-fast"];

const facts = [
  ["fa-location-dot", "Origen en la Región de Murcia"],
  ["fa-seedling", "Producción propia y aprovisionamiento"],
  ["fa-truck-fast", "Venta profesional por volumen"]
];

const contact = [
  ["fa-location-dot", "Región de Murcia, España"]
];

export default function Home() {
  return (
    <>
      <ScrollHero />

      <div className="bg-natural py-3.5 text-marfil">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-2 px-5 text-[15px] font-semibold">
          {facts.map(([i, t]) => (
            <span key={t} className="flex items-center gap-2">
              <Fa n={i} />{t}
            </span>
          ))}
        </div>
      </div>

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <p className="k">Quiénes somos</p>
            <h2 className="text-4xl md:text-5xl">Una empresa murciana con vocación nacional</h2>
            <p className="mt-5 max-w-prose text-lg">
              El proyecto lo impulsan dos jóvenes socios que trabajan tierras propias y compran cosechas a otros agricultores de Murcia para llevarlas a mayoristas, distribuidores y mercados de toda España.
            </p>
            <div className="mt-8">
              <Btn href="/quienes-somos" dark>Conoce el proyecto</Btn>
            </div>
          </div>
          <div className="pb-3.5 pr-3.5">
            <Photo name="quienes-somos" alt="Mano recogiendo una naranja del árbol" label="los socios en la finca" className="shape fl h-[460px] w-full" />
          </div>
        </div>
      </Section>

      <Section tone="bg-crema">
        <p className="k">Qué ofrecemos</p>
        <h2 className="text-4xl md:text-5xl">Nuestros cítricos</h2>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link key={p.slug} href={`/citricos/${p.slug}`} className="card block overflow-hidden !p-0">
              <Photo name={p.slug} alt={`${p.name} de Murcia`} label={p.name.toLowerCase()} className="h-56 w-full" />
              <div className="p-6">
                <h3 className="text-3xl">{p.name}</h3>
                <p className="mt-2">{p.lead}</p>
                <p className="mt-4 font-semibold text-bosque">Ver ficha <Fa n="fa-arrow-right" /></p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="bg-marfil">
        <p className="k">Del árbol al comprador</p>
        <h2 className="text-4xl md:text-5xl">Cómo trabajamos</h2>
        <div className="stg mt-10 grid gap-8 md:grid-cols-3">
          {phases.map((b, i) => (
            <div key={b.h}>
              <div className="ico"><Fa n={PH[i]} /></div>
              <h3 className="mt-4 text-2xl">{b.h}</h3>
              <p className="mt-2">{b.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="bg-[#E6ECDD]">
        <p className="k">Nuestros campos</p>
        <h2 className="mb-8 text-4xl md:text-5xl">Origen murciano</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Photo name="nuestro-trabajo" alt="Naranjos cargados de fruta en una finca" label="finca de naranjos" className="frame h-[340px] w-full" />
          <Photo name="distribucion-nacional" alt="Naranjos en una finca bajo un cielo azul" label="campo de cítricos" className="frame h-[340px] w-full" />
        </div>
      </Section>

      <Section tone="bg-bosque text-marfil">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="k !text-citrico">Agricultores</p>
            <h2 className="text-4xl text-marfil md:text-5xl">¿Eres agricultor de cítricos? Queremos conocerte</h2>
            <p className="mt-4 max-w-prose text-crema">
              Buscamos agricultores de Murcia interesados en vender su cosecha. Los precios y condiciones se acuerdan de forma individual.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/agricultores">Cuéntanos tu finca</Btn>
              <Btn href="/contacto" alt>Soy comprador</Btn>
            </div>
          </div>
          <Photo name="agricultores" alt="Naranjos en plena producción" label="agricultores de Murcia" className="frame h-[340px] w-full" />
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div className="card !border-t-2">
            <p className="k">Contacto comercial</p>
            <h2 className="text-3xl">Solicita presupuesto</h2>
            <ul className="mt-5 space-y-3">
              {contact.map(([i, t]) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="text-natural"><Fa n={i} /></span>{t}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Btn href="/contacto" dark>Solicitar presupuesto</Btn>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-2xl">Habla directamente con nosotros</h3>
            <ContactPhones />
          </div>
        </div>
      </Section>
    </>
  );
}
