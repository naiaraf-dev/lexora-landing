import {
  Bell,
  BarChart3,
  Bot,
  CalendarDays,
  CloudCog,
  FileLock2,
  FileText,
  FolderKanban,
  History,
  ListChecks,
  PenLine,
  ScrollText,
  ShieldCheck,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

const media = (n: number) => ({
  video: `/media/demo${n}.mp4`,
  poster: `/media/demo${n}.jpg`,
})

export type Demo = {
  id: string
  titulo: string
  corto: string
  /** Sección del sistema que muestra el video (nombres del menú y pestañas de Lexora) */
  seccion: string
  descripcion: string
  puntos: string[]
  video: string
  poster: string
}

export const demos: Demo[] = [
  {
    id: 'clientes-causas',
    titulo: 'Clientes y causas, agrupados desde el alta',
    corto: 'Clientes y causas',
    seccion: 'Clientes › Gestión de expedientes',
    descripcion:
      'Das de alta al cliente, cargás el expediente y Lexora lo agrupa solo en su causa: todos los expedientes con el mismo número judicial, juntos y con el principal destacado.',
    puntos: ['Alta de clientes', 'Bandeja de causas', 'Agrupación automática'],
    ...media(1),
  },
  {
    id: 'expediente',
    titulo: 'El expediente: datos, documentos y novedades',
    corto: 'Expediente',
    seccion: 'Gestión de expedientes › Expediente',
    descripcion:
      'Todo lo de la causa en una ficha: datos generales, documentos como la sentencia de Cámara y cada novedad registrada con su fecha, sin buscar en carpetas ni en Drive.',
    puntos: ['Datos generales', 'Documentos en la nube', 'Historial de novedades'],
    ...media(2),
  },
  {
    id: 'estados-tareas',
    titulo: 'Estados y tareas que guían el trabajo',
    corto: 'Estados y tareas',
    seccion: 'Expediente › Estados',
    descripcion:
      'Cada estado trae su checklist. Al avanzar, por ejemplo a sentencia de 2° instancia desfavorable, aparecen las tareas que siguen y se agendan con su vencimiento.',
    puntos: ['Checklist por estado', 'Barra de avance', 'Tareas a la agenda'],
    ...media(3),
  },
  {
    id: 'prevision',
    titulo: 'Previsión: cuánto se va a pagar',
    corto: 'Previsión',
    seccion: 'Previsión y pago › Nueva previsión',
    descripcion:
      'Con el expediente habilitado, cargás la previsión: obligado al pago, tasa vigente del CPACF, ítems y monto previsto. El estudio sabe cuánto se va a pagar antes de que llegue el momento.',
    puntos: ['Tasa del CPACF', 'Ítems y monto previsto', 'Habilitación por estado'],
    ...media(4),
  },
  {
    id: 'pago-sentencia',
    titulo: 'Pago de sentencia: seguimiento hasta el pago total',
    corto: 'Pago de sentencia',
    seccion: 'Previsión y pago',
    descripcion:
      'El detalle y el listado general de previsiones, y una previsión en modo seguimiento con sus pagos e historial, hasta que la sentencia queda totalmente pagada.',
    puntos: ['Listado general', 'Registro de pagos', 'Historial completo'],
    ...media(5),
  },
  {
    id: 'litis',
    titulo: 'Litis: preguntale a tu estudio',
    corto: 'Litis · IA',
    seccion: 'Asistente Litis',
    descripcion:
      'Un asistente con IA que responde sobre tus causas, en general o dentro de un expediente. Los datos y los enlaces salen del propio sistema, no de internet.',
    puntos: ['Asistente global', 'Consultas por expediente', 'Respuestas con enlaces'],
    ...media(6),
  },
]

/** Mini interfaz animada que reemplaza al ícono en algunas tarjetas de módulos. */
export type AnimModulo = 'causas' | 'litis' | 'estados' | 'prevision' | 'log' | 'clientes' | 'documentos' | 'novedades' | 'agenda'

export type Modulo = {
  icono: LucideIcon
  titulo: string
  texto: string
  demo?: string
  grande?: boolean
  anim?: AnimModulo
  /** Enlace a otra sección (para tarjetas sin demo) */
  enlace?: { texto: string; href: string }
}

export const modulos: Modulo[] = [
  {
    icono: FolderKanban,
    titulo: 'Expedientes y causas',
    texto:
      'Los expedientes que comparten número judicial se agrupan en una causa, con el principal identificado por su tipo. Filas expandibles para ver toda la familia de un vistazo.',
    demo: 'clientes-causas',
    grande: true,
    anim: 'causas',
  },
  {
    icono: Bot,
    titulo: 'Litis, asistente con IA',
    texto: 'Preguntale a tu estudio en lenguaje natural. Responde con datos y enlaces del sistema.',
    demo: 'litis',
    anim: 'litis',
  },
  { icono: Users, titulo: 'Clientes', texto: 'Personas físicas y jurídicas, con su DNI o CUIT y vinculadas a sus causas.', demo: 'clientes-causas', anim: 'clientes' },
  {
    icono: ListChecks,
    titulo: 'Estados y tareas',
    texto: 'Un circuito de estados con checklist y barra de avance que dice qué sigue en cada causa.',
    demo: 'estados-tareas',
    anim: 'estados',
  },
  { icono: FileText, titulo: 'Documentos', texto: 'Escritos, pericias y sentencias adjuntos al expediente, guardados en la nube.', demo: 'expediente', anim: 'documentos' },
  {
    icono: Wallet,
    titulo: 'Previsión y pago de sentencia',
    texto:
      'Tasa vigente del CPACF, ítems y monto previsto, y el circuito completo del pago: solicitud, pagos y acreditación judicial. Varias previsiones por expediente.',
    demo: 'prevision',
    grande: true,
    anim: 'prevision',
  },
  { icono: History, titulo: 'Novedades', texto: 'Cada movimiento de la causa, registrado con su fecha y responsable.', demo: 'expediente', anim: 'novedades' },
  { icono: CalendarDays, titulo: 'Agenda', texto: 'Las tareas con vencimiento pasan a tu agenda personal.', demo: 'estados-tareas', anim: 'agenda' },
  {
    icono: ScrollText,
    titulo: 'Log de seguridad',
    texto:
      'Altas, ediciones y bajas de clientes, expedientes y previsiones: quién, cuándo y desde qué IP. Filtrable por módulo y exportable a Excel.',
    grande: true,
    anim: 'log',
    enlace: { texto: 'Ver en Seguridad', href: '#seguridad' },
  },
]

export const problema = [
  { titulo: 'PJN y MEV', texto: 'Solo lo judicializado y sus movimientos. Nada de antecedentes ni gestión propia.' },
  { titulo: 'SIGEJ', texto: 'No se mantiene al día: no refleja cómo trabaja un abogado.' },
  { titulo: 'Carpetas y Drive', texto: 'Documentos en cada PC, y un Drive que se llena.' },
  { titulo: 'Excel', texto: 'El seguimiento de cada causa, cargado a mano.' },
]

export const seguridad: { icono: LucideIcon; titulo: string; texto: string; chip?: string }[] = [
  {
    icono: CloudCog,
    titulo: 'Infraestructura en AWS',
    texto: 'Documentos en Amazon S3, base de datos en RDS y aplicación en EC2. Sin discos locales ni Drive.',
    chip: 'Migración en curso',
  },
  {
    icono: FileLock2,
    titulo: 'Documentos protegidos',
    texto: 'Archivos almacenados de forma segura y accesibles solo con usuario autenticado.',
  },
  {
    icono: ShieldCheck,
    titulo: 'Log de auditoría',
    texto:
      'Registra altas, ediciones y bajas de clientes, expedientes y previsiones, con usuario, IP, fecha y hora. Exportable a Excel.',
  },
]

export const roadmap: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: Bell, titulo: 'Notificaciones', texto: 'Alertas en el sistema y por mail.' },
  { icono: PenLine, titulo: 'Generación de escritos', texto: 'Cada escrito genera su novedad automáticamente.' },
  { icono: Users, titulo: 'Roles y permisos', texto: 'Para estudios que trabajan en equipo.' },
  { icono: BarChart3, titulo: 'Tablero de indicadores', texto: 'Métricas según el rol.' },
]

