# Lexora · Sitio web

Landing de venta de Lexora con formulario para pedir demos.
Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Motion + Zod + Resend.

## Arrancar

```bash
npm install
cp .env.example .env.local   # completar las variables
npm run dev                  # http://localhost:3000
```

Sin `RESEND_API_KEY`, en desarrollo el formulario responde OK y muestra el pedido en la consola. En producción, sin esa variable, el formulario muestra un error.

## Formulario de contacto

- **Server Action:** `src/app/actions/contacto.ts`. Valida con Zod (`src/lib/contacto.schema.ts`), tiene honeypot antispam y un límite de 5 pedidos cada 10 minutos por IP.
- **Envío por mail con [Resend](https://resend.com):** tiene plan gratis. El mail llega a `CONTACT_TO_EMAIL` con *reply-to* del interesado, así que se responde directo desde la casilla.
- Para enviar desde un dominio propio (`demo@tudominio.com`), primero hay que verificar el dominio en Resend. Mientras tanto se puede usar `onboarding@resend.dev`, que solo entrega al mail de la cuenta de Resend.
- El límite por IP vive en memoria de cada instancia. Si hay mucho tráfico, conviene reemplazarlo por Upstash Ratelimit.

## Dónde está cada cosa

| Archivo | Qué tiene |
| --- | --- |
| `src/lib/data.ts` | Todos los textos: demos, módulos, problema, seguridad, roadmap y planes |
| `src/lib/config.ts` | Opciones del formulario y contacto público (desde variables `NEXT_PUBLIC_*`) |
| `src/components/` | Una sección por archivo (`Hero`, `Problem`, `DemoTour`, `Modules`, `Security`, `Future`, `Contact`, `Footer`) |
| `src/app/globals.css` | Colores de marca, fuentes y utilidades |
| `src/app/icon.png`, `apple-icon.png`, `favicon.ico` | Íconos de la pestaña (logo LX) |
| `src/app/opengraph-image.png` | Imagen de la vista previa al compartir el link en LinkedIn |
| `public/media/` | Videos de las demos, portadas y logos |

## Deploy en Vercel

1. Subir el repo a GitHub e importarlo en [vercel.com/new](https://vercel.com/new). Detecta Next.js solo.
2. En *Settings → Environment Variables*, cargar las del `.env.example`, con `NEXT_PUBLIC_SITE_URL` igual a la URL final.
3. Deploy. Para revisar la vista previa en LinkedIn antes de publicar, usar el [Post Inspector](https://www.linkedin.com/post-inspector/).
