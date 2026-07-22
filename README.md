# Begroup Ecosistema

Landing multi-página que presenta los tres nichos de negocio de **Begroup EC** (empresa ecuatoriana de tecnología contable): usuario final, empresas B2B y contadores/distribuidores.

🔗 **Producción:** https://socket-studio.com/demo-aplicaciones/begroup-ecosistema/

## Páginas

| Ruta | Audiencia | Contenido |
|---|---|---|
| `/` | Todas | Hero editorial, router de audiencias, ecosistema de 8 productos, stats, testimonios |
| `/para-ti/` | Usuario final | Firma electrónica paso a paso, Amelia, firmador web, OREL, plantillas, BPay, capacitaciones |
| `/para-empresas/` | B2B | Marcas blancas (facturación, firmador, firmas), distribución, BPay, web, desarrollo a medida |
| `/para-contadores/` | Contadores | Panel de contadores Amelia, distribución de firmas con tabla de precios, productos revendibles |

## Stack

- **React 18** + **Vite 6** (MPA multi-entry — cada página es un HTML independiente, sin necesidad de rewrites en el servidor)
- **Tailwind CSS 3.4** con design tokens de marca (`royal #042396`, `cyan #16C0E6`, tipografía Fraunces + Inter)
- **Framer Motion** para animaciones de entrada y micro-interacciones
- **Lucide React** para iconografía SVG consistente

## Decisiones de diseño

- Dirección editorial premium: serif display (Fraunces) + cuerpo Inter, paleta corporativa real extraída del branding oficial.
- Mockups de producto **codificados** (panel contador, factura Amelia, flujo de emisión de firma) en vez de imágenes stock.
- Conversión: CTAs de WhatsApp con mensajes precargados por nicho, tabla real de precios de distribuidor, router de audiencias en el hero.
- Accesibilidad: skip links, `aria-current` en navegación, focus rings visibles, `prefers-reduced-motion`, contraste AA.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:5173/demo-aplicaciones/begroup-ecosistema/
npm run build   # genera dist/
```

## Deploy

Build estático subido por SFTP/SSH a `/var/www/html/socket-studio/demo-aplicaciones/begroup-ecosistema/` en el VPS de Socket Studio. `git push` no despliega (no hay CI).

---

Desarrollado por [Socket Studio](https://socket-studio.com) para Begroup EC.