export const vision = {
  icono: Workflow,
  titulo: 'Movimientos de PJN y MEV',
  texto: 'La visión: importarlos automáticamente, sin carga manual. El abogado deja de copiar lo que ya pasó en el juzgado.',
}

export const planes = [
  {
    nombre: 'Individual',
    para: 'Un abogado',
    texto: 'Sus causas, estados, agenda y documentos en un solo lugar.',
    incluye: ['Expedientes y causas', 'Estados, tareas y agenda', 'Documentos y novedades'],
  },
  {
    nombre: 'Estudios jurídicos',
    para: 'Equipos de trabajo',
    texto: 'Trabajo compartido entre letrados, previsión y pago, Litis y log de seguridad.',
    incluye: ['Todo lo del plan Individual', 'Previsión y pago de sentencia', 'Litis, asistente con IA', 'Log de seguridad'],
    destacado: true,
  },
  {
    nombre: 'Áreas legales',
    para: 'Parametrizado',
    texto: 'Estados y tareas adaptados al circuito de cada empresa, con implementación y soporte.',
    incluye: ['Circuito de estados a medida', 'Implementación acompañada', 'Soporte dedicado'],
  },
]

/* Sección "Propuesta": frase revelada con el scroll y comparación sobre una causa ficticia. */
export const propuesta = {
  frase1: 'Los sistemas judiciales te dicen qué pasó en el juzgado.',
  frase2: 'Lexora te dice qué pasa con',
  destacado: 'tu causa.',
  bajada: 'No compite con PJN ni con MEV: los complementa con la historia completa de la causa y el trabajo diario del estudio.',
}

