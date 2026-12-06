export type Recurso = { titulo: string; url: string };
export type Reto = { titulo: string; tiempo: string; pasos: string[] };
export type Quiz = {
  pregunta: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
};
export type ArchivoPractica = {
  nombre: string;
  /** Ruta relativa en public/ (se resuelve con BASE_URL) o URL absoluta */
  url: string;
  descripcion?: string;
};
export type FilterTag =
  | "rapido"
  | "chat"
  | "documentos"
  | "datos"
  | "correo"
  | "reuniones"
  | "creatividad";

export type Pildora = {
  id: number;
  titulo: string;
  dur: string;
  durMin: number;
  nivel: string;
  grupo: string;
  grad: [string, string];
  letra: string;
  tags: FilterTag[];
  objetivos: string[];
  resumen: string[];
  prompts: string[];
  reto: Reto;
  quiz: Quiz;
  recursos: Recurso[];
  video: string;
  /** URL opcional de subtítulos WebVTT (.vtt) */
  subtitulos?: string;
};
const VIDEOS_BASE = "https://plancopilot.blob.core.windows.net/videos/";

export const COPILOT_CHAT_URL = "https://m365.cloud.microsoft/chat";

export const FILTROS: { id: string; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "rapido", label: "≤ 5 min" },
  { id: "chat", label: "Chat y prompts" },
  { id: "documentos", label: "Documentos" },
  { id: "datos", label: "Datos" },
  { id: "correo", label: "Correo" },
  { id: "reuniones", label: "Reuniones" },
  { id: "creatividad", label: "Creatividad" },
  { id: "pendientes", label: "Pendientes" },
];

type PildoraInput = Omit<Pildora, "video"> & { video?: string };

const P = (input: PildoraInput): Pildora => ({
  ...input,
  video:
    input.video !== undefined
      ? input.video
      : VIDEOS_BASE + "pildora-" + String(input.id).padStart(2, "0") + ".mp4",
});

