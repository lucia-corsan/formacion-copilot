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

type PildoraInput = Omit<Pildora, "video"> & { video?: string };

const P = (input: PildoraInput): Pildora => ({
  ...input,
  video:
    input.video !== undefined
      ? input.video
      : VIDEOS_BASE + "pildora-" + String(input.id).padStart(2, "0") + ".mp4",
});

type LessonDraft = Omit<
  PildoraInput,
  "dur" | "nivel" | "grad" | "letra" | "video"
> & {
  nivel?: string;
};

const L = (input: LessonDraft): Pildora =>
  P({
    ...input,
    dur: `${input.durMin} min`,
    nivel: input.nivel || "Intermedio",
    grad: ["#0078D4", "#5B2E91"],
    letra: "",
    video: "",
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
      nombre: "Licencia y uso responsable",
      color: "#F25022",
      pagina: "fundamentos",
      meta: "2 píldoras (10 min)",
    },
    {
      id: "chat",
      nombre: "Trabaja con Copilot Chat",
      color: "#7FBA00",
      pagina: "fundamentos",
      meta: "3 píldoras (14 min)",
    },
    {
      id: "crea",
      nombre: "Personaliza, crea y colabora",
      color: "#00A4EF",
      pagina: "fundamentos",
      meta: "4 píldoras (26 min)",
    },
    {
      id: "apps",
      nombre: "Copilot en las aplicaciones",
      color: "#FFB900",
      pagina: "fundamentos",
      meta: "7 píldoras (40 min)",
    },
    {
      id: "agentes-intro",
      nombre: "Conoce los agentes",
      color: "#5B2E91",
      pagina: "agentes",
      meta: "4 píldoras",
    },
    {
      id: "agentes-crea",
      nombre: "Crea y comparte agentes",
      color: "#0078D4",
      pagina: "agentes",
      meta: "2 píldoras",
    },
    {
      id: "cowork-inicio",
      nombre: "Primeros pasos con Cowork",
      color: "#0078D4",
      pagina: "cowork",
      meta: "2 píldoras",
    },
    {
      id: "cowork-trabajo",
      nombre: "De la petición al resultado",
      color: "#107C41",
      pagina: "cowork",
      meta: "2 píldoras",
    },
    {
      id: "cowork-control",
      nombre: "Revisa, aprueba y automatiza",
      color: "#C239B3",
      pagina: "cowork",
      meta: "2 píldoras",
    },
  ],
  pildoras: [
    P({
      id: 1,
      titulo: "Qué incluye mi licencia y dónde aparece Copilot",
      dur: "5 min",
      durMin: 5,
      nivel: "Básico",
      grupo: "pasos",
      grad: ["#0F6CBD", "#40C4FF"],
      letra: "",
      tags: ["rapido", "chat"],
      objetivos: [
        "Distinguir Copilot Chat de las experiencias incluidas con la licencia Copilot",
        "Reconocer los modos de trabajo y web cuando estén disponibles",
        "Localizar Copilot en la web y en las aplicaciones de Microsoft 365",
      ],
      resumen: [
        "Copilot Chat puede estar disponible con una cuenta de trabajo sin que eso signifique que tienes asignada una licencia Copilot. Esa licencia añade experiencias de trabajo y capacidades en las aplicaciones, según el plan y la configuración de tu organización.",
        "En Chat, Work usa contexto de trabajo al que ya tienes permiso; Web busca información pública. La disponibilidad y el nombre de los modos pueden variar.",
        "Puedes encontrar Copilot en microsoft365.com o copilot.cloud.microsoft y, si tu organización lo habilita, en aplicaciones como Word, Excel, PowerPoint, Outlook y Teams.",
      ],
      prompts: [
        "¿Qué diferencias prácticas hay entre Copilot Chat y las experiencias incluidas con mi licencia Copilot? Separa lo que depende de mi licencia de lo que depende de la configuración de mi organización.",
        "Ayúdame a localizar Copilot en las aplicaciones de Microsoft 365 que tengo disponibles y explica qué debo comprobar si no aparece.",
      ],
      reto: {
        titulo: "Comprueba qué experiencia tienes",
        tiempo: "2 min",
        pasos: [
          "Abre Copilot con tu cuenta de trabajo y revisa el selector de cuenta, las opciones Work/Web y las aplicaciones donde aparece.",
          "Pregunta a soporte o al administrador qué licencia tienes asignada y compara la respuesta con lo que ves en pantalla.",
        ],
      },
      quiz: {
        pregunta: "¿Qué afirmación sobre Copilot Chat y la licencia es correcta?",
        opciones: [
          "Tener acceso a Copilot Chat demuestra que tengo todas las capacidades incluidas con la licencia Copilot",
          "La licencia asignada y la configuración de la organización determinan qué experiencias y funciones tengo",
          "Copilot funciona igual en todas las cuentas de trabajo",
        ],
        correcta: 0,
        explicacion: "La disponibilidad depende de la licencia, la aplicación, la configuración del tenant y el despliegue de funciones.",
      },
      recursos: [
        {
          titulo: "Información general de Copilot",
          url: "https://learn.microsoft.com/es-es/copilot/microsoft-365/microsoft-365-copilot-overview",
        },
        {
          titulo: "Introducción a Copilot Chat",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/get-started-with-microsoft-365-copilot-chat",
        },
      ],
    }),
    P({
      id: 2,
      titulo: "Datos, permisos y uso responsable",
      dur: "5 min",
      durMin: 5,
      nivel: "Básico",
      grupo: "pasos",
      grad: ["#5B2E91", "#B4009E"],
      letra: "",
      tags: ["rapido", "chat"],
      objetivos: [
        "Entender que Copilot trabaja con la información que puedes consultar",
        "Reconocer los riesgos de permisos demasiado amplios o datos sensibles",
        "Aplicar criterios de privacidad y revisión humana",
      ],
      resumen: [
        "Copilot no concede acceso por sí mismo: usa contenido al que tu cuenta ya tiene permiso. Los documentos compartidos de forma demasiado amplia pueden aparecer en respuestas.",
        "Sigue las políticas de tu organización para datos personales, confidenciales, regulados y de clientes. No pegues información en experiencias no aprobadas.",
        "Comprueba permisos, destinatarios y contenido antes de compartir resultados. Una respuesta de Copilot no sustituye la revisión profesional ni la política interna.",
      ],
      prompts: [
        "Resume esta información sin incluir datos personales. Señala qué debería validar antes de compartirla.",
        "¿Qué permisos de Microsoft 365 podrían explicar que aparezca este documento en una búsqueda? Indica qué revisar con el propietario o administrador.",
      ],
      reto: {
        titulo: "Revisa antes de compartir",
        tiempo: "2 min",
        pasos: [
          "Elige un archivo de práctica y confirma quién puede acceder a él en OneDrive o SharePoint.",
          "Pide a Copilot que lo resuma y revisa que las citas y el resultado correspondan al archivo correcto.",
        ],
      },
      quiz: {
        pregunta: "¿Qué describe mejor cómo accede Copilot al contenido de trabajo?",
        opciones: [
          "Puede leer cualquier archivo de la organización aunque no tengas permiso",
          "Respeta los permisos de tu cuenta; los permisos amplios pueden exponer contenido a más personas",
          "Solo consulta archivos que se hayan adjuntado manualmente al chat",
        ],
        correcta: 1,
        explicacion: "Copilot respeta permisos existentes; por eso es importante revisar y gobernar el acceso al contenido.",
      },
      recursos: [
        {
          titulo: "Protección de datos empresariales en Copilot",
          url: "https://learn.microsoft.com/es-es/copilot/microsoft-365/enterprise-data-protection",
        },
        {
          titulo: "Seguridad y gobernanza de Copilot",
          url: "https://learn.microsoft.com/es-es/microsoft-365-copilot/copilot-controls/copilot-controls-security-governance",
        },
      ],
    }),
    P({
      id: 3,
      titulo: "Adjunta archivos e información de trabajo en Copilot",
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
        "Verificar citas, referencias y conclusiones antes de reutilizarlas",
      ],
      resumen: [
        "Escribe «/» en el cuadro de chat para buscar y enlazar archivos de tu OneDrive o SharePoint sin subir nada.",
        "También puedes adjuntar archivos locales desde el botón «+» para analizarlos al momento.",
        "Pide salidas estructuradas y compara versiones. Después abre la fuente: comprueba citas, cifras, contexto y conclusiones, y pregunta qué información falta.",
        "Si la respuesta no incluye referencias verificables o el archivo no aparece en el contexto, no des por hecho que Copilot lo ha consultado.",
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
          "¿Qué debes hacer antes de reutilizar una conclusión de un archivo adjunto?",
        opciones: [
          "Comprobar la respuesta contra el archivo y validar citas, cifras y contexto",
          "Asumir que la respuesta es correcta si está escrita con seguridad",
          "Compartir la respuesta sin revisar porque Copilot ya leyó el archivo",
        ],
        correcta: 0,
        explicacion: "Una respuesta bien redactada también puede ser incompleta o incorrecta; contrástala con la fuente.",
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
      titulo: "Cómo obtener buenos resultados",
      dur: "4 min",
      durMin: 4,
      nivel: "Básico",
      grupo: "chat",
      grad: ["#C239B3", "#E3008C"],
      letra: "",
      tags: ["rapido", "chat", "documentos", "correo"],
      objetivos: [
        "Definir objetivo, contexto, fuentes y formato en una petición",
        "Añadir restricciones y criterios de éxito",
        "Mejorar el resultado con preguntas de seguimiento",
      ],
      resumen: [
        "Explica qué necesitas, para quién, con qué contexto y a partir de qué fuente. Añade el formato y los límites que debe respetar.",
        "Divide las tareas complejas en pasos y pide a Copilot que señale supuestos, lagunas o datos que necesita.",
        "Evalúa el resultado con criterios concretos y refínalo en el mismo hilo. Verifica los datos antes de usarlo.",
      ],
      prompts: [
        "Objetivo: [resultado]. Contexto: [audiencia y situación]. Usa [fuente]. Devuelve [formato], con tono [tono] y máximo [extensión]. Si falta información, pregúntame antes.",
        "Compara estas opciones según [criterios]. Separa hechos de supuestos, cita la fuente de cada dato y termina con las preguntas pendientes.",
        "Revisa tu respuesta con estos criterios: [criterios]. Corrige lo que no cumpla y explica qué información no has podido confirmar.",
      ],
      reto: {
        titulo: "Mejora un prompt con criterios",
        tiempo: "2 min",
        pasos: [
          "Elige una tarea habitual y redacta una petición con objetivo, contexto, fuente y formato.",
          "Después de leer la respuesta, indica dos criterios de calidad y pide una revisión con esos criterios.",
        ],
      },
      quiz: {
        pregunta:
          "¿Qué combinación suele producir una petición más útil y verificable?",
        opciones: [
          "Objetivo, contexto, fuente y formato, más una revisión del resultado",
          "Una instrucción vaga y repetirla hasta que la respuesta cambie",
          "Pedir una respuesta larga sin explicar para quién es",
        ],
        correcta: 1,
        explicacion:
          "Un prompt útil define qué se busca, aporta el contexto y la fuente, especifica el resultado y permite revisar el borrador.",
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
      titulo: "Personaliza Copilot",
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
          titulo: "Personalizar lo que recuerda Copilot",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/personalize-what-microsoft-365-copilot-remembers",
        },
        {
          titulo: "Administrar la memoria de Copilot",
          url: "https://support.microsoft.com/es-es/microsoft-365-copilot/manage-copilot-memory-in-microsoft-365-copilot",
        },
      ],
    }),
    P({
      id: 7,
      titulo: "Crea contenido visual con Copilot",
      dur: "8 min",
      durMin: 8,
      nivel: "Intermedio",
      grupo: "crea",
      grad: ["#E3008C", "#FF8C00"],
      letra: "",
      tags: ["creatividad"],
      objetivos: [
        "Encontrar el modo Create y elegir un uso apropiado",
        "Generar imágenes e ilustraciones para tus materiales",
        "Refinar los resultados con indicaciones de estilo",
      ],
      resumen: [
        "En el modo Create puedes generar y editar recursos visuales; las opciones disponibles dependen de la experiencia habilitada en tu cuenta.",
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
          "Abre la sección Crear en Copilot y elige formato panorámico (1536×1024).",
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
          titulo: "Crear imágenes con IA en Copilot",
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
      titulo: "Colabora con Copilot: Pages y Loop",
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
          titulo: "Introducción a Copilot Pages",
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
      titulo: "Teams: reuniones, chats y canales",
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
    L({
      id: 14,
      titulo: "Trabaja con contexto: Notebooks",
      durMin: 6,
      nivel: "Intermedio",
      grupo: "crea",
      tags: ["chat", "documentos"],
      objetivos: [
        "Crear un Notebook para trabajar sobre un conjunto acotado de fuentes",
        "Añadir y organizar contenido de referencia",
        "Distinguir las respuestas basadas en esas fuentes de una búsqueda más amplia",
      ],
      resumen: [
        "Copilot Notebooks reúne referencias seleccionadas para que puedas preguntar, resumir y crear contenido con ese contexto. Microsoft está desplegando el nombre Copilot Workspaces en algunas experiencias.",
        "Añade solo fuentes pertinentes y autorizadas; comprueba que las versiones estén actualizadas y que tienes permiso para compartirlas.",
        "El Notebook responde a partir de las referencias incluidas; no asumas que también consulta todo tu correo, Teams o OneDrive. Revisa las citas y contrasta conclusiones con el documento original.",
      ],
      prompts: [
        "Usa solo las fuentes de este Notebook. Resume las decisiones, cita el documento y la sección que respalda cada punto, y marca lo que no encuentres.",
        "Compara estas fuentes y separa los acuerdos comunes de las diferencias y preguntas abiertas.",
      ],
      reto: {
        titulo: "Prepara un Notebook de proyecto",
        tiempo: "3 min",
        pasos: [
          "Crea un Notebook si está disponible y añade dos documentos de práctica relacionados.",
          "Pide una comparación con citas; abre las referencias y comprueba que cada afirmación esté respaldada.",
        ],
      },
      quiz: {
        pregunta: "¿Qué aporta un Notebook frente a una petición sin fuentes seleccionadas?",
        opciones: [
          "Un conjunto de referencias que puedes reunir para trabajar con contexto delimitado",
          "La garantía de que toda conclusión será correcta",
          "Acceso automático a cualquier archivo de tu organización",
        ],
        correcta: 0,
        explicacion: "El Notebook ayuda a centrar el trabajo en fuentes seleccionadas, pero debes comprobar citas y conclusiones.",
      },
      recursos: [
        {
          titulo: "Introducción a Copilot Notebooks",
          url: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-microsoft-365-copilot-notebooks",
        },
      ],
    }),
    L({
      id: 15,
      titulo: "Crea formularios y analiza respuestas con Forms",
      durMin: 6,
      grupo: "apps",
      tags: ["datos", "documentos"],
      objetivos: [
        "Generar un primer borrador de formulario o cuestionario",
        "Revisar preguntas, opciones y lenguaje antes de publicarlo",
        "Analizar respuestas sin confundir patrones con causalidad",
      ],
      resumen: [
        "Usa Copilot en Forms, si aparece en tu cuenta, para partir de un objetivo y proponer preguntas y opciones de respuesta.",
        "Ajusta el formulario a la audiencia: evita preguntas ambiguas, sesgadas o que soliciten datos innecesarios.",
        "Al analizar resultados, revisa el tamaño y composición de la muestra. Valida los datos originales y no presentes una correlación como causa.",
      ],
      prompts: [
        "Crea un borrador de encuesta de 6 preguntas para evaluar [tema]. Incluye una pregunta abierta, opciones neutrales y una breve introducción.",
        "Resume estas respuestas por temas. Indica el número de respuestas, cita ejemplos anonimizados y separa observaciones de recomendaciones.",
      ],
      reto: {
        titulo: "Diseña una encuesta breve",
        tiempo: "3 min",
        pasos: [
          "Pide un borrador para recoger feedback de una sesión y comprueba que ninguna pregunta sugiera la respuesta.",
          "Revisa cada opción, elimina datos personales innecesarios y prueba el formulario antes de compartirlo.",
        ],
      },
      quiz: {
        pregunta: "¿Qué revisión es importante antes de publicar un formulario creado con Copilot?",
        opciones: [
          "Comprobar que las preguntas sean claras, neutrales y adecuadas para la audiencia",
          "Publicarlo sin cambios para evitar sesgos humanos",
          "Solicitar siempre el nombre y correo de cada participante",
        ],
        correcta: 0,
        explicacion: "La persona responsable debe revisar el lenguaje, la privacidad y la necesidad de cada dato solicitado.",
      },
      recursos: [
        {
          titulo: "Crear un formulario con Copilot en Microsoft Forms",
          url: "https://support.microsoft.com/en-us/forms/welcome-to-copilot-in-forms",
        },
      ],
    }),
    L({
      id: 16,
      titulo: "Caso integrador: de la reunión a la presentación",
      durMin: 8,
      grupo: "apps",
      tags: ["reuniones", "documentos", "correo", "datos"],
      objetivos: [
        "Transformar notas y documentos en un resumen con fuentes",
        "Convertir acuerdos en acciones y preparar un correo de seguimiento",
        "Crear una presentación breve y validar el resultado completo",
      ],
      resumen: [
        "Empieza con una transcripción o notas autorizadas y los documentos que sirven de referencia.",
        "Pide por separado el resumen, las decisiones, las tareas con responsable y un borrador de seguimiento. Corrige nombres, fechas y compromisos.",
        "Usa el resumen validado como base para una presentación. Revisa cada diapositiva y confirma que no se hayan añadido datos o acuerdos inexistentes.",
      ],
      prompts: [
        "A partir de estas notas y documentos, prepara un resumen con citas, decisiones confirmadas, dudas abiertas y acciones con responsable y fecha. No inventes datos que falten.",
        "Redacta un correo de seguimiento basado solo en las decisiones confirmadas. Deja como borrador y señala los campos que debo completar.",
        "Propón una presentación de 5 diapositivas a partir de este resumen validado. Indica la fuente de cada cifra y no añadas conclusiones nuevas.",
      ],
      reto: {
        titulo: "Completa un flujo de trabajo de principio a fin",
        tiempo: "5 min",
        pasos: [
          "Usa las notas y el informe de práctica para generar acuerdos, acciones y preguntas pendientes.",
          "Revisa la tabla contra las fuentes, redacta un correo como borrador y crea un esquema de presentación.",
          "Antes de compartir, valida nombres, fechas, cifras y destinatarios.",
        ],
      },
      quiz: {
        pregunta: "¿En qué momento se debe revisar el contenido generado para el caso integrador?",
        opciones: [
          "Solo al final, después de enviar el correo y la presentación",
          "En cada paso antes de reutilizarlo como fuente para la siguiente tarea",
          "No es necesario si Copilot cita algún documento",
        ],
        correcta: 1,
        explicacion: "Cada salida puede trasladar errores a la siguiente; revisa fuentes y decisiones antes de reutilizarla.",
      },
      recursos: [
        {
          titulo: "Copilot en Teams",
          url: "https://support.microsoft.com/es-es/copilot-teams",
        },
        {
          titulo: "Copilot en PowerPoint",
          url: "https://support.microsoft.com/es-es/copilot-powerpoint",
        },
      ],
    }),
    L({
      id: 17,
      titulo: "Qué son los agentes de Copilot",
      durMin: 6,
      nivel: "Básico",
      grupo: "agentes-intro",
      tags: ["chat", "documentos"],
      objetivos: [
        "Distinguir un agente de un chat general de Copilot",
        "Reconocer instrucciones, conocimiento y capacidades de un agente",
        "Encontrar agentes de Microsoft y de la organización",
      ],
      resumen: [
        "Un agente configura Copilot para un propósito: puede incluir instrucciones, fuentes de conocimiento y acciones o herramientas.",
        "Los agentes propios (first-party) de Microsoft, los creados por tu organización y los que puedes crear no siempre están disponibles con la misma licencia o permisos.",
        "Explora la tienda o catálogo de agentes de tu experiencia y revisa quién lo creó, qué fuentes usa, qué permisos solicita y qué puede hacer antes de confiarle una tarea.",
      ],
      prompts: [
        "Explica tu propósito, las fuentes que usas, tus límites y qué información no puedes consultar.",
        "Resume este documento de referencia e indica si la respuesta procede de una fuente conectada o de conocimiento general.",
      ],
      reto: {
        titulo: "Inspecciona un agente antes de usarlo",
        tiempo: "2 min",
        pasos: [
          "Abre la tienda o catálogo de agentes disponible en tu cuenta y localiza un agente aprobado.",
          "Revisa su descripción, editor, fuentes, permisos y ejemplos; después pruébalo con una pregunta de bajo riesgo.",
        ],
      },
      quiz: {
        pregunta: "¿Qué conviene comprobar antes de usar un agente?",
        opciones: [
          "Solo su nombre y su icono",
          "Su propósito, editor, fuentes, permisos y límites",
          "Que tenga el mayor número de funciones posible",
        ],
        correcta: 1,
        explicacion: "Conocer la configuración y el origen del agente ayuda a decidir qué tareas y datos son adecuados.",
      },
      recursos: [
        {
          titulo: "Información general sobre agentes de Copilot",
          url: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-agents-in-the-microsoft-365-copilot-app",
        },
      ],
    }),
    L({
      id: 18,
      titulo: "Agente Prompt Coach",
      durMin: 5,
      grupo: "agentes-intro",
      tags: ["chat"],
      objetivos: [
        "Usar Prompt Coach para estructurar una petición",
        "Convertir una tarea ambigua en un prompt comprobable",
        "Revisar y adaptar la propuesta antes de enviarla",
      ],
      resumen: [
        "Prompt Coach puede ayudarte a aclarar objetivo, contexto, fuentes y formato; la experiencia concreta depende del agente habilitado por tu organización.",
        "Aporta una tarea real sin incluir información confidencial innecesaria y responde a las preguntas de aclaración.",
        "El prompt sugerido es un borrador: valida que las fuentes y restricciones sean correctas antes de usarlo.",
      ],
      prompts: [
        "Ayúdame a convertir esta tarea en un prompt claro: [tarea]. Pregúntame por la audiencia, el contexto, las fuentes y el formato que falten.",
        "Revisa este prompt y señala supuestos, información sensible y criterios que debería añadir: [prompt].",
      ],
      reto: {
        titulo: "Mejora una petición de trabajo",
        tiempo: "2 min",
        pasos: [
          "Describe una tarea de bajo riesgo con una frase vaga y pide al agente que haga preguntas.",
          "Revisa el prompt resultante y completa solo con contexto y fuentes que estés autorizado a compartir.",
        ],
      },
      quiz: {
        pregunta: "¿Qué debes hacer con un prompt sugerido por Prompt Coach?",
        opciones: [
          "Usarlo sin leerlo, porque el agente ya conoce tu trabajo",
          "Revisar el contexto, las fuentes y la información sensible antes de enviarlo",
          "Añadir todos los datos internos disponibles para que sea más detallado",
        ],
        correcta: 1,
        explicacion: "El agente propone una estructura; tú sigues siendo responsable de validar el contenido y los datos.",
      },
      recursos: [
        {
          titulo: "Biblioteca de prompts de Microsoft",
          url: "https://adoption.microsoft.com/es-es/copilot/prompt-library/",
        },
      ],
    }),
    L({
      id: 19,
      titulo: "Agente Researcher",
      durMin: 7,
      grupo: "agentes-intro",
      tags: ["chat", "documentos"],
      objetivos: [
        "Definir una pregunta de investigación y sus límites",
        "Revisar fuentes, citas y diferencias entre evidencias",
        "Separar hechos, inferencias y cuestiones pendientes",
      ],
      resumen: [
        "Researcher está pensado para tareas de investigación en varios pasos y puede sintetizar información de distintas fuentes disponibles.",
        "Delimita el periodo, la audiencia y las fuentes permitidas. Pide referencias para las afirmaciones importantes.",
        "Abre las fuentes y comprueba fecha, autoridad y contexto. Una síntesis no sustituye la lectura de la evidencia ni el criterio experto.",
      ],
      prompts: [
        "Investiga [pregunta] para [audiencia]. Prioriza [fuentes], limita el periodo a [fechas] y presenta hallazgos con citas, discrepancias y lagunas.",
        "De este informe, separa hechos respaldados por fuentes, inferencias y preguntas que no se puedan responder con la evidencia disponible.",
      ],
      reto: {
        titulo: "Contrasta dos fuentes",
        tiempo: "3 min",
        pasos: [
          "Pide una comparación de dos fuentes públicas o documentos de práctica sobre el mismo tema.",
          "Abre las citas, comprueba que apoyan la afirmación y registra cualquier discrepancia.",
        ],
      },
      quiz: {
        pregunta: "¿Qué hace que una investigación asistida por Researcher sea verificable?",
        opciones: [
          "Una conclusión breve sin referencias",
          "Fuentes citadas que se abren y respaldan las afirmaciones, junto con límites explícitos",
          "El número de párrafos del informe",
        ],
        correcta: 1,
        explicacion: "Las citas deben ser pertinentes y respaldar realmente las conclusiones; revisa también límites y discrepancias.",
      },
      recursos: [
        {
          titulo: "Researcher y Analyst en Copilot",
          url: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-researcher-in-microsoft-365-copilot",
        },
      ],
    }),
    L({
      id: 20,
      titulo: "Agente Analyst",
      durMin: 7,
      grupo: "agentes-intro",
      tags: ["datos"],
      objetivos: [
        "Preparar datos tabulares para su análisis",
        "Pedir cálculos y conclusiones con pasos reproducibles",
        "Validar resultados y límites del análisis",
      ],
      resumen: [
        "Analyst puede explorar datos, ejecutar análisis y explicar resultados; el acceso y las capacidades varían según la experiencia disponible.",
        "Describe las columnas, unidades, periodo y pregunta de negocio. Aclara cómo tratar valores ausentes y duplicados.",
        "Comprueba filtros, cálculos, denominadores y tamaño de muestra. Pide el método o código utilizado cuando sea posible y contrástalo con los datos originales.",
      ],
      prompts: [
        "Analiza este conjunto para responder [pregunta]. Explica limpieza, supuestos, método y fórmulas; señala datos ausentes y no infieras causalidad.",
        "Comprueba este resultado con un cálculo alternativo y enumera los límites de los datos: [resultado y contexto].",
      ],
      reto: {
        titulo: "Valida una conclusión de datos",
        tiempo: "3 min",
        pasos: [
          "Usa una tabla de práctica con encabezados y unidades claros y pide una tendencia por periodo.",
          "Comprueba manualmente una fila y la fórmula; revisa que el resumen no oculte valores ausentes ni grupos pequeños.",
        ],
      },
      quiz: {
        pregunta: "¿Qué paso ayuda a evitar una conclusión engañosa en un análisis de Analyst?",
        opciones: [
          "Validar cálculo, filtros, unidades y calidad de los datos",
          "Aceptar el primer gráfico porque parece razonable",
          "Interpretar cualquier correlación como causalidad",
        ],
        correcta: 0,
        explicacion: "La revisión de los datos y del método permite detectar errores antes de tomar decisiones.",
      },
      recursos: [
        {
          titulo: "Introducción a Analyst",
          url: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-analyst-in-microsoft-365-copilot",
        },
      ],
    }),
    L({
      id: 21,
      titulo: "Crea tu propio agente de Copilot",
      durMin: 8,
      grupo: "agentes-crea",
      tags: ["chat", "documentos"],
      objetivos: [
        "Definir un caso de uso acotado para un agente",
        "Escribir instrucciones y conectar conocimiento autorizado",
        "Probar respuestas, límites y permisos antes de publicarlo",
      ],
      resumen: [
        "Empieza por una tarea repetible y un público concreto; no intentes que un solo agente resuelva cualquier problema.",
        "Especifica propósito, tono, fuentes permitidas, formato y cuándo debe reconocer que no sabe. Añade solo conocimiento autorizado y actualizado.",
        "Prueba preguntas habituales, ambiguas y fuera de alcance. La creación, publicación y conexión de datos pueden requerir licencia, permisos o aprobación del administrador.",
      ],
      prompts: [
        "Ayúdame a diseñar un agente para [tarea y audiencia]. Propón instrucciones, fuentes aprobadas, límites, preguntas de prueba y criterios de aceptación.",
        "Revisa estas instrucciones buscando ambigüedades, datos que el agente no debería revelar y casos en los que deba pedir aclaración: [instrucciones].",
      ],
      reto: {
        titulo: "Diseña un agente de preguntas frecuentes",
        tiempo: "4 min",
        pasos: [
          "Elige un proceso sencillo y una fuente de conocimiento aprobada que ya esté disponible para tu equipo.",
          "Redacta objetivo, fuentes, límites y tres pruebas; no publiques ni conectes datos reales sin autorización.",
        ],
      },
      quiz: {
        pregunta: "¿Qué conviene hacer antes de compartir un agente nuevo?",
        opciones: [
          "Probarlo con casos habituales y fuera de alcance, y revisar fuentes y permisos",
          "Conectarlo a todo el SharePoint de la organización",
          "Compartirlo primero y añadir límites cuando surjan problemas",
        ],
        correcta: 0,
        explicacion: "Las pruebas, fuentes acotadas y permisos adecuados reducen errores y exposición de información.",
      },
      recursos: [
        {
          titulo: "Crear agentes en Copilot",
          url: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-agents-in-the-microsoft-365-copilot-app",
        },
      ],
    }),
    L({
      id: 22,
      titulo: "Comparte tus agentes",
      durMin: 5,
      grupo: "agentes-crea",
      tags: ["chat"],
      objetivos: [
        "Elegir el público y el canal de distribución adecuados",
        "Entender que compartir un agente no sustituye los permisos de sus fuentes",
        "Mantener el agente con responsables y revisiones",
      ],
      resumen: [
        "Comparte el agente solo con las personas que necesitan usarlo y sigue el proceso de aprobación de tu organización.",
        "Los usuarios normalmente necesitan permisos propios para acceder a las fuentes; no compartas credenciales ni uses el agente para eludir controles.",
        "Documenta quién mantiene las instrucciones y el conocimiento, cómo informar de errores y cuándo retirar o actualizar el agente.",
      ],
      prompts: [
        "Prepara una ficha para compartir este agente: propósito, audiencia, fuentes, límites, propietario y cómo reportar un problema.",
        "Crea una lista de comprobación para revisar este agente antes de cada actualización: [descripción].",
      ],
      reto: {
        titulo: "Prepara una ficha de publicación",
        tiempo: "2 min",
        pasos: [
          "Escribe quién debería usar el agente, para qué tareas y qué fuentes consulta.",
          "Añade propietario, límites y canal de soporte; confirma con el administrador el método de publicación.",
        ],
      },
      quiz: {
        pregunta: "¿Qué afirmación sobre compartir un agente es correcta?",
        opciones: [
          "Quien lo recibe hereda automáticamente el acceso del creador a todos los datos",
          "Compartir el agente no reemplaza los permisos de cada usuario sobre sus fuentes",
          "Un agente publicado ya no necesita mantenimiento",
        ],
        correcta: 1,
        explicacion: "El acceso al contenido sigue sujeto a los permisos del usuario y a las políticas de la organización.",
      },
      recursos: [
        {
          titulo: "Administrar agentes de Copilot",
          url: "https://learn.microsoft.com/es-es/microsoft-365-copilot/agent-essentials/m365-agents-admin-guide",
        },
      ],
    }),
    L({
      id: 23,
      titulo: "Qué es Cowork y cómo empezar",
      durMin: 5,
      nivel: "Básico",
      grupo: "cowork-inicio",
      tags: ["chat", "documentos"],
      objetivos: [
        "Distinguir Cowork de una conversación de chat",
        "Reconocer los requisitos de acceso y disponibilidad",
        "Localizar tareas recientes y opciones de configuración",
      ],
      resumen: [
        "Cowork está diseñado para ejecutar tareas de varios pasos en Microsoft 365: puede investigar, trabajar con archivos y preparar comunicaciones o reuniones.",
        "El acceso depende de la licencia Copilot, la habilitación de Cowork y la configuración de facturación y tenant. Las opciones pueden variar por organización y región.",
        "En la experiencia disponible, localiza Cowork desde el selector junto a Chat; revisa también tareas recientes, personalización y automatizaciones.",
      ],
      prompts: [
        "Explícame qué pasos puedes realizar en mi entorno de Cowork, qué acciones requieren aprobación y qué límites o permisos aplican.",
        "Ayúdame a preparar una tarea de bajo riesgo y muestra el resultado como borrador para que pueda revisarlo.",
      ],
      reto: {
        titulo: "Comprueba si Cowork está habilitado",
        tiempo: "2 min",
        pasos: [
          "Abre Copilot con tu cuenta de trabajo y busca Cowork en el selector de experiencia.",
          "Si no aparece, confirma con soporte o administración la licencia, habilitación y configuración de tu organización.",
        ],
      },
      quiz: {
        pregunta: "¿Qué conviene hacer si no ves Cowork en tu cuenta?",
        opciones: [
          "Asumir que la función está averiada y cargar datos en una cuenta personal",
          "Comprobar licencia y disponibilidad con el administrador de la organización",
          "Compartir la contraseña de un compañero que sí lo tenga",
        ],
        correcta: 1,
        explicacion: "La disponibilidad depende de los requisitos de licencia, habilitación y configuración del entorno.",
      },
      recursos: [
        {
          titulo: "Información general de Copilot Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/",
        },
        {
          titulo: "Introducción a Copilot Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/get-started",
        },
      ],
    }),
    L({
      id: 24,
      titulo: "Define una tarea clara y aporta contexto",
      durMin: 6,
      grupo: "cowork-inicio",
      tags: ["chat", "documentos"],
      objetivos: [
        "Explicar el resultado, audiencia, alcance y plazo de una tarea",
        "Adjuntar o seleccionar contexto relevante con permisos adecuados",
        "Pedir aclaraciones cuando falte información",
      ],
      resumen: [
        "Describe el resultado que necesitas, para quién, con qué fecha y qué formato debe tener. Añade criterios para saber si está terminado.",
        "Adjunta archivos o selecciona contexto de trabajo relevante; limita la petición a la información que Cowork necesita.",
        "Incluye restricciones y pide que pregunte antes de continuar si faltan datos o hay decisiones ambiguas.",
      ],
      prompts: [
        "Prepara [resultado] para [audiencia] antes de [fecha]. Usa [fuentes], incluye [secciones] y considera terminado cuando [criterios]. Si falta una decisión, pregúntame antes de actuar.",
        "Revisa la tarea propuesta y dime qué contexto, permisos o decisiones necesitas antes de empezar.",
      ],
      reto: {
        titulo: "Convierte una petición vaga en un encargo",
        tiempo: "2 min",
        pasos: [
          "Escribe una petición amplia, como «prepárame para la reunión», y añade objetivo, audiencia, fuentes y formato.",
          "Pide a Cowork que señale preguntas pendientes antes de empezar.",
        ],
      },
      quiz: {
        pregunta: "¿Qué elemento ayuda a Cowork a saber cuándo una tarea está terminada?",
        opciones: [
          "Un criterio de aceptación explícito",
          "Una instrucción sin contexto",
          "El nombre del modelo que debe usar",
        ],
        correcta: 0,
        explicacion: "Los criterios de aceptación concretan el resultado esperado y facilitan su revisión.",
      },
      recursos: [
        {
          titulo: "Empezar una conversación en Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/get-started",
        },
      ],
    }),
    L({
      id: 25,
      titulo: "Crea y actualiza documentos con Cowork",
      durMin: 7,
      grupo: "cowork-trabajo",
      tags: ["documentos", "datos"],
      objetivos: [
        "Pedir documentos, hojas de cálculo y presentaciones con un propósito claro",
        "Trabajar desde archivos de OneDrive o SharePoint autorizados",
        "Revisar fuentes, cálculos y formato antes de reutilizar el resultado",
      ],
      resumen: [
        "Cowork puede crear documentos de Word, hojas de Excel, presentaciones y PDF, y trabajar con determinados archivos existentes.",
        "Indica quién usará el archivo, qué fuentes debe utilizar, qué secciones o cálculos necesitas y si debe crear una copia o modificar un documento existente.",
        "Abre el resultado y comprueba contenido, cifras, referencias y formato. Confirma la ubicación y el estado del archivo antes de compartirlo.",
      ],
      prompts: [
        "Crea un borrador de [tipo de documento] para [audiencia] a partir de [archivos]. Incluye [secciones], cita las fuentes y guarda el resultado como archivo nuevo.",
        "Actualiza [archivo] solo en las secciones [secciones]. Resume los cambios y espera mi revisión antes de compartirlo.",
      ],
      reto: {
        titulo: "Genera un informe revisable",
        tiempo: "3 min",
        pasos: [
          "Adjunta el informe de práctica y pide un resumen ejecutivo de una página con cifras citadas.",
          "Abre el archivo creado, verifica las cifras contra el original y revisa que no haya información inventada.",
        ],
      },
      quiz: {
        pregunta: "¿Qué revisión es necesaria tras pedir a Cowork que cree un archivo?",
        opciones: [
          "Revisar fuentes, contenido, cifras y ubicación del archivo",
          "Compartirlo de inmediato si el formato parece correcto",
          "Asumir que Cowork modificó el archivo original y no creó una copia",
        ],
        correcta: 0,
        explicacion: "Verificar el archivo y su ubicación evita reutilizar errores o compartir un borrador sin revisar.",
      },
      recursos: [
        {
          titulo: "Capacidades de Copilot Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/",
        },
      ],
    }),
    L({
      id: 26,
      titulo: "Prepara comunicaciones y reuniones",
      durMin: 7,
      grupo: "cowork-trabajo",
      tags: ["correo", "reuniones"],
      objetivos: [
        "Preparar un resumen y un borrador de comunicación a partir de contexto autorizado",
        "Proponer horarios y detalles de reuniones sin inventar disponibilidad",
        "Revisar destinatarios, fechas y compromisos antes de enviar",
      ],
      resumen: [
        "Cowork puede ayudar con correos, calendario y mensajes de Teams según las capacidades habilitadas en tu cuenta.",
        "Pide borradores con destinatarios, propósito y tono explícitos. Aclara qué puede proponer y qué no debe enviar ni publicar.",
        "Antes de cualquier acción externa, revisa destinatarios, contenido, fechas, zona horaria y compromisos; confirma el envío o publicación cuando se te solicite.",
      ],
      prompts: [
        "Prepara un borrador de correo para [destinatarios] con el resumen de [fuentes]. No lo envíes. Señala cifras, fechas o decisiones que deba validar.",
        "Busca opciones para una reunión sobre [tema] con [personas y disponibilidad]. Muéstrame título, asistentes, hora y zona horaria antes de crearla.",
      ],
      reto: {
        titulo: "Prepara una reunión sin enviarla",
        tiempo: "3 min",
        pasos: [
          "Pide un borrador de invitación con agenda y asistentes ficticios o de prueba.",
          "Revisa la hora, zona horaria, lista de asistentes y texto; detente antes de confirmar la creación.",
        ],
      },
      quiz: {
        pregunta: "¿Qué debes comprobar antes de enviar un correo preparado por Cowork?",
        opciones: [
          "Destinatarios, contenido, fechas y compromisos",
          "Solo la ortografía del asunto",
          "Que se haya enviado automáticamente",
        ],
        correcta: 0,
        explicacion: "Enviar o publicar afecta a otras personas; valida los detalles y confirma la acción.",
      },
      recursos: [
        {
          titulo: "Información general de Copilot Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/",
        },
      ],
    }),
    L({
      id: 27,
      titulo: "Revisa el plan y aprueba acciones",
      durMin: 6,
      grupo: "cowork-control",
      tags: ["chat", "correo", "documentos"],
      objetivos: [
        "Seguir los pasos que Cowork propone o ejecuta",
        "Distinguir borradores de acciones con efecto externo",
        "Detener, corregir o rechazar acciones que no correspondan",
      ],
      resumen: [
        "Observa el progreso y los archivos que usa Cowork; corrige el rumbo si el resultado se aparta de tu objetivo.",
        "Antes de aprobar cambios, mensajes o reuniones, revisa exactamente qué se modificará, a quién afecta y si puede deshacerse.",
        "La experiencia de aprobación puede variar según la acción, la política del tenant y el tipo de cuenta. No des por hecho que toda acción requerirá una confirmación idéntica.",
      ],
      prompts: [
        "Antes de realizar cambios, enumera qué archivos, mensajes o reuniones se verán afectados y espera mi aprobación.",
        "Detén esta tarea. Resume lo que ya se ha hecho, qué queda pendiente y qué acciones todavía no se han aplicado.",
      ],
      reto: {
        titulo: "Evalúa una acción antes de aprobarla",
        tiempo: "2 min",
        pasos: [
          "Pide a Cowork preparar un borrador de actualización o un mensaje, sin publicarlo.",
          "Lee la vista previa y comprueba contenido, destinatarios y efecto; corrige o cancela si no coincide con lo esperado.",
        ],
      },
      quiz: {
        pregunta: "¿Qué es lo más importante al revisar una acción propuesta por Cowork?",
        opciones: [
          "Entender su efecto, alcance y destinatarios antes de confirmarla",
          "Aprobarla para que la tarea avance más rápido",
          "Revisarla solo después de que se haya aplicado",
        ],
        correcta: 0,
        explicacion: "La revisión previa permite evitar cambios o comunicaciones no deseados.",
      },
      recursos: [
        {
          titulo: "Empezar a usar Copilot Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/get-started",
        },
      ],
    }),
    L({
      id: 28,
      titulo: "Automatiza tareas recurrentes con Cowork",
      durMin: 7,
      grupo: "cowork-control",
      tags: ["chat", "correo", "reuniones"],
      objetivos: [
        "Identificar una tarea repetible y definir cuándo debe ejecutarse",
        "Configurar instrucciones, alcance y límites de una automatización",
        "Supervisar, pausar o eliminar una automatización",
      ],
      resumen: [
        "Cowork puede ofrecer tareas programadas o automatizaciones basadas en eventos; las opciones dependen de la versión y configuración de la cuenta.",
        "Empieza con una tarea de bajo riesgo, define frecuencia o desencadenante, fuentes permitidas y resultado esperado.",
        "Revisa historial, destinatarios y acciones. Comprueba cómo editar, pausar o eliminar la automatización y no programes envíos o cambios sensibles sin controles aprobados.",
      ],
      prompts: [
        "Cada [frecuencia], prepara un resumen de [fuentes] con [formato]. No envíes ni publiques nada; avísame para revisar el borrador.",
        "Diseña una automatización para [evento] que solo proponga acciones. Define qué datos usa, qué no debe hacer y cómo puedo pausarla.",
      ],
      reto: {
        titulo: "Diseña una rutina de bajo riesgo",
        tiempo: "3 min",
        pasos: [
          "Elige una tarea repetitiva informativa, como preparar un resumen semanal, sin enviar mensajes ni modificar archivos.",
          "Define desencadenante, fuentes y formato; localiza dónde revisar, pausar o eliminar la automatización antes de activarla.",
        ],
      },
      quiz: {
        pregunta: "¿Cómo conviene empezar con una automatización de Cowork?",
        opciones: [
          "Con una tarea de bajo riesgo, un alcance claro y una forma de supervisarla y pausarla",
          "Programando que envíe correos a toda la organización",
          "Sin definir qué debe hacer cuando falte información",
        ],
        correcta: 0,
        explicacion: "Un piloto acotado y supervisable permite validar la automatización antes de ampliar su alcance.",
      },
      recursos: [
        {
          titulo: "Introducción a Copilot Cowork",
          url: "https://learn.microsoft.com/en-us/copilot/cowork/get-started",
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

const ordenCurso = [
  1, 2, 4, 3, 5, 6, 7, 8, 14, 9, 10, 12, 11, 13, 15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27, 28,
];
const posicion = new Map(ordenCurso.map((id, index) => [id, index]));
plan.pildoras.sort(
  (a, b) => (posicion.get(a.id) ?? 0) - (posicion.get(b.id) ?? 0),
);

const paginaDe = (p: Pildora) =>
  plan.grupos.find((g) => g.id === p.grupo)?.pagina;

// Posición de la píldora dentro de su track, empezando en 01 en cada uno.
export function numeroEnTrack(id: number): string {
  const p = plan.pildoras.find((x) => x.id === id);
  if (!p) return "";
  const pos = plan.pildoras.filter((x) => paginaDe(x) === paginaDe(p)).indexOf(p);
  return String(pos + 1).padStart(2, "0");
}