/* ═══════════════════════════════════════════════════════════════════════════
   BIBLIA DE DATOS DE EJEMPLO
   Una sola historia, coherente con las reglas de Lexora, que leen todos los
   componentes (Hero, Propuesta, Módulos, Seguridad). Todo es ficticio.

   Hoy: sábado 05/12/2026. El 08/12 es feriado (Inmaculada Concepción).
   El estudio representa a la parte demandada, que es la que paga.

   Causa 1 · CNT 4821/2025 · Ferreyra c/ Transportes del Sur S.A. y otro
     Laboral nacional. El estudio defiende a las dos codemandadas, cada una con
     su expediente (mismo número judicial y área: Lexora los agrupa en la causa).
     12/03/2025 traslado de la demanda · 26/03/2025 contestación
     14/10/2025 informe pericial contable
     03/11/2026 sentencia de 1° instancia (hace lugar parcialmente), notificada el 04/11
     10/11/2026 apela la demandada: el expediente pasa a Apelación
     11/11/2026 apela también la actora (registro de apelantes cumplido el 12/11)
     03/12/2026 cédula con el traslado de la expresión de agravios de la actora
                (la apelación de la actora no es novedad aparte: el estudio la conoce con este traslado):
                la contestación vence el 11/12 (el 08/12 es feriado)
     Previsión: todavía no. En las demandas se habilita desde Sentencia de 2° instancia.

   Causa 2 · CNT 15320/2023 · Sosa c/ Transportes del Sur S.A. (firme)
     En Ejecución de sentencia. Previsión #31 en modo Activo (paga el cliente):
     solicitud de pago 22/09/2026, pagos 02/10 y 13/11: queda en Pagado y lo que
     sigue en el circuito es la acreditación judicial del pago.
   ═══════════════════════════════════════════════════════════════════════════ */

export const HOY = '05/12/2026'

// letrados del estudio: firman novedades, tareas y aparecen en el log
const LOPEZ = 'M. López'
const RUIZ = 'J. Ruiz'
const PAZ = 'A. Paz'

export type TipoCliente = 'Persona Jurídica' | 'Persona Física'

/** Clientes del estudio. DNI y CUIT siempre enmascarados, nunca números completos. */
export const clientes: { nombre: string; tipo: TipoCliente; documento: string; estado: 'Activo' | 'Inactivo' }[] = [
  { nombre: 'Transportes del Sur S.A.', tipo: 'Persona Jurídica', documento: '30-7158•••-9', estado: 'Activo' },
  { nombre: 'Logística Pampa Sur S.A.', tipo: 'Persona Jurídica', documento: '30-7092•••-4', estado: 'Activo' },
  { nombre: 'Méndez, Raúl', tipo: 'Persona Física', documento: '20-2843•••-7', estado: 'Activo' },
]

