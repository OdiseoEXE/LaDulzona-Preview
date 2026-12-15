# LD — web corporativa
Next.js 15 (App Router) · TypeScript · Tailwind 3.

## Ejecutar
    npm install
    npm run dev      # http://localhost:3000
Variables (.env.local): NEXT_PUBLIC_SITE_URL, LEAD_WEBHOOK_URL (recepción de formularios: Make, Zapier, n8n, CRM), NEXT_PUBLIC_GSC_TOKEN (Search Console).

## Dirección creativa
Mediterránea premium y editorial: verde bosque dominante, naranja solo en CTA y detalles, crema para calidez. Cormorant Garamond en titulares, Manrope en texto. Fotografía grande, mucho espacio en blanco, una sola animación de entrada.

## Logotipo
Logo oficial en public/logo.png (fondos claros) y public/logo-light.png (versión clara para fondos oscuros); el favicon es app/icon.png (la naranja). Se usa desde components/Logo.tsx. Lo siguiente era la propuesta provisional:
Identidad visual LD: símbolo de iniciales con hoja y arco naranja. Se utiliza en components/Logo.tsx y como icono del sitio.

## Dónde editar
- lib/site.ts: textos, navegación, productos, title/description por página.
- public/img/<nombre>.jpg: sustituye el marcador provisional (hero, naranja, limon, mandarina, quienes-somos, nuestro-trabajo, calidad-y-trazabilidad, distribucion-nacional, agricultores, contacto).
- public/video/hero.mp4 y hero.jpg: fondo del inicio, que avanza con el scroll (components/ScrollHero.tsx). El mp4 está recodificado con un fotograma clave cada 2 para que el scrub sea fluido; si lo cambias: ffmpeg -i tu.mp4 -an -vf scale=1600:-2 -c:v libx264 -crf 24 -pix_fmt yuv420p -x264-params keyint=2:min-keyint=1:scenecut=0 -movflags +faststart public/video/hero.mp4
- app/api/lead/route.ts: destino de los formularios.

## Pendiente
Fotos reales, datos de producto (aparecen como «pendiente de confirmar»), certificaciones, política de privacidad y cookies, GA4 con consentimiento, schema Product cuando existan fichas comerciales reales.

## Diseño e iconos
Estilo de la demo de referencia (botones redondeados, tarjetas con borde de color, imagen con forma orgánica) con la paleta visual del proyecto. Iconos: Font Awesome Free (`@fortawesome/fontawesome-free`, ya en package.json). Las fotos de public/img son provisionales (naranja, quienes-somos, nuestro-trabajo, calidad-y-trazabilidad, distribucion-nacional, agricultores, contacto); limón y mandarina siguen con marcador.

## Publicar en GitHub Pages (demo para el cliente)
Sube el proyecto a un repositorio público, en Settings > Pages elige Source: GitHub Actions, y cada `git push` a `main` publica en https://USUARIO.github.io/NOMBRE-REPO/ (workflow en .github/workflows/deploy.yml). La demo se publica con noindex y los formularios no envían nada hasta definir NEXT_PUBLIC_FORM_URL (p. ej. Formspree). Para alojamiento con servidor (Vercel, Netlify...) se puede recuperar la API de formularios desde extras/lead-route.ts.txt (app/api/lead/route.ts) quitando `output: "export"` de next.config.mjs.
