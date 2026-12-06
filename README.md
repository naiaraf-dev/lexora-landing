# Lexora · Sitio web

![Vista previa del sitio de Lexora: logo, el título "La causa completa, en un solo lugar." y las etiquetas Causas y expedientes, Previsión y pago de sentencia, y Litis · IA, sobre fondo azul oscuro](docs/preview.png)

Landing de venta de **Lexora**, un sistema de gestión de expedientes judiciales para abogados, estudios jurídicos y áreas legales. Lexora reúne en un solo lugar lo que hoy está repartido: clientes, causas, estados y tareas, documentos, previsión y pago de sentencia, y Litis, un asistente con IA.

**Sitio:** [lexora-sistema.vercel.app](https://lexora-sistema.vercel.app)

## Qué tiene

- **Recorrido de demos con scroll fijo.** Seis grabaciones del sistema real. En desktop con mouse, la escena queda fija y cada demo avanza con el scroll. En táctil, o con movimiento reducido, se recorren con pestañas.
- **Comparación interactiva con el sistema judicial.** A la izquierda, una consulta de actuaciones como la de cualquier sistema judicial. A la derecha, lo que suma Lexora sobre la misma causa. Al pasar el mouse, enfocar con el teclado o tocar una actuación, se resalta lo que Lexora agrega sobre ese hecho.
- **Módulos con mini interfaces animadas.** Cada tarjeta muestra una versión reducida de la pantalla real: causas que se expanden, Litis respondiendo, un checklist que se completa, el circuito de un pago, el log con filtro y exportación. Animan solo mientras están en pantalla.
- **Seguridad:** infraestructura, documentos protegidos y un ejemplo animado del log de auditoría.
- **Preguntas frecuentes** en un acordeón accesible.
- **Formulario para pedir una demo**, con envío por mail.
- **Política de privacidad** en `/privacidad`, con índice lateral en pantallas grandes y consentimiento obligatorio en el formulario.

## Decisiones técnicas

- **Una sola condición para los efectos de scroll.** `src/lib/useScrollFx.ts` define una media query compartida: desktop (1024 px o más), con mouse y sin `prefers-reduced-motion`. Las escenas fijas, el parallax y el texto que se revela con el scroll se activan solo si se cumple. En CSS existe la misma condición como variante de Tailwind (`fijo:`), así el layout no salta al hidratar. En táctil y con movimiento reducido hay siempre una versión estática y completa, no una versión recortada.
- **Server Action con defensas.** El formulario se envía con una Server Action (`src/app/actions/contacto.ts`):
  - validación con Zod en el servidor (`src/lib/contacto.schema.ts`), incluida la aceptación de la política de privacidad;
  - honeypot contra bots;
  - límite de 5 pedidos cada 10 minutos por IP. La IP se usa solo para eso y se descarta al vencer la ventana.

  El mail al equipo se arma con React Email (`src/emails/`), con versión HTML y de texto plano, y lleva como *reply-to* el mail de quien lo pidió. Opcionalmente (`AUTO_REPLY_ENABLED=true`), quien pide la demo recibe una confirmación con un texto fijo, que no repite nada de lo que escribió salvo su nombre de pila.
- **Datos de ejemplo en una sola fuente.** Todos los textos y datos de ejemplo viven en `src/lib/data.ts`. Son ficticios pero coherentes entre sí: hay una "biblia" con dos causas laborales (números, fechas, estados, tareas, documentos, novedades, pagos y log) que siguen las reglas reales del sistema. Las secciones leen de ahí, así que la misma causa se ve igual en toda la página.
- **Páginas estáticas.** `/` y `/privacidad` se prerenderizan en el build, con Cache Components activado. El año del copyright se fija también en el build: no hay fechas calculadas en el render.
- **Sin cookies.** El sitio no setea cookies ni usa analítica o publicidad.
- **Accesibilidad:**
  - foco visible en todos los controles;
  - errores del formulario vinculados con `aria-describedby`;
  - animaciones decorativas ocultas para lectores de pantalla y pausadas fuera de pantalla;
  - la comparación, el acordeón de preguntas y el índice de la política se usan también con teclado.

## Pruebas

Cada cambio se verifica con este protocolo:

- `npm run lint` y `npm run build` sin errores ni advertencias.
- Seis resoluciones: 390x844, 820x1180 (táctil), 1280x720, 1366x768, 1440x900 y 1920x1080, en modo normal y con `prefers-reduced-motion`.
- En todas: sin scroll horizontal, sin contenido recortado y con la consola limpia.
- Navegación con teclado y foco visible en todos los controles.
- Cookies: se revisa el build de producción (`npm run build && npm run start`) para confirmar que el sitio no setea ninguna.

## Stack

| | Versión |
| --- | --- |
| Next.js (App Router, Turbopack) | 16.5.0 |
| React y React DOM | 19.3.1 |
| TypeScript | 5.9 |
| Tailwind CSS | 4.3.3 |
| Motion | 15.0.1 |
| Zod | 4.6.7 |
| Resend | 6.42.0 |
| React Email (`@react-email/components`) | 1.0.12 |
| Lucide React | 1.87.0 |
| ESLint (`eslint-config-next`) | 10 |

Tipografías: Sora y DM Sans, vía Fontsource.

## Cómo correrlo en local

Requiere Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local   # completá los valores
npm run dev                  # http://localhost:3000
```

Sin `RESEND_API_KEY`, en desarrollo el formulario responde bien y muestra el pedido en la consola, sin enviar nada.

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (prerenderiza las páginas) |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint |
| `npm run email:dev` | Vista previa de los mails en http://localhost:3030 |

## Estructura

```
src/
├── app/
│   ├── page.tsx              Landing
│   ├── privacidad/page.tsx   Política de privacidad
│   ├── actions/contacto.ts   Server Action del formulario
│   ├── layout.tsx            Metadatos, fuentes y estilos globales
│   └── globals.css           Tema (colores, fuentes, animaciones) y variantes `fijo` y `bajo`
├── components/               Una sección por archivo: Hero, Problem (incluye la comparación),
│                             DemoTour, Modules y ModuloAnim, Security, Faq, Contact, Nav, Footer…
└── lib/
    ├── data.ts               Textos y datos de ejemplo (fuente única)
    ├── config.ts             Opciones del formulario y contacto público
    ├── contacto.schema.ts    Validación con Zod
    ├── useScrollFx.ts        Condición compartida de los efectos de scroll
    └── useCiclo.ts           Ciclos de animación que se pausan fuera de pantalla
src/emails/                   Mails con React Email: pedido al equipo y confirmación al interesado
public/media/                 Videos y portadas de las demos, logos
```

## Variables de entorno

Los nombres y ejemplos están en [`.env.example`](.env.example). Los valores reales van en `.env.local`, que no se sube al repo.

| Variable | Para qué sirve | ¿Obligatoria? |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio, para los metadatos y la imagen al compartir el link | Sí, en producción |
| `RESEND_API_KEY` | Clave de Resend para enviar los pedidos de demo | Sí, en producción |
| `CONTACT_TO_EMAIL` | Mail o mails (separados por coma) que reciben los pedidos | Sí, en producción |
| `CONTACT_FROM_EMAIL` | Remitente del mail, de un dominio verificado en Resend | Recomendada |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Mail de contacto visible en la página | No |
| `NEXT_PUBLIC_LINKEDIN_URL` | Perfil de LinkedIn visible en contacto y en el pie | No |
| `AUTO_REPLY_ENABLED` | `true` activa la respuesta automática al interesado. Por defecto, `false` | No |
| `AUTO_REPLY_FROM` | Remitente de la respuesta automática. Si está vacía, se usa `CONTACT_FROM_EMAIL` | No |

## Deploy en Vercel

1. Importá el repositorio en Vercel. Detecta Next.js solo.
2. En **Settings → Environment Variables**, cargá las variables de la tabla de arriba para el entorno *Production*.
3. Hacé el primer deploy y, cuando tengas la URL final (la de Vercel o tu dominio), cargala en `NEXT_PUBLIC_SITE_URL`.
4. Hacé **Redeploy**. Las variables `NEXT_PUBLIC_*` se insertan en el build, así que un cambio en ellas recién se ve después de volver a construir el sitio.

---

© 2026 Lexora. Todos los derechos reservados.