export type TipoDocumento = 'Escrito' | 'Pericial' | 'Sentencia' | 'Notificación'
export type IdDocumento = 'contestacion' | 'pericia' | 'sentencia' | 'apelacion' | 'traslado'
export type Documento = { id: IdDocumento; nombre: string; tipo: TipoDocumento; fecha: string }

export type EstadoTarea = 'Pendiente' | 'En curso' | 'Cumplido' | 'Vencida'
export type Tarea = { titulo: string; estado: EstadoTarea; fecha: string; prioridad?: 'Baja' | 'Media' | 'Alta' | 'Crítica'; responsable?: string }

export type TipoNovedad = 'Presentación' | 'Notificación' | 'Audiencia'
export type Novedad = { tipo: TipoNovedad; fecha: string; responsable: string; titulo: string }

/** Lo que se resalta en la tarjeta de Lexora al pasar sobre una actuación del sistema judicial. */
export type BloqueLexora = 'estado' | 'tarea' | 'prevision' | 'litis' | `doc-${IdDocumento}`
export type Actuacion = { fecha: string; tipo: 'Despacho' | 'Escrito' | 'Cédula'; descripcion: string; resalta: BloqueLexora[]; suma: string }

const EXP_FERREYRA = 'EXP-2025-412'

export const causaFerreyra = {
  numero: 'CNT 4821/2025',
  area: 'Laboral',
  caratula: 'Ferreyra, Lucía c/ Transportes del Sur S.A. y otro s/ despido',
  caratulaCorta: 'Ferreyra c/ Transportes del Sur S.A. y otro',
  estado: 'Apelación',
  /** Mismo número judicial y área: Lexora los agrupa. Principal: el primero de tipo "Demanda Laboral". */
  expedientes: [
    { numero: EXP_FERREYRA, id: 412, tipo: 'Demanda Laboral – Parte Demandada', cliente: 'Transportes del Sur S.A.', estado: 'Apelación', principal: true },
    { numero: 'EXP-2025-415', id: 415, tipo: 'Demanda Laboral – Parte Demandada', cliente: 'Logística Pampa Sur S.A.', estado: 'Apelación', principal: false },
  ],
  /** Checklist de Apelación de Lexora, en su orden. `fecha`: cumplida o vencimiento. */
  tareas: [
    { titulo: 'Registro de apelantes', estado: 'Cumplido', fecha: '12/11/2026' },
    // en Lexora la plantilla de la tarea se llama "Contestación de agravios (si corresponde)";
    // en la landing se muestra sin la aclaración, porque en esta causa sí corresponde (apeló la actora)
    { titulo: 'Contestación de agravios', estado: 'Pendiente', fecha: '11/12/2026', prioridad: 'Alta', responsable: LOPEZ },
    { titulo: 'Presentación en sistema judicial y subida de la sentencia de 1° instancia', estado: 'Cumplido', fecha: '10/11/2026' },
  ] satisfies Tarea[] as Tarea[],
  /** Del más nuevo al más viejo. */
  documentos: [
    { id: 'traslado', nombre: 'Cédula traslado de agravios.pdf', tipo: 'Notificación', fecha: '03/12/2026' },
    { id: 'apelacion', nombre: 'Recurso de apelación.pdf', tipo: 'Escrito', fecha: '10/11/2026' },
    { id: 'sentencia', nombre: 'Sentencia de 1° instancia.pdf', tipo: 'Sentencia', fecha: '03/11/2026' },
    { id: 'pericia', nombre: 'Informe pericial contable.pdf', tipo: 'Pericial', fecha: '14/10/2025' },
    { id: 'contestacion', nombre: 'Contestación de demanda.pdf', tipo: 'Escrito', fecha: '26/03/2025' },
  ] satisfies Documento[] as Documento[],
  /** Del más nuevo al más viejo, con el formato de la pestaña Novedades. */
  novedades: [
    { tipo: 'Notificación', fecha: '03/12/2026', responsable: LOPEZ, titulo: 'Traslado de la expresión de agravios de la actora' },
    { tipo: 'Presentación', fecha: '10/11/2026', responsable: RUIZ, titulo: 'Recurso de apelación contra la sentencia' },
    { tipo: 'Notificación', fecha: '04/11/2026', responsable: LOPEZ, titulo: 'Sentencia de 1° instancia' },
  ] satisfies Novedad[] as Novedad[],
  /** Consulta de actuaciones del sistema judicial (tabla seca), de la más nueva a la más vieja. */
  actuaciones: [
    { fecha: '03/12/2026', tipo: 'Cédula', descripcion: 'Traslado de la expresión de agravios de la parte actora', resalta: ['tarea', 'litis'], suma: 'la tarea con su vencimiento, y Litis la tiene presente' },
    { fecha: '11/11/2026', tipo: 'Escrito', descripcion: 'Interpone recurso de apelación (parte actora)', resalta: ['estado', 'tarea'], suma: 'el registro de apelantes, ya cumplido, y la contestación de agravios que queda pendiente' },
    { fecha: '10/11/2026', tipo: 'Escrito', descripcion: 'Interpone recurso de apelación (parte demandada)', resalta: ['doc-apelacion', 'estado'], suma: 'el escrito y el cambio de estado a Apelación' },
    { fecha: '04/11/2026', tipo: 'Cédula', descripcion: 'Notificación de la sentencia definitiva', resalta: ['doc-sentencia'], suma: 'la sentencia, ya guardada en el expediente con su fecha' },
    { fecha: '03/11/2026', tipo: 'Despacho', descripcion: 'Sentencia definitiva', resalta: ['doc-sentencia', 'estado', 'prevision'], suma: 'el documento, el estado y cuándo se habilita la previsión' },
    { fecha: '14/10/2025', tipo: 'Escrito', descripcion: 'Perito contador presenta informe', resalta: ['doc-pericia'], suma: 'el informe pericial, guardado en el expediente' },
    { fecha: '28/05/2025', tipo: 'Despacho', descripcion: 'Se abre la causa a prueba', resalta: ['estado'], suma: 'el recorrido de estados de la causa, hoy en Apelación' },
    { fecha: '12/03/2025', tipo: 'Despacho', descripcion: 'Se ordena traslado de la demanda', resalta: ['doc-contestacion'], suma: 'la contestación de demanda del estudio' },
  ] satisfies Actuacion[] as Actuacion[],
  prevision: {
    habilitada: false,
    /** Textos de Lexora para un expediente que todavía no permite previsión. */
    aviso: 'Todavía no está en un estado que permita previsionar',
    disponible: 'Disponible desde Sentencia de 2° instancia',
  },
  /** Consultas sobre funciones reales de Litis: tareas, documentos y novedades. */
  litis: [
    { pregunta: '¿Qué vence la semana que viene?', respuesta: 'La contestación de agravios en Ferreyra, el 11/12. Está pendiente.', expediente: EXP_FERREYRA },
    { pregunta: 'Traeme la sentencia de Ferreyra', respuesta: 'Es la sentencia de 1° instancia del 03/11/2026. Te dejo el documento.', expediente: EXP_FERREYRA },
    { pregunta: '¿Cuál fue la última novedad de Ferreyra?', respuesta: 'Notificación del 03/12: traslado de la expresión de agravios de la actora.', expediente: EXP_FERREYRA },
  ],
}

