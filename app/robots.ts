import { SITE } from "@/lib/site";
export const dynamic = "force-static";
export default function robots() {
  const hide = !!process.env.NEXT_PUBLIC_NOINDEX; // demo para el cliente: que Google no la indexe
  return { rules: hide ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE.url}/sitemap.xml` };
}
