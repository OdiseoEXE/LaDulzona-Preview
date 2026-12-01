import Link from "next/link";
export const Section = ({ children, tone = "" }: { children: React.ReactNode; tone?: string }) => (
  <section className={`py-20 ${tone}`}><div className="mx-auto max-w-6xl px-5">{children}</div></section>
);
export const Btn = ({ href, children, alt = false, dark = false }: { href: string; children: React.ReactNode; alt?: boolean; dark?: boolean }) => (
  <Link href={href} className={`btn ${alt ? "btn-o" : dark ? "btn-d" : ""}`}>{children}</Link>
);
export const Fa = ({ n }: { n: string }) => <i className={`fa-solid ${n}`} aria-hidden="true" />;