/** Circuito de la previsión en Lexora (catálogo estadoprevision), en su orden. */
export const circuitoPrevision = ['Registrado', 'En análisis', 'Con previsión', 'Listo para impulsar', 'Impulsado', 'Pagado', 'Acreditado', 'Cerrado'] as const

export const causaSosa = {
  numero: 'CNT 15320/2023',
  caratula: 'Sosa, Martín c/ Transportes del Sur S.A. s/ despido',
  caratulaCorta: 'Sosa c/ Transportes del Sur S.A.',
  expediente: 'EXP-2023-187',
  estado: 'Ejecución de sentencia',
  prevision: {
    id: 31,
    modo: 'Activo',
    obligado: 'Transportes del Sur S.A.',
    montoPrevisto: 21380000,
    solicitudPago: '22/09/2026',
    pagos: [
      { fecha: '02/10/2026', monto: 15000000 },
      { fecha: '13/11/2026', monto: 6380000 },
    ],
    /** Antes de los pagos estaba en Impulsado; con el saldo en 0 pasa a Pagado. */
    estadoAnterior: 'Impulsado',
    estado: 'Pagado',
    /** Lo que falta: el juzgado tiene por acreditado el pago (estado Acreditado). */
    siguiente: 'Acreditación judicial',
  },
}

