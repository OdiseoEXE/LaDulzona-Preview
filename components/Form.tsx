"use client";
import { useState } from "react";
type F = { name: string; label: string; type?: string; req?: boolean; options?: string[]; area?: boolean };
const t = (name: string, label: string, type = "text", req = false): F => ({ name, label, type, req });
const s = (name: string, label: string, options: string[]): F => ({ name, label, options });
const m: F = { name: "mensaje", label: "Mensaje", area: true };
const FORMS: Record<string, { cta: string; fields: F[] }> = {
  agricultores: { cta: "Enviar mis datos", fields: [t("nombre", "Nombre", "text", true), t("municipio", "Municipio"), t("telefono", "Teléfono", "tel", true), t("correo", "Correo", "email", true), s("producto", "Producto que cultiva", ["Naranja", "Limón", "Mandarina", "Varios"]), t("hectareas", "Hectáreas aproximadas", "number"), t("disponibilidad", "Disponibilidad"), m] },
  contacto: { cta: "Solicitar presupuesto", fields: [t("nombre", "Nombre", "text", true), t("empresa", "Empresa", "text", true), t("correo", "Correo electrónico", "email", true), t("telefono", "Teléfono", "tel"), s("producto", "Producto de interés", ["Naranja", "Limón", "Mandarina", "Varios"]), t("volumen", "Volumen aproximado"), t("destino", "Destino de la mercancía"), s("tipo", "Tipo de comprador", ["Mayorista", "Distribuidor", "Mercado central", "Empresa hortofrutícola", "Otro"]), m] },
};
export default function Form({ kind }: { kind: "agricultores" | "contacto" }) {
  const { cta, fields } = FORMS[kind];
  const [st, setSt] = useState<"idle" | "sending" | "ok" | "error" | "demo">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt("sending");
    const url = process.env.NEXT_PUBLIC_FORM_URL;
    if (!url) { setSt("demo"); return; }
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ kind, ...data }) });
      setSt(r.ok ? "ok" : "error");
    } catch { setSt("error"); }
  }
  if (st === "demo") return <p role="status" className="rounded bg-marfil p-6 text-bosque">Formulario de demostración: todavía no está conectado y no se ha enviado nada.</p>;
  if (st === "ok") return <p role="status" className="rounded bg-marfil p-6 text-bosque">Recibido. Te responderemos lo antes posible.</p>;
  const cls = "mt-1 w-full rounded border border-grafito/20 bg-white px-3 py-2 font-normal";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input name="web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {fields.map((f) => (
        <label key={f.name} className={`text-sm font-medium ${f.area ? "sm:col-span-2" : ""}`}>{f.label}{f.req && " *"}
          {f.options ? <select name={f.name} className={cls}><option value="">Selecciona</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            : f.area ? <textarea name={f.name} rows={4} className={cls} />
            : <input name={f.name} type={f.type} required={f.req} className={cls} />}
        </label>
      ))}
      <label className="flex gap-2 text-sm sm:col-span-2"><input type="checkbox" name="rgpd" required /> Acepto el tratamiento de mis datos para recibir respuesta a esta solicitud.</label>
      <button disabled={st === "sending"} className="rounded bg-citrico px-6 py-3 font-semibold text-bosque disabled:opacity-60 sm:col-span-2">{st === "sending" ? "Enviando…" : cta}</button>
      {st === "error" && <p role="alert" className="text-red-700 sm:col-span-2">No se pudo enviar. Revisa los datos e inténtalo de nuevo.</p>}
    </form>
  );
}
