import { asset } from "@/lib/asset";
// light = versión clara para fondos oscuros (public/logo-light.png)
export default function Logo({ light = false, className = "h-12" }: { light?: boolean; className?: string }) {
  return <img src={asset(light ? "/logo-light.png" : "/logo.png")} alt="La Dulzona, el sabor de lo natural" width={649} height={356} className={`w-auto ${className}`} />;
}