export const plan: {
  grupos: {
    id: string;
    nombre: string;
    color: string;
    pagina: string;
    meta: string;
  }[];
  pildoras: Pildora[];
  archivos: Record<number, ArchivoPractica[]>;
} = {
  grupos: [
    {
      id: "pasos",
      nombre: "Primeros pasos",
      color: "#F25022",
      pagina: "fundamentos",
      meta: "2 píldoras · 10 min",
    },
    {
      id: "chat",
      nombre: "Trabaja con M365 Copilot Chat",
      color: "#7FBA00",
      pagina: "fundamentos",
      meta: "3 píldoras · 14 min",
    },
    {
      id: "crea",
      nombre: "Personaliza y crea",
      color: "#00A4EF",
      pagina: "fundamentos",
      meta: "3 píldoras · 20 min",
    },
    {
      id: "apps",
      nombre: "M365 Copilot en las aplicaciones",
      color: "#FFB900",
      pagina: "fundamentos",
      meta: "5 píldoras · 26 min",
    },
  ],
  pildoras: [
    P({
      id: 1,
      titulo: "Interfaz y seguridad de Copilot",
      dur: "5 min",
      durMin: 5,
      nivel: "Básico",
      grupo: "pasos",
      grad: ["#0F6CBD", "#40C4FF"],
      letra: "",
      tags: ["rapido", "chat"],
      objetivos: [
        "Reconocer las zonas principales de la interfaz de M365 Copilot",
        "Distinguir entre las experiencias Work y Web",
        "Entender cómo se protegen los datos de tu organización",
      ],
      resumen: [
        "Usa el selector Work para buscar en tus correos, reuniones y archivos de Microsoft 365; usa Web para consultas públicas.",
        "Tus datos corporativos respetan tus permisos actuales y nunca se usan para entrenar los modelos base.",
        "El icono de escudo verde arriba a la derecha confirma que tienes Protección de datos empresariales activa.",
      ],
      prompts: [
        "Preséntate: ¿qué puedes hacer por mí como asistente en mi trabajo diario?",
        "¿Qué diferencia hay entre tus respuestas cuando uso Work y cuando uso Web?",
      ],
      reto: {
        titulo: "Comprueba tu entorno seguro",
        tiempo: "2 min",
        pasos: [
          "Abre M365 Copilot Chat e identifica el interruptor Work / Web y el icono de protección empresarial.",
          "Pega el primer prompt en modo Work y observa qué fuentes corporativas puede consultar.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué ocurre con los archivos y mensajes que compartes en M365 Copilot con tu cuenta de trabajo?",
        opciones: [
          "Se usan para entrenar el modelo público de IA",
          "Permanecen protegidos dentro del tenant de tu empresa y respetan tus permisos",
          "Cualquier compañero de la empresa puede leer tus conversaciones",
        ],
        correcta: 1,
        explicacion:
          "M365 Copilot respeta los permisos de Microsoft 365 y tus chats ni archivos entrenan los modelos base.",
      },
      recursos: [
        {
          titulo: "Protección de datos en Microsoft 365 Copilot",
          url: "https://learn.microsoft.com/es-es/copilot/microsoft-365/microsoft-365-copilot-privacy",
        },
        {
          titulo: "Centro de adopción de Copilot",
          url: "https://adoption.microsoft.com/es-es/copilot/",
        },
      ],
    }),
    P({
      id: 2,
      titulo: "Puntos de acceso a Copilot",
      dur: "5 min",
      durMin: 5,
      nivel: "Básico",
      grupo: "pasos",
      grad: ["#5B2E91", "#B4009E"],
      letra: "",
      tags: ["rapido", "chat"],
      objetivos: [
        "Localizar Copilot en el navegador, Teams, Edge y el móvil",
        "Elegir el punto de acceso más cómodo según el momento",
        "Fijar Copilot para tenerlo siempre a un clic",
      ],
      resumen: [
        "En la web puedes entrar directo desde m365.cloud.microsoft/chat con tu cuenta corporativa.",
        "En Microsoft Teams aparece en la barra lateral izquierda: fíjalo con clic derecho para tenerlo siempre arriba.",
        "También tienes acceso desde la barra lateral de Edge y desde la app Microsoft 365 Copilot en móvil.",
      ],
      prompts: [
        "Resume las novedades de mis últimos correos y reuniones de hoy",
        "Dame 3 ideas para aprovechar 10 minutos libres antes de mi próxima reunión",
      ],
      reto: {
        titulo: "Fija Copilot en tu flujo diario",
        tiempo: "2 min",
        pasos: [
          "Fija Copilot en la barra lateral de Teams o añádelo a favoritos en tu navegador.",
          "Lanza el primer prompt para resumir tu mañana.",
        ],
      },
      quiz: {
        pregunta:
          "¿Cuál es la ventaja de fijar Copilot en Teams o en la barra de Edge?",
        opciones: [
          "Desbloquea funciones de pago adicionales",
          "Te permite consultarlo a un clic sin cambiar de ventana ni perder contexto",
          "Es obligatorio para poder usar Copilot en Word y Excel",
        ],
        correcta: 1,
        explicacion:
          "Tenerlo a un clic evita cambiar de ventana durante tu jornada.",
      },
      recursos: [
        {
          titulo: "Introducción a Microsoft 365 Copilot Chat",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/get-started-with-microsoft-365-copilot-chat",
        },
        {
          titulo: "Cómo funciona Copilot Chat en las apps de Microsoft 365",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/how-copilot-chat-works-in-microsoft-365-apps",
        },
      ],
    }),
    P({
      id: 3,
      titulo: "Archivos en Copilot Chat",
      dur: "7 min",
      durMin: 7,
      nivel: "Básico",
      grupo: "chat",
      grad: ["#038387", "#00B294"],
      letra: "",
      tags: ["chat", "documentos", "datos"],
      objetivos: [
        "Adjuntar y referenciar archivos con “/” en tus prompts",
        "Resumir documentos largos",
        "Comparar dos documentos y extraer diferencias clave",
      ],
      resumen: [
        "Escribe «/» en el cuadro de chat para buscar y enlazar archivos de tu OneDrive o SharePoint sin subir nada.",
        "También puedes adjuntar archivos locales desde el botón «+» para analizarlos al momento.",
        "Pide salidas estructuradas (tablas, listas de fechas y responsables) y compara dos versiones en una sola petición.",
      ],
      prompts: [
        "Resume /[nombre del archivo] en 5 puntos clave para alguien que no lo ha leído",
        "Compara estos dos documentos y dime en qué se diferencian sus propuestas",
        "Extrae todas las fechas y responsables mencionados en /[archivo]",
      ],
      reto: {
        titulo: "Compara las dos propuestas de ejemplo",
        tiempo: "3 min",
        pasos: [
          "Descarga «Informe de proyecto (ejemplo).docx» y «Propuesta comercial B (ejemplo).docx» aquí abajo.",
          "Súbelos en Copilot Chat y pídele una tabla comparando presupuesto, fechas y riesgos.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué atajo te permite referenciar directamente un archivo de OneDrive o SharePoint dentro de tu prompt?",
        opciones: [
          "Escribir el símbolo «/» seguido del nombre del archivo",
          "Escribir «#archivo» al final del mensaje",
          "Copiar y pegar todo el documento en el chat",
        ],
        correcta: 0,
        explicacion:
          "Con «/» puedes citar documentos, personas o reuniones de tu entorno Microsoft 365.",
      },
      recursos: [
        {
          titulo: "Agregar archivos y contenido a tus prompts en Copilot Chat",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/add-content-to-microsoft-365-copilot-chat-prompts",
        },
      ],
    }),
    P({
      id: 4,
      titulo: "Crear contenido desde Copilot Chat",
      dur: "4 min",
      durMin: 4,
      nivel: "Básico",
      grupo: "chat",
      grad: ["#C239B3", "#E3008C"],
      letra: "",
      tags: ["rapido", "chat", "documentos", "correo"],
      objetivos: [
        "Redactar borradores de correos, propuestas y comunicados",
        "Pedir tablas y listas estructuradas listas para pegar",
        "Iterar sobre un borrador: tono, longitud y formato",
      ],
      resumen: [
        "Un buen prompt incluye cuatro piezas: objetivo, contexto, fuente y expectativa (tono y formato).",
        "No busques la perfección al primer intento: trata el primer resultado como borrador y pídele ajustes.",
        "Pide tablas comparativas, listas con viñetas o versiones cortas listas para copiar a correo o Teams.",
      ],
      prompts: [
        "Redacta un correo cercano para presentar nuestro nuevo servicio a un cliente",
        "Crea una tabla comparativa con ventajas e inconvenientes de estas 3 opciones: […]",
        "Reescribe este texto en un tono más formal y redúcelo a la mitad",
      ],
      reto: {
        titulo: "Itera un correo en dos pasos",
        tiempo: "2 min",
        pasos: [
          "Copia el primer prompt y adapta el servicio a algo real de tu equipo.",
          "Sobre la respuesta, pídele: «Hazlo un 40% más breve y añade 3 viñetas con beneficios clave».",
        ],
      },
      quiz: {
        pregunta:
          "Si la primera respuesta de Copilot es demasiado larga o genérica, ¿qué conviene hacer?",
        opciones: [
          "Cerrar el chat y escribirlo desde cero manualmente",
          "Iterar en la misma conversación afinando tono, público y formato",
          "Repetir exactamente el mismo prompt varias veces",
        ],
        correcta: 1,
        explicacion:
          "Copilot mantiene el contexto del hilo: refinar en 1–2 turnos ahorra mucho más tiempo que empezar de nuevo.",
      },
      recursos: [
        {
          titulo: "Biblioteca oficial de prompts de Microsoft",
          url: "https://adoption.microsoft.com/es-es/copilot/prompt-library/",
        },
      ],
    }),
    P({
      id: 5,
      titulo: "Guardar, reutilizar y compartir prompts",
      dur: "3 min",
      durMin: 3,
      nivel: "Intermedio",
      grupo: "chat",
      grad: ["#0078D4", "#5B2E91"],
      letra: "",
      tags: ["rapido", "chat"],
      objetivos: [
        "Guardar tus mejores prompts para reutilizarlos",
        "Explorar la galería de prompts de Copilot",
        "Compartir prompts con tu equipo",
      ],
      resumen: [
        "Cuando un prompt te dé un gran resultado, guárdalo en la Galería de Prompts en vez de volver a pensarlo.",
        "Filtra la galería por aplicación o tipo de tarea para inspirarte con casos reales.",
        "Comparte un enlace directo a tus prompts favoritos con tu equipo para estandarizar tareas repetitivas.",
      ],
      prompts: [
        "Actúa como revisor: analiza este texto y sugiere mejoras de claridad y tono",
        "Prepárame un resumen semanal con mis correos, reuniones y tareas pendientes",
      ],
      reto: {
        titulo: "Guarda tu primer prompt recurrente",
        tiempo: "2 min",
        pasos: [
          "Prueba el prompt de resumen semanal en Copilot Chat.",
          "Pulsa «Guardar prompt» para tenerlo disponible cada viernes en un clic.",
        ],
      },
      quiz: {
        pregunta:
          "¿Para qué sirve principalmente la Galería de Prompts de Copilot?",
        opciones: [
          "Solo para ver el historial de correos enviados",
          "Para descubrir, guardar y compartir prompts reutilizables con tu equipo",
          "Para almacenar archivos PDF y presentaciones",
        ],
        correcta: 1,
        explicacion:
          "Guardar y compartir prompts permite que todo el equipo reutilice los mismos flujos.",
      },
      recursos: [
        {
          titulo: "Copilot Prompt Gallery",
          url: "https://copilot.cloud.microsoft/prompts",
        },
        {
          titulo: "Biblioteca de prompts por rol",
          url: "https://adoption.microsoft.com/es-es/copilot/prompt-library/",
        },
      ],
    }),
    P({
      id: 6,
      titulo: "Memorias e instrucciones personalizadas",
      dur: "7 min",
      durMin: 7,
      nivel: "Intermedio",
      grupo: "crea",
      grad: ["#986F0B", "#FFB900"],
      letra: "",
      tags: ["chat", "creatividad"],
      objetivos: [
        "Activar y gestionar las memorias de Copilot",
        "Definir instrucciones personalizadas: tu rol, tono y preferencias",
        "Conseguir respuestas adaptadas a ti sin repetir contexto",
      ],
      resumen: [
        "Las instrucciones personalizadas le dicen a Copilot tu puesto, idioma y estilo de respuesta por defecto.",
        "Con la memoria activa, Copilot recuerda preferencias clave de tus chats (y puedes editarlas o borrarlas cuando quieras).",
        "Si necesitas una consulta puntual sin usar tu memoria, abre un chat temporal.",
      ],
      prompts: [
        "Recuerda que trabajo en el equipo de formación y prefiero respuestas breves con ejemplos",
        "¿Qué recuerdas sobre mí y mis preferencias?",
      ],
      reto: {
        titulo: "Configura tu perfil de respuestas",
        tiempo: "2 min",
        pasos: [
          "Abre Configuración de Chat → Personalización en Copilot.",
          "Define tu rol y formato preferido (por ejemplo: español, conciso, con viñetas) y pruébalo con una pregunta.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué puedes hacer si quieres borrar algo que Copilot guardó en su memoria?",
        opciones: [
          "Nada, la memoria es permanente",
          "Entrar en Personalización de Copilot y eliminar recuerdos concretos o todos",
          "Tienes que crear una cuenta nueva de Microsoft 365",
        ],
        correcta: 1,
        explicacion:
          "Tienes control total: puedes revisar, editar o borrar cualquier recuerdo desde la configuración de Chat.",
      },
      recursos: [
        {
          titulo: "Personalizar lo que recuerda Microsoft Copilot",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/personalize-what-microsoft-365-copilot-remembers",
        },
        {
          titulo: "Administrar la memoria en Microsoft Copilot",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/manage-copilot-memory-in-microsoft-365-copilot",
        },
      ],
    }),
    P({
      id: 7,
      titulo: "Modo Create en Copilot",
      dur: "8 min",
      durMin: 8,
      nivel: "Intermedio",
      grupo: "crea",
      grad: ["#E3008C", "#FF8C00"],
      letra: "",
      tags: ["creatividad"],
      objetivos: [
        "Descubrir el modo Create y cuándo usarlo",
        "Generar imágenes e ilustraciones para tus materiales",
        "Refinar los resultados con indicaciones de estilo",
      ],
      resumen: [
        "Desde el menú Crear (Create) puedes generar imágenes, banners e infografías sin salir de Microsoft 365.",
        "Especifica estilo visual, paleta de colores y formato (cuadrado, panorámico o vertical) para obtener el formato que necesitas.",
        "Itera sobre la imagen generada indicando qué cambiar o dejar con espacio libre para un titular.",
      ],
      prompts: [
        "Crea una ilustración de un equipo colaborando, estilo corporativo con los colores de Microsoft",
        "Genera una imagen para la portada de una newsletter interna sobre innovación",
      ],
      reto: {
        titulo: "Diseña una cabecera para tu equipo",
        tiempo: "3 min",
        pasos: [
          "Abre la sección Crear en M365 Copilot y elige formato panorámico (1536×1024).",
          "Pega el segundo prompt añadiendo «con espacio limpio a la izquierda para un titular».",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué detalle mejora más una imagen pensada para portada de presentación o newsletter?",
        opciones: [
          "Pedir un prompt de solo dos palabras",
          "Indicar estilo visual, paleta de colores, formato y espacio para texto",
          "Evitar mencionar el formato o las proporciones",
        ],
        correcta: 1,
        explicacion:
          "Concretar estilo, proporción y composición da resultados listos para usar en diapositivas o comunicados.",
      },
      recursos: [
        {
          titulo: "Crear imágenes con IA en Microsoft 365 Copilot",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/create-ai-generated-images-with-the-microsoft-365-copilot-app",
        },
        {
          titulo: "Videotutoriales de Crear imágenes e infografías",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/copilot-create-video-tutorials",
        },
      ],
    }),
    P({
      id: 8,
      titulo: "Colaborar con Pages y Loop",
      dur: "5 min",
      durMin: 5,
      nivel: "Intermedio",
      grupo: "crea",
      grad: ["#107C41", "#00B294"],
      letra: "",
      tags: ["rapido", "chat", "documentos", "creatividad"],
      objetivos: [
        "Convertir una respuesta de Copilot en una página editable",
        "Coeditar una Page en tiempo real con tu equipo",
        "Entender cuándo usar Pages y cuándo usar Loop",
      ],
      resumen: [
        "Pulsa «Editar en Páginas» debajo de cualquier respuesta de Copilot Chat para abrirla en un lienzo editable.",
        "Puedes seguir chateando en paralelo mientras Copilot actualiza o amplía la página contigo.",
        "Comparte el enlace con compañeros para coeditar en tiempo real sin que vean tu chat privado.",
      ],
      prompts: [
        "Crea un plan de proyecto con fases y responsables y conviértelo en una página",
        "Resume las decisiones de esta conversación en una lista de tareas para compartir",
      ],
      reto: {
        titulo: "Convierte una respuesta en documento vivo",
        tiempo: "2 min",
        pasos: [
          "Pide el plan de proyecto con el primer prompt en Copilot Chat.",
          "Pulsa «Editar en Páginas», modifica un responsable a mano y pide a Copilot añadir una columna de estado.",
        ],
      },
      quiz: {
        pregunta:
          "Cuando compartes una Copilot Page con un compañero, ¿puede ver todo tu historial del chat original?",
        opciones: [
          "Sí, ve toda la conversación completa",
          "No, solo accede a la página compartida para colaborar sobre ese contenido",
          "Solo si usa la misma red Wi-Fi",
        ],
        correcta: 1,
        explicacion:
          "Tus compañeros colaboran en la página compartida sin acceder a tu sesión privada de Copilot Chat.",
      },
      recursos: [
        {
          titulo: "Introducción a Páginas de Microsoft Copilot",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/get-started-with-microsoft-365-copilot-pages",
        },
        {
          titulo: "Preguntas frecuentes sobre Copilot en Loop",
          url: "https://support.microsoft.com/es-es/copilot-loop",
        },
      ],
    }),
    P({
      id: 9,
      titulo: "Copilot en Word",
      dur: "5 min",
      durMin: 5,
      nivel: "Básico",
      grupo: "apps",
      grad: ["#185ABD", "#41A5EE"],
      letra: "W",
      tags: ["rapido", "documentos"],
      objetivos: [
        "Generar un primer borrador a partir de una idea o un archivo",
        "Reescribir y ajustar el tono de cualquier párrafo",
        "Chatear con el documento para resumir y responder preguntas",
      ],
      resumen: [
        "Usa «Borrador con Copilot» en un documento en blanco para arrancar citando un archivo de referencia con «/».",
        "Selecciona cualquier párrafo para reescribirlo, acortarlo o convertirlo automáticamente en una tabla.",
        "Abre el panel lateral de Copilot en Word para resumir documentos extensos y consultar datos concretos.",
      ],
      prompts: [
        "Redacta un borrador de propuesta comercial basándote en /[documento de referencia]",
        "Reescribe esta sección para que sea más clara y directa",
        "Resume este documento en 10 líneas para enviarlo por correo",
      ],
      reto: {
        titulo: "Resume y mejora el informe de ejemplo",
        tiempo: "2 min",
        pasos: [
          "Descarga «Informe de proyecto (ejemplo).docx», ábrelo en Word (guardado en OneDrive) y abre Copilot.",
          "Pídele un resumen de 10 líneas y selecciona la sección de riesgos para convertirla en tabla.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué requisito práctico ayuda a que Copilot en Word funcione con todas sus opciones de guardado y referencia?",
        opciones: [
          "Que el documento esté guardado en OneDrive o SharePoint con Autoguardado activo",
          "Convertir primero el documento a PDF",
          "Que el archivo tenga al menos 50 páginas",
        ],
        correcta: 0,
        explicacion:
          "Guardar en OneDrive o SharePoint con Autoguardado habilita Copilot en las apps de Office.",
      },
      recursos: [
        {
          titulo: "Redactar y editar contenido con Copilot en Word",
          url: "https://support.microsoft.com/es-es/copilot-word",
        },
      ],
    }),
    P({
      id: 10,
      titulo: "Copilot en Excel",
      dur: "4 min",
      durMin: 4,
      nivel: "Básico",
      grupo: "apps",
      grad: ["#107C41", "#21A366"],
      letra: "X",
      tags: ["rapido", "datos"],
      objetivos: [
        "Analizar datos y detectar tendencias sin fórmulas complejas",
        "Pedir columnas de fórmula explicadas paso a paso",
        "Crear gráficos y resaltar datos con lenguaje natural",
      ],
      resumen: [
        "Asegúrate de que tus datos tengan formato de Tabla de Excel y el archivo esté en OneDrive/SharePoint.",
        "Pide columnas calculadas en lenguaje natural: Copilot te propone la fórmula, la explica y la inserta.",
        "Genera gráficos, tablas dinámicas y formato condicional describiendo lo que quieres destacar.",
      ],
      prompts: [
        "Analiza estos datos y muéstrame las 3 tendencias principales",
        "Añade una columna que calcule el margen y explícame la fórmula",
        "Crea un gráfico con la evolución mensual de las ventas",
      ],
      reto: {
        titulo: "Calcula márgenes en la hoja de ventas",
        tiempo: "2 min",
        pasos: [
          "Descarga «Datos de ventas (ejemplo).xlsx» (ya viene formateado como Tabla) y súbelo a tu OneDrive.",
          "Abre Copilot en Excel y lanza los 3 prompts para calcular el margen y detectar la región líder.",
        ],
      },
      quiz: {
        pregunta:
          "¿Cómo conviene estructurar tus datos en Excel para aprovechar Copilot sin errores?",
        opciones: [
          "Como una Tabla de Excel con encabezados claros en la primera fila",
          "Con varias celdas combinadas y filas vacías decorativas",
          "Pegándolos como una captura de pantalla",
        ],
        correcta: 0,
        explicacion:
          "Una tabla limpia con encabezados claros permite a Copilot crear fórmulas, gráficos y resúmenes precisos.",
      },
      recursos: [
        {
          titulo: "Primeros pasos con Copilot en Excel",
          url: "https://support.microsoft.com/es-es/copilot-excel",
        },
      ],
    }),
    P({
      id: 11,
      titulo: "Copilot en Outlook",
      dur: "7 min",
      durMin: 7,
      nivel: "Básico",
      grupo: "apps",
      grad: ["#0F6CBD", "#28A8EA"],
      letra: "O",
      tags: ["correo"],
      objetivos: [
        "Resumir hilos de correo largos",
        "Redactar respuestas con el tono adecuado",
        "Usar el coaching de Copilot para mejorar tus correos",
      ],
      resumen: [
        "Pulsa «Resumen de Copilot» al abrir un hilo largo para ver decisiones, citas y qué se espera de ti.",
        "Al responder, usa «Borrador con Copilot» eligiendo tono (formal, directo, cercano) y longitud.",
        "Antes de enviar un correo delicado, prueba «Asesoramiento con Copilot» para recibir sugerencias de tono y claridad.",
      ],
      prompts: [
        "Resume este hilo y dime qué se espera de mí",
        "Redacta una respuesta agradeciendo la propuesta y pidiendo una reunión esta semana",
        "Revisa este borrador y sugiere mejoras de tono y claridad",
      ],
      reto: {
        titulo: "Resume un hilo largo",
        tiempo: "2 min",
        pasos: [
          "Abre en Outlook el último hilo con más de 4 correos y pulsa «Resumen de Copilot».",
          "Redacta un borrador de respuesta breve y pásalo por «Asesoramiento con Copilot» antes de enviarlo.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué hace la función «Asesoramiento con Copilot» (Coaching) en Outlook?",
        opciones: [
          "Envía el correo automáticamente sin tu revisión",
          "Analiza tu borrador y sugiere mejoras de tono, claridad y opinión del lector",
          "Archiva automáticamente los correos antiguos",
        ],
        correcta: 1,
        explicacion:
          "El Coaching te da feedback constructivo sobre cómo puede percibir el destinatario tu mensaje antes de enviarlo.",
      },
      recursos: [
        {
          titulo: "Usar Copilot en Outlook",
          url: "https://support.microsoft.com/es-es/copilot-outlook",
        },
      ],
    }),
    P({
      id: 12,
      titulo: "Copilot en PowerPoint",
      dur: "4 min",
      durMin: 4,
      nivel: "Básico",
      grupo: "apps",
      grad: ["#C43E1C", "#FF8F6B"],
      letra: "P",
      tags: ["rapido", "datos", "creatividad"],
      objetivos: [
        "Crear una presentación a partir de un documento de Word",
        "Añadir diapositivas e imágenes con lenguaje natural",
        "Resumir una presentación larga en puntos clave",
      ],
      resumen: [
        "Abre tu plantilla corporativa y pide a Copilot crear una presentación a partir de un Word con «/».",
        "Añade diapositivas nuevas describiendo el contenido clave y el estilo visual que necesitas.",
        "Resume presentaciones extensas en 5 ideas clave para preparar tu intervención en minutos.",
      ],
      prompts: [
        "Crea una presentación a partir de /[documento] con un máximo de 8 diapositivas",
        "Añade una diapositiva sobre los próximos pasos con un diseño visual",
        "Resume esta presentación en 5 puntos para preparar mi intervención",
      ],
      reto: {
        titulo: "Transforma el informe en diapositivas",
        tiempo: "3 min",
        pasos: [
          "Descarga «Presentación de lanzamiento (ejemplo).pptx» o «Informe de proyecto (ejemplo).docx» y súbelos a OneDrive.",
          "Abre PowerPoint, lanza Copilot y pídele añadir una diapositiva visual con los próximos pasos.",
        ],
      },
      quiz: {
        pregunta:
          "Si quieres que una presentación generada por Copilot mantenga el diseño de tu empresa, ¿qué debes hacer?",
        opciones: [
          "Empezar desde la plantilla corporativa de tu empresa antes de abrir Copilot",
          "No es posible usar colores corporativos con Copilot",
          "Exportar primero la plantilla como archivo de texto",
        ],
        correcta: 0,
        explicacion:
          "Al generar diapositivas sobre tu plantilla corporativa, Copilot hereda los diseños, fuentes y colores de marca.",
      },
      recursos: [
        {
          titulo: "Crear una presentación con Copilot en PowerPoint",
          url: "https://support.microsoft.com/es-es/copilot-powerpoint",
        },
      ],
    }),
    P({
      id: 13,
      titulo: "Copilot en Teams",
      dur: "6 min",
      durMin: 6,
      nivel: "Básico",
      grupo: "apps",
      grad: ["#464EB8", "#7B83EB"],
      letra: "T",
      tags: ["reuniones", "chat"],
      video: "",
      objetivos: [
        "Ponerte al día si entras tarde a una reunión",
        "Extraer acuerdos, tareas y responsables al terminar",
        "Resumir hilos largos de chat y canales de Teams sin leer cientos de mensajes",
      ],
      resumen: [
        "Activa la transcripción en tus reuniones de Teams (o la opción «Solo Copilot») para habilitar el asistente.",
        "Durante o después de la reunión, pide una tabla de decisiones, preguntas abiertas y acciones con responsable.",
        "En chats y canales con muchos mensajes, abre Copilot arriba a la derecha para resumir los últimos días.",
      ],
      prompts: [
        "Resume los puntos principales tratados hasta ahora y qué decisiones se han tomado",
        "Crea una tabla con las acciones acordadas, el responsable y la fecha límite",
        "Resume este chat de los últimos 7 días y dime si hay algo pendiente para mí",
      ],
      reto: {
        titulo: "Saca el acta automática de tu próxima reunión",
        tiempo: "2 min",
        pasos: [
          "En tu próxima reunión de Teams con transcripción activa, abre el botón de Copilot en la barra superior.",
          "Pega el segundo prompt al terminar para copiar la tabla de acciones directamente al chat de la reunión.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué necesitas activar en una reunión de Teams para que Copilot pueda resumir lo que se ha hablado?",
        opciones: [
          "Compartir pantalla todo el tiempo",
          "La transcripción (o Copilot sin transcripción guardada, según la política de tu empresa)",
          "Invitar a un mínimo de 10 asistentes",
        ],
        correcta: 1,
        explicacion:
          "Copilot necesita el texto hablado de la reunión para generar resúmenes, acuerdos y lista de tareas.",
      },
      recursos: [
        {
          titulo: "Ponerse al día en reuniones con Copilot en Teams",
          url: "https://support.microsoft.com/es-es/copilot-teams",
        },
      ],
    }),
  ],
  archivos: {
    3: [
      {
        nombre: "Informe de proyecto (ejemplo).docx",
        url: "/archivos/informe-proyecto.docx",
        descripcion: "Informe con hitos, fechas, responsables y riesgos",
      },
      {
        nombre: "Propuesta comercial B (ejemplo).docx",
        url: "/archivos/propuesta-comercial-ejemplo.docx",
        descripcion: "Segunda propuesta para practicar comparaciones",
      },
      {
        nombre: "Datos de ventas (ejemplo).xlsx",
        url: "/archivos/datos-ventas.xlsx",
        descripcion: "Tabla de ventas semestral lista para analizar",
      },
    ],
    9: [
      {
        nombre: "Informe de proyecto (ejemplo).docx",
        url: "/archivos/informe-proyecto.docx",
        descripcion: "Ideal para resumir, reescribir secciones y crear tablas",
      },
    ],
    10: [
      {
        nombre: "Datos de ventas (ejemplo).xlsx",
        url: "/archivos/datos-ventas.xlsx",
        descripcion: "Formateado como Tabla de Excel para Copilot",
      },
    ],
    12: [
      {
        nombre: "Presentación de lanzamiento (ejemplo).pptx",
        url: "/archivos/presentacion-lanzamiento.pptx",
        descripcion: "Presentación base para resumir y añadir diapositivas",
      },
      {
        nombre: "Informe de proyecto (ejemplo).docx",
        url: "/archivos/informe-proyecto.docx",
        descripcion: "Documento fuente para generar una presentación desde Word",
      },
    ],
  },
};
