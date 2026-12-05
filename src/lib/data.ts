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
    titulo: 'Pago de sentencia: seguimiento hasta el cobro',
    corto: 'Pago de sentencia',
    seccion: 'Previsión y pago',
    descripcion:
      'El detalle y el listado general de previsiones, y el recupero en modo seguimiento con sus pagos e historial, hasta que la sentencia se termina de cobrar.',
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
export type AnimModulo = 'causas' | 'litis' | 'estados' | 'prevision' | 'log'

export type Modulo = {
  icono: LucideIcon
  titulo: string
  texto: string
  demo?: string
  grande?: boolean
  anim?: AnimModulo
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
  { icono: Users, titulo: 'Clientes', texto: 'Alta y bandeja de clientes vinculados a sus causas.', demo: 'clientes-causas' },
  {
    icono: ListChecks,
    titulo: 'Estados y tareas',
    texto: 'Un circuito de estados con checklist y barra de avance que dice qué sigue en cada causa.',
    demo: 'estados-tareas',
    anim: 'estados',
  },
  { icono: FileText, titulo: 'Documentos', texto: 'Escritos y sentencias adjuntos al expediente, guardados en la nube.', demo: 'expediente' },
  {
    icono: Wallet,
    titulo: 'Previsión y pago de sentencia',
    texto:
      'Tasa vigente del CPACF, ítems, monto previsto y seguimiento de cada pago hasta el cobro total. Varias previsiones por expediente.',
    demo: 'prevision',
    grande: true,
    anim: 'prevision',
  },
  { icono: History, titulo: 'Novedades', texto: 'Cada movimiento de la causa, registrado con su fecha.', demo: 'expediente' },
  { icono: CalendarDays, titulo: 'Agenda', texto: 'Las tareas con vencimiento pasan a tu agenda personal.', demo: 'estados-tareas' },
  {
    icono: ScrollText,
    titulo: 'Log de seguridad',
    texto:
      'Altas, ediciones y bajas de clientes y expedientes, y altas y ediciones de previsiones: quién, cuándo y desde qué IP. Exportable a Excel.',
    grande: true,
    anim: 'log',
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
      'Registra altas, ediciones y bajas de clientes y expedientes, y altas y ediciones de previsiones, con usuario, IP, fecha y hora. Exportable a Excel.',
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

/** Ejemplo ilustrativo: todos los datos son ficticios. */
export const comparacion = {
  caratula: 'Ferreyra, Lucía c/ Transportes del Sur S.A. s/ despido',
  expedienteJudicial: 'Expte. N° 4821/2025',
  pjn: {
    titulo: 'Lo que ves en PJN / MEV',
    movimientos: [
      { fecha: '12/03/2025', texto: 'Se ordena traslado de la demanda' },
      { fecha: '28/05/2025', texto: 'Se abre la causa a prueba' },
      { fecha: '14/10/2025', texto: 'Se agrega informe pericial contable' },
      { fecha: '03/11/2026', texto: 'Se dicta sentencia' },
    ],
  },
  lexora: {
    titulo: 'Lo que ves en Lexora',
    numero: 'EXP-2025-0412',
    estado: 'Apelación',
    tareasCompletadas: 2,
    tareasTotales: 4,
    resumen: { cumplidas: 2, pendientes: 2, vencidas: 0 },
    proximaTarea: { titulo: 'Contestación de la expresión de agravios', vence: '11/12/2026', estado: 'Pendiente' },
    documentos: [
      { nombre: 'Sentencia de 1° instancia.pdf', tipo: 'Sentencia', fecha: '03/11/2026' },
      { nombre: 'Informe pericial contable.pdf', tipo: 'Pericial', fecha: '14/10/2025' },
    ],
    prevision: { montoPrevisto: '$ 18.450.000', obligado: 'Transportes del Sur S.A.' },
    litis: {
      pregunta: '¿Qué vence en esta causa?',
      respuesta: 'La contestación de la expresión de agravios, el 11/12. Está pendiente en la pestaña Estados.',
    },
  },
  etiquetas: { organiza: 'Organiza', centraliza: 'Centraliza', anticipa: 'Anticipa' },
  nota: 'Ejemplo ilustrativo con datos ficticios.',
}

/* Mini interfaces animadas de las tarjetas de módulos. Todos los datos son ficticios. */
export const animModulos = {
  causas: {
    numero: 'CNT 18452/2025',
    area: 'Laboral',
    cliente: 'Ferreyra, Lucía',
    estado: 'Apelación',
    expedientes: [
      { numero: 'EXP-2025-0412', tipo: 'Demanda laboral parte actora', estado: 'Apelación', principal: true },
      { numero: 'EXP-2025-0437', tipo: 'Consignaciones', estado: 'Inicio', principal: false },
    ],
  },
  /** Consultas sobre funciones reales de Litis: tareas, documentos y novedades. */
  litis: [
    {
      pregunta: '¿Qué tareas vencen esta semana?',
      respuesta: 'Una: contestación de agravios en Ferreyra, vence el 11/12.',
      expediente: 'EXP-2025-0412',
    },
    {
      pregunta: 'Traeme la sentencia de Ferreyra',
      respuesta: 'Encontré la sentencia de 1° instancia, cargada el 03/11.',
      expediente: 'EXP-2025-0412',
    },
    {
      pregunta: '¿Cuál fue la última novedad de Méndez?',
      respuesta: 'Audiencia fijada para el 18/12 a las 10 h.',
      expediente: 'EXP-2026-0058',
    },
  ],
  estados: {
    estado: 'Apelación',
    tareas: ['Registro de apelantes', 'Contestación de agravios', 'Presentación en sistema judicial'],
  },
  prevision: {
    montoPrevisto: 18450000,
    obligado: 'Transportes del Sur S.A.',
    pagos: [7000000, 6000000, 5450000],
  },
  /** Textos con el formato que arma el backend de Lexora para el log de seguridad. */
  log: [
    { accion: 'Alta', modulo: 'Clientes', descripcion: 'Dio de alta al cliente Méndez, Raúl', usuario: 'M. Ríos', hora: '09:12' },
    { accion: 'Edición', modulo: 'Previsiones', descripcion: 'Editó la previsión (previsión #31, EXP-2025-0412)', usuario: 'M. Ríos', hora: '11:47' },
    { accion: 'Eliminación', modulo: 'Clientes', descripcion: 'Dio de baja al cliente Duarte, Elena', usuario: 'L. Paz', hora: '16:05' },
  ],
} as const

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
        'Estamos llevando Lexora a la nube de AWS: los documentos van a Amazon S3 y la base de datos a RDS. Nada queda en discos locales ni en carpetas compartidas. Cada persona entra con su propio usuario, y el log de auditoría registra quién dio de alta, modificó o dio de baja clientes y expedientes, y quién cargó o modificó previsiones, con fecha y hora. El costo de la infraestructura ya está incluido en la suscripción.',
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
 * Log animado de la sección Seguridad. Solo eventos que el log de Lexora registra de verdad
 * (clientes, expedientes y previsiones), con las descripciones que arma el backend. Datos ficticios.
 */
export const logSeguridad: { accion: 'Alta' | 'Edición' | 'Eliminación'; modulo: string; descripcion: string; usuario: string; ip: string }[] = [
  { accion: 'Alta', modulo: 'Expedientes', descripcion: 'Dio de alta el expediente N° 1042 (Ferreyra, Lucía c/ Transportes del Sur S.A.)', usuario: 'M. López', ip: '10.0.4.21' },
  { accion: 'Edición', modulo: 'Clientes', descripcion: 'Editó al cliente Méndez, Raúl', usuario: 'J. Ruiz', ip: '10.0.4.37' },
  { accion: 'Alta', modulo: 'Previsiones', descripcion: 'Dio de alta la previsión (previsión #31, EXP-2025-0412)', usuario: 'M. López', ip: '10.0.4.21' },
  { accion: 'Eliminación', modulo: 'Clientes', descripcion: 'Dio de baja al cliente Duarte, Elena', usuario: 'A. Paz', ip: '10.0.4.52' },
  { accion: 'Edición', modulo: 'Expedientes', descripcion: 'Modificó el estado del expediente N° 987', usuario: 'J. Ruiz', ip: '10.0.4.37' },
  { accion: 'Edición', modulo: 'Previsiones', descripcion: 'Editó la previsión (previsión #31, EXP-2025-0412)', usuario: 'A. Paz', ip: '10.0.4.52' },
  { accion: 'Alta', modulo: 'Clientes', descripcion: 'Dio de alta al cliente Logística Pampa Sur S.A.', usuario: 'M. López', ip: '10.0.4.21' },
]
