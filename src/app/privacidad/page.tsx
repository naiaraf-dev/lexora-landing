import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { IndicePrivacidad } from '@/components/IndicePrivacidad'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos pide el formulario de Lexora, para qué se usan, con quién se comparten y cómo ejercer tus derechos.',
  alternates: { canonical: '/privacidad' },
}

const EMAIL = 'lexora.contacto@gmail.com'

const Correo = () => (
  <a href={`mailto:${EMAIL}`} className="text-brand-300 underline decoration-brand-400/40 underline-offset-4 transition hover:text-white hover:decoration-white/60">
    {EMAIL}
  </a>
)

const secciones: { id: string; titulo: string; contenido: ReactNode }[] = [
  {
    id: 'responsable',
    titulo: 'Responsable',
    contenido: (
      <p>
        El responsable de los datos que se recogen en este sitio es Naiara Feinsilber, con domicilio en Ciudad Autónoma de Buenos Aires, Argentina.
        Para cualquier consulta sobre tus datos, escribinos a <Correo />.
      </p>
    ),
  },
  {
    id: 'datos',
    titulo: 'Qué datos pedimos',
    contenido: (
      <>
        <p>
          Cuando completás el formulario para pedir una demo te pedimos: nombre y apellido, email, cómo ejercés y tamaño de tu equipo (obligatorios), y
          opcionalmente tu estudio u organización y un mensaje.
        </p>
        <p>
          Además, para evitar envíos abusivos, usamos tu dirección IP de forma temporal para limitar la cantidad de pedidos. Nosotros no la guardamos
          ni la asociamos a tus datos.
        </p>
      </>
    ),
  },
  {
    id: 'finalidad',
    titulo: 'Para qué los usamos',
    contenido: (
      <p>
        Solo para responder tu pedido y coordinar la demo. No te vamos a suscribir a newsletters, no vamos a vender ni ceder tus datos, ni a usarlos para
        armar perfiles o publicidad.
      </p>
    ),
  },
  {
    id: 'obligatoriedad',
    titulo: '¿Estás obligado a darlos?',
    contenido: <p>No. Darnos tus datos es voluntario, pero sin los campos obligatorios no podemos responder tu pedido.</p>,
  },
  {
    id: 'proveedores',
    titulo: 'Con quién se comparten y dónde se procesan',
    contenido: (
      <>
        <p>Para que el sitio funcione usamos dos proveedores:</p>
        <ul className="list-disc space-y-1 pl-5 marker:text-brand-400">
          <li>Vercel Inc. (alojamiento del sitio).</li>
          <li>Resend (envío del email con tu pedido a nuestro equipo).</li>
        </ul>
        <p>
          Ambos están en Estados Unidos, por lo que tus datos se transfieren y procesan fuera de Argentina. Al enviar el formulario y aceptar esta
          política, prestás tu consentimiento para esa transferencia. Estos proveedores solo procesan los datos para prestarnos su servicio.
        </p>
        <p>
          Como cualquier servicio de alojamiento, Vercel registra datos técnicos de cada visita (como la dirección IP y el tipo de navegador) en sus
          propios registros de funcionamiento y seguridad, de acuerdo con sus políticas.
        </p>
      </>
    ),
  },
  {
    id: 'conservacion',
    titulo: 'Cuánto tiempo los guardamos',
    contenido: (
      <p>Conservamos tu pedido mientras estemos en contacto y hasta 12 meses después del último intercambio. Pasado ese plazo, lo eliminamos.</p>
    ),
  },
  {
    id: 'cookies',
    titulo: 'Cookies',
    contenido: <p>Este sitio no usa cookies de seguimiento, publicidad ni analítica.</p>,
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad',
    contenido: <p>El sitio funciona solo con conexión cifrada (HTTPS) y el acceso a los pedidos está limitado a nuestro equipo.</p>,
  },
  {
    id: 'derechos',
    titulo: 'Tus derechos',
    contenido: (
      <>
        <p>
          Podés pedir acceder, rectificar, actualizar o eliminar tus datos escribiéndonos a <Correo />. Respondemos los pedidos de acceso dentro de los 10
          días corridos y los de rectificación o eliminación dentro de los 5 días hábiles, como establece la Ley 25.326.
        </p>
        <p>
          El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores
          a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326.
        </p>
        <p>
          La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las
          denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de
          protección de datos personales.
        </p>
      </>
    ),
  },
  {
    id: 'cambios',
    titulo: 'Cambios',
    contenido: <p>Si modificamos esta política, vamos a publicar la nueva versión en esta página con su fecha de actualización.</p>,
  },
]

export default function Privacidad() {
  return (
    <>
      <Nav base="/" />
      <main className="relative px-4 pt-36 pb-24 sm:pt-44 sm:pb-32">
        <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        {/*
          Debajo de xl: una columna de lectura de ~65-70 caracteres por línea (medido con el texto real, no con `ch`).
          Desde xl: índice sticky a la izquierda y el texto a ~72-75 caracteres por línea, centrados en el contenedor de la landing.
        */}
        <div className="mx-auto max-w-6xl xl:grid xl:grid-cols-[13rem_35.5rem] xl:justify-center xl:gap-20 2xl:max-w-7xl 2xl:grid-cols-[14rem_37.5rem] 2xl:gap-24">
          <aside className="hidden xl:block">
            {/* el aside ocupa todo el alto de la grilla: el índice sticky se detiene al final del texto y nunca pisa el footer */}
            <IndicePrivacidad secciones={secciones.map(({ id, titulo }) => ({ id, titulo }))} />
          </aside>

          <article className="mx-auto max-w-[31rem] xl:mx-0 xl:max-w-none">
            <header>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:whitespace-nowrap">Política de privacidad</h1>
              <p className="mt-4 text-sm text-slate-500">
                Última actualización: <time dateTime="2026-12-05">05/12/2026</time>
              </p>
            </header>

            <ol className="mt-12 space-y-10">
              {secciones.map((s, i) => (
                <li key={s.id}>
                  {/* scroll-margin + scroll-padding-top global (88 px): el título queda debajo del nav fijo */}
                  <section id={s.id} aria-labelledby={`${s.id}-titulo`} className="scroll-mt-6">
                    <h2 id={`${s.id}-titulo`} className="font-display text-xl font-semibold text-white 2xl:text-[1.375rem]">
                      <span className="mr-2 text-brand-300 tabular-nums">{i + 1}.</span>
                      {s.titulo}
                    </h2>
                    <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-300 sm:text-[1.0625rem] 2xl:text-lg 2xl:leading-[1.7]">{s.contenido}</div>
                  </section>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </main>
      <Footer base="/" />
    </>
  )
}