/** Semana de la agenda: lunes 07 a domingo 13/12/2026. */
export const agenda = {
  semana: 'Semana del 7 al 13 de diciembre',
  dias: [
    { dia: 'LUN', n: 7 },
    { dia: 'MAR', n: 8 },
    { dia: 'MIE', n: 9 },
    { dia: 'JUE', n: 10 },
    { dia: 'VIE', n: 11, vence: true },
    { dia: 'SAB', n: 12 },
    { dia: 'DOM', n: 13 },
  ],
  tarea: { ...causaFerreyra.tareas[1], expediente: EXP_FERREYRA, cliente: 'Transportes del Sur S.A.' },
}

/* Sección "Propuesta": comparación sobre la causa Ferreyra. */
export const comparacion = {
  judicial: { titulo: 'Lo que ves en el sistema judicial', columnas: ['Fecha', 'Tipo', 'Descripción'] },
  lexora: {
    titulo: 'Lo que ves en Lexora',
    litis: { pregunta: '¿Qué vence en esta causa?', respuesta: 'La contestación de agravios, el 11/12. Está pendiente en la pestaña Estados.' },
  },
  /** Pista de interacción según el puntero (mouse o táctil). */
  ayuda: {
    mouse: 'Pasá el mouse por una actuación para ver qué suma Lexora sobre ese hecho.',
    tactil: 'Tocá una actuación para ver qué suma Lexora sobre ese hecho.',
  },
  pie: 'Solo movimientos procesales: sin tareas, documentos del estudio ni vencimientos.',
  etiquetas: { organiza: 'Organiza', centraliza: 'Centraliza', anticipa: 'Anticipa' },
  nota: 'Ejemplo ilustrativo con datos ficticios.',
}

/* Mensajes flotantes del hero. */
export const chipsHero = {
  causa: `${causaFerreyra.expedientes[1].numero} agrupado en ${causaFerreyra.numero}`,
  litis: 'Litis encontró la sentencia de Ferreyra',
  log: 'Log: modificó el expediente N° 412',
}

/* Sección "Preguntas frecuentes". Las respuestas se verificaron contra el código de Lexora. */
export const faq = {
  titulo: 'Preguntas frecuentes',
  bajada: { texto: '¿Te queda alguna duda?', enlace: 'Escribinos y la vemos en la demo.', href: '#contacto' },
  preguntas: [
    {
      pregunta: '¿Necesito instalar algo?',
      respuesta:
        'No. Lexora funciona desde el navegador: entrás con tu usuario y tenés todo, sin instalaciones ni actualizaciones manuales.',
    },
    {
      pregunta: '¿Lexora reemplaza al PJN o al MEV?',
      respuesta:
        'No, los complementa. PJN y MEV te muestran lo que pasó en el juzgado; Lexora suma la historia completa de la causa y el trabajo del estudio: antecedentes, documentos, tareas, previsiones y pagos. Además, estamos trabajando para importar los movimientos de PJN y MEV automáticamente.',
    },
    {
      pregunta: '¿Puedo cargar las causas que ya tengo?',
      respuesta: 'Sí. Nos encargamos de migrar tus causas a Lexora durante la implementación, para que arranques con todo cargado.',
    },
    {
      pregunta: '¿Puedo trabajar con mi equipo?',
      respuesta:
        'Sí. Los letrados del estudio trabajan sobre las mismas causas, con los mismos documentos, tareas y previsiones. Los roles y permisos por usuario están en camino.',
    },
    {
      pregunta: '¿Calcula los intereses de una sentencia?',
      respuesta:
        'Lexora trae la tasa vigente del CPACF y vos cargás los intereses en la previsión. El cálculo automático, sin depender de calculadoras externas, está en camino.',
    },
    {
      pregunta: '¿Dónde se guardan mis datos y quién puede verlos?',
      respuesta:
        'Estamos llevando Lexora a la nube de AWS: los documentos van a Amazon S3 y la base de datos a RDS. Nada queda en discos locales ni en carpetas compartidas. Cada persona entra con su propio usuario, y el log de auditoría registra quién dio de alta, modificó o dio de baja clientes, expedientes y previsiones, con fecha y hora. El costo de la infraestructura ya está incluido en la suscripción.',
    },
    {
      pregunta: '¿Qué pasa con mis datos cuando uso Litis?',
      respuesta:
        'Litis funciona con Claude, el modelo de IA de Anthropic, a través de su API. Solo consulta las causas en las que sos abogado responsable o secundario, y para cada pregunta le envía a Claude la información necesaria para responderla. Además, cuando subís un documento, Lexora usa Claude para generar un resumen que después ayuda a Litis a encontrar lo que buscás, así que el contenido de los documentos también se procesa con Claude. Según las políticas de Anthropic, los datos enviados por su API no se usan para entrenar sus modelos.',
    },
    {
      pregunta: '¿Cuánto cuesta?',
      respuesta:
        'Depende de la modalidad (individual, estudio o área legal) y del tamaño del equipo. La suscripción es mensual o anual e incluye la infraestructura en la nube, las actualizaciones y el resguardo de los datos. Pedí una demo y te pasamos una propuesta a medida.',
    },
  ],
}

