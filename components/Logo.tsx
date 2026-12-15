import Image from "next/image";
import { asset } from "@/lib/asset";

export default function Logo({ className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <Image
        src={asset("/logo-ld.webp")}
        alt="La Dulzona"
        width={292}
        height={270}
        priority
        className="h-full w-auto object-contain"
      />
    </span>
  );
}
