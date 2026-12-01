// Exportación estática para GitHub Pages. NEXT_PUBLIC_BASE_PATH lo pone el workflow (/nombre-del-repo).
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default { reactStrictMode: true, output: "export", trailingSlash: true, images: { unoptimized: true }, ...(base ? { basePath: base } : {}) };
