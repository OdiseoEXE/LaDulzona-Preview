import Image from "next/image";

export default function Logo({ className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <Image
        src="/logo-ld.webp"
        alt="LD"
        width={292}
        height={270}
        priority
        className="h-full w-auto object-contain"
      />
    </span>
  );
}
