import { existsSync } from "fs";
import { join } from "path";
import { asset } from "@/lib/asset";
// Copia tu foto en public/img/<name>.jpg y sustituye automáticamente al marcador.
export default function Photo({ name, alt, label, className = "" }: { name: string; alt: string; label: string; className?: string }) {
  if (existsSync(join(process.cwd(), "public/img", `${name}.jpg`)))
    return <img src={asset(`/img/${name}.jpg`)} alt={alt} width={1600} height={1000} loading="lazy" className={`object-cover ${className}`} />;
  return <div role="img" aria-label={alt} className={`flex items-end bg-gradient-to-br from-natural to-bosque p-4 text-xs text-crema/80 ${className}`}>Foto provisional: {label}</div>;
}