/**
 * Log de seguridad (Seguridad y tarjeta de Módulos), del más nuevo al más viejo. Solo eventos que el
 * log de Lexora registra de verdad, con las descripciones que arma el backend. IP de los rangos
 * reservados para documentación (203.0.113.x y 198.51.100.x).
 */
export type EventoLog = {
  fecha: string
  hora: string
  accion: 'Alta' | 'Edición' | 'Eliminación'
  modulo: 'Clientes' | 'Expedientes' | 'Previsiones'
  descripcion: string
  usuario: string
  ip: string
}

export const eventosLog: EventoLog[] = [
  { fecha: '04/12/2026', hora: '18:12', accion: 'Edición', modulo: 'Expedientes', descripcion: 'Modificó el expediente N° 412', usuario: LOPEZ, ip: '203.0.113.24' },
  { fecha: '04/12/2026', hora: '16:40', accion: 'Alta', modulo: 'Clientes', descripcion: 'Dio de alta al cliente Méndez, Raúl', usuario: RUIZ, ip: '198.51.100.17' },
  { fecha: '03/12/2026', hora: '11:05', accion: 'Eliminación', modulo: 'Clientes', descripcion: 'Dio de baja al cliente Duarte, Elena', usuario: PAZ, ip: '203.0.113.58' },
  { fecha: '13/11/2026', hora: '10:22', accion: 'Alta', modulo: 'Previsiones', descripcion: 'Registró un pago (previsión #31, EXP-2023-187)', usuario: LOPEZ, ip: '203.0.113.24' },
  { fecha: '10/11/2026', hora: '17:34', accion: 'Edición', modulo: 'Expedientes', descripcion: 'Modificó el estado del expediente N° 415', usuario: RUIZ, ip: '198.51.100.17' },
  { fecha: '10/11/2026', hora: '17:31', accion: 'Edición', modulo: 'Expedientes', descripcion: 'Modificó el estado del expediente N° 412', usuario: RUIZ, ip: '198.51.100.17' },
  { fecha: '02/10/2026', hora: '12:48', accion: 'Alta', modulo: 'Previsiones', descripcion: 'Registró un pago (previsión #31, EXP-2023-187)', usuario: LOPEZ, ip: '203.0.113.24' },
  { fecha: '22/09/2026', hora: '09:15', accion: 'Alta', modulo: 'Previsiones', descripcion: 'Registró una solicitud de pago (previsión #31, EXP-2023-187)', usuario: PAZ, ip: '203.0.113.58' },
]

/** Nombre que usa Lexora para el Excel exportado: log-seguridad-AAAA-MM-DD.xlsx */
export const archivoLog = `log-seguridad-${HOY.split('/').reverse().join('-')}.xlsx`
