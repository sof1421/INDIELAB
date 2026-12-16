# CAMBIOS — Indie Lab Ecuador

Se respetó la estructura oficial de la plantilla y se conservó el diseño visual y los textos del código fuente proporcionado. Cada sección del sitio es un componente React montado mediante un componente Astro independiente.

## Prompt 01 · Identidad
- Se incorporó la hoja de estilos original sin rediseñarla (`src/styles/indie.css`).
- Se integraron los siete tokens oficiales al archivo `src/styles/global.css` para comprobación de contraste.
- Se mantuvieron colores, rejilla, tipografías, composiciones, ecualizador, ondas y transiciones; los elementos «reveal» se observan con Motion.
- Se oscureció mínimamente el azul **solo de botones con texto pequeño** (`#1F63EE`) para alcanzar 4.5:1; el azul original `#256FFF` se conserva como color de la marca.

## Prompt 02 · Marco
- Se trasladó el sitio de React a la plantilla Astro mediante integración oficial de React.
- Se conservaron el encabezado y pie originales y se enlazaron ocho páginas reales.
- Se conserva el menú desplegable responsivo, el encabezado fijo y la llamada a postular en móvil.
- Se creó `src/layouts/Layout.astro` con metadatos independientes por página.

## Prompt 03 · Inicio / Portada
- Componente propio `src/components/inicio/Portada.astro` basado en `Hero`.
- Se conservaron el título, descripción, CTA, recuadro Generación 001, foto externa temporal y animaciones.

## Prompt 04 · Inicio / Escena independiente
- Componente propio `src/components/inicio/EscenaIndependiente.astro` basado en `Vision`.
- Se conservaron textos, fotografía de ensayo temporal y tres ejes de trabajo.

## Prompt 05 · El programa / Generación 001
- Se conserva el título original, el texto de presentación y la composición de columnas.
- `src/components/el-programa/Generacion001.astro` monta exclusivamente esta sección.

## Prompt 06 · El programa / Actividades del programa
- Se mantienen las pestañas originales con los tres meses, actividades, nota y CTA.
- `src/components/el-programa/ActividadesPrograma.astro` es un componente separado que conserva el estado de pestañas.

## Prompt 07 · Qué hacemos / Servicios
- Se mantienen Indie Press, Indie Live e Indie Release con beneficios y estado piloto/futuro.
- Los CTA abren contacto con su motivo preseleccionado.

## Prompt 08 · Artistas
- Se conservan las tres tarjetas de bandas y sus estados reales, sin inventar integrantes.

## Prompt 09 · Alianzas
- Se conservan las cuatro categorías de colaboración y CTA a contacto.

## Prompt 10 · Postula tu banda
- Se mantuvo el formulario de postulación con validaciones, campos y consentimiento.
- No se simula el envío: sin webhook configurado informa explícitamente que los datos **no se enviaron**.

## Prompt 11 · Contacto
- Se conservan los campos, motivos, validaciones y canales pendientes del sitio original.
- El formulario no confirma éxito sin respuesta real del webhook.

## Prompt 12 · Preguntas frecuentes
- Se conservan las ocho preguntas y respuestas presentes en el código original entregado por la estudiante y su acordeón; se incorporaron al brief como actualización de contenido.

## Prompt 13 · Política de privacidad
- Ruta `/privacidad` con texto idéntico al pie original y enlaces de privacidad corregidos.

## Prompt 14 · Revisión final
- Se revisó estáticamente el mapa, enlaces internos, etiquetas, encabezados y ausencia de `node_modules`/`dist`.
- Se comprobó el contraste de tokens con `npm run marca` sin dependencias externas.
- **Pendiente en este entorno:** ejecutar `npm install` y `npm run verificar` con acceso al registro npm. No se afirma una compilación que no se ha realizado.
- Las fuentes originales siguen servidas por Google Fonts; no se inventan archivos locales.
- Los formularios requieren `VITE_MAKE_WEBHOOK_URL` para recibir mensajes reales; ninguna URL privada se ha incluido.
