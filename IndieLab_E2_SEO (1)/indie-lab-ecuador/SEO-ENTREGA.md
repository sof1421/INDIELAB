# E2 — Publicado + SEO

La marca del ZIP recibido es Indie Lab Ecuador. Se conserva sin renombrar.

1. Confirmar el dominio real de Cloudflare Pages. Sustituir la dirección provisional en astro.config.mjs o definir SITE_URL con la URL real en Cloudflare. El robots.txt se genera automáticamente desde esa misma dirección para evitar discrepancias.
2. Con Node 22 o superior compatible, ejecutar npm install y npm run verificar. No se pudo instalar dependencias en el entorno de preparación por falta de acceso al registro npm. Si alguna versión original no está disponible, revisar compatibilidad antes de cambiarla.
3. Commit y Sync en el repositorio original. Cloudflare: comando npm run build, salida dist. Esperar Success.
4. Comprobar /sitemap-index.xml, /sitemap-0.xml, /robots.txt, una ruta inexistente, canonical, description, un h1 por página y securityheaders.com.
5. En Google Search Console agregar propiedad de prefijo URL real, copiar la etiqueta HTML auténtica en Layout.astro antes de title, verificar, publicar y confirmar propiedad. Enviar sitemap-index.xml y solicitar indexación de inicio.
6. Entregar e2.pdf con enlace real y tres capturas auténticas: propiedad verificada, sitemap enviado, indexación solicitada o cuota superada.

No se ha publicado ni verificado la propiedad. No se incluyen capturas simuladas. El correo y las redes vacíos del proyecto original se omiten del JSON-LD.
