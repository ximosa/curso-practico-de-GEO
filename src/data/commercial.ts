export interface LeadMagnet {
  id: string;
  number: string;
  title: string;
  format: string;
  audience: string;
  contents: string[];
  conversionPath: string;
}

export interface ContentIdea {
  type: string;
  title: string;
  angle: string;
  goal: string;
}

export interface PrelaunchDay {
  day: string;
  focus: string;
  channel: string;
  message: string;
  cta: string;
}

export interface RiskItem {
  number: string;
  risk: string;
  impact: string;
  mitigation: string;
}

export interface OfficialSource {
  entity: string;
  topic: string;
  url: string;
  statusNote: string;
  reviewCycle: string;
}

export const leadMagnets: LeadMagnet[] = [
  {
    id: 'lm-1',
    number: '01',
    title: 'Checklist de 10 minutos: comprueba si tu empresa aparece en ChatGPT y Google IA',
    format: 'PDF interactivo de 2 páginas + mini hoja',
    audience: 'Autónomos y dueños de negocios locales que nunca se han buscado en asistentes de IA.',
    contents: [
      'Las 5 preguntas sin nombre de marca que debes probar hoy mismo.',
      'Cómo abrir ventana limpia para no falsear el resultado con tu historial.',
      'Tabla de semáforo rápida: presencia, exactitud de datos y competidores que sí salen.',
    ],
    conversionPath:
      'Al terminar la comprobación, muchos empresarios descubren datos incompletos o ausencia total. El correo de seguimiento muestra el primer ajuste de portada y enlaza a la página de venta o webinar gratuito.',
  },
  {
    id: 'lm-2',
    number: '02',
    title: 'Auditoría básica de claridad web y Google Business Profile para pymes',
    format: 'Plantilla editable + vídeo breve de 7 min',
    audience: 'Empresas que ya tienen web pero sienten que no generan consultas ni visibilidad local.',
    contents: [
      'La prueba del logotipo tapado (los 5 datos mínimos de claridad empresarial).',
      '6 comprobaciones esenciales en Google Business Profile.',
      'Aviso práctico sobre errores comunes en robots.txt y cartas/tarifas en PDF.',
    ],
    conversionPath:
      'Demuestra rigor técnico sin humo. Invita a pasar de una auditoría rápida al Plan de 30 días completo del curso (o a la modalidad premium si prefieren revisión de Webgae).',
  },
  {
    id: 'lm-3',
    number: '03',
    title: 'Guía rápida: cómo preparar una página de servicio para los buscadores de IA',
    format: 'Guía práctica con ejemplo antes/después',
    audience: 'Responsables de marketing de microempresas y despachos profesionales que redactan sus propios textos.',
    contents: [
      'Esqueleto de 7 bloques para dejar de escribir eslóganes vacíos.',
      'Ejemplo real antes/después adaptado a una pyme de servicios.',
      '2 prompts listos para copiar y pegar para detectar frases vagas.',
    ],
    conversionPath:
      'El usuario ve el valor tangible de la Plantilla de página citable en una sola página y percibe el ahorro de tiempo de acceder a los 7 módulos y la biblioteca completa de prompts.',
  },
];

export const seoArticles: ContentIdea[] = [
  {
    type: 'Artículo SEO 01',
    title: 'Cómo saber si tu empresa aparece en ChatGPT, Gemini y Perplexity (guía práctica para pymes)',
    angle: 'Sin tecnicismos, con pasos reproducibles y criterios realistas (sin prometer posiciones).',
    goal: 'Captar tráfico informacional de dueños de negocio y redirigir a la Checklist gratuita.',
  },
  {
    type: 'Artículo SEO 02',
    title: 'GEO vs. SEO tradicional: qué cambia para una pyme española y qué sigue funcionando igual',
    angle: 'Basado en documentación oficial de Google Search Central y actualizaciones 2026 sobre FAQPage.',
    goal: 'Posicionar a Webgae como fuente seria y alejada de vendehúmos.',
  },
  {
    type: 'Artículo SEO 03',
    title: 'Qué es una página citable y cómo reescribir tu página de servicios en una tarde',
    angle: 'Ejemplo real antes/después aplicado a clínica, restaurante o asesoría.',
    goal: 'Atraer leads hacia la guía de página citable y la modalidad estándar del curso.',
  },
];

export const shortVideos: ContentIdea[] = [
  {
    type: 'Vídeo corto 01 (60 s)',
    title: 'La prueba del logotipo tapado en tu propia web',
    angle: 'Mostrar en pantalla una portada vaga vs. una clara con ciudad, servicio y público.',
    goal: 'Alcance orgánico en YouTube Shorts / LinkedIn / Reels.',
  },
  {
    type: 'Vídeo corto 02 (60 s)',
    title: 'El error de subir tu carta o tarifas solo en PDF o foto',
    angle: 'Ejemplo visual de por qué un buscador y una IA necesitan texto HTML legible.',
    goal: 'Conectar con hostelería, clínicas y comercios locales.',
  },
  {
    type: 'Vídeo corto 03 (75 s)',
    title: 'Por qué bloquear bots de IA sin saber puede borrarte de ChatGPT Search',
    angle: 'Explicación llana de la diferencia entre OAI-SearchBot (búsqueda) y GPTBot (entrenamiento).',
    goal: 'Generar interés por el curso práctico y el checklist de acceso técnico.',
  },
];

export const socialPosts: ContentIdea[] = [
  {
    type: 'LinkedIn / Facebook 01',
    title: 'Lo que Google confirmó (y lo que muchos vendedores de humo siguen prometiendo)',
    angle: 'Post honesto explicando por qué no hay trucos secretos ni resultados garantizados en IA.',
    goal: 'Autoridad, compartidos y comentarios de otros empresarios.',
  },
  {
    type: 'LinkedIn / Facebook 02',
    title: '3 preguntas que un paciente o cliente real hace a ChatGPT antes de llamarte',
    angle: 'Ejemplos concretos de Valencia, Sevilla y Bilbao para que el lector pruebe su sector.',
    goal: 'Generar interacción en comentarios y enviar la Checklist por mensaje/enlace.',
  },
  {
    type: 'LinkedIn / Facebook 03',
    title: 'Cómo saber en GA4 si te están llegando visitas desde ChatGPT o Perplexity',
    angle: 'Resumen directo sobre el hueco de Perplexity y el uso de Custom Channel Group.',
    goal: 'Demostrar utilidad inmediata y llevar visitas a la página del curso.',
  },
];

export const webinarOutline = {
  title: 'Webinar gratuito (45 min): Cómo preparar tu pyme para las búsquedas en ChatGPT y Google IA sin programar',
  sections: [
    'Min 0–10: Cómo está cambiando la búsqueda local en España (pruebas reales en directo en 3 sectores).',
    'Min 10–20: Los 3 fallos más frecuentes que impiden que una IA entienda o confíe en una pyme.',
    'Min 20–32: Demostración práctica: reescribiendo 1 bloque de portada y revisando Google Business Profile.',
    'Min 32–40: Qué puedes esperar en 30 días (y qué nadie puede garantizarte).',
    'Min 40–45: Presentación de la ronda de lanzamiento del curso práctico de Webgae y turno de preguntas.',
  ],
};

export const prelaunchDays: PrelaunchDay[] = [
  {
    day: 'Día 1',
    focus: 'Anuncio del problema real',
    channel: 'LinkedIn, newsletter Webgae y lista de clientes',
    message:
      'Explicar el experimento real: buscamos 10 pymes españolas en ChatGPT y Google IA. Muchas no salen o aparecen con datos antiguos. ¿Quieres saber cómo sale la tuya?',
    cta: 'Responder «QUIERO» o apuntarse a la lista prioritaria.',
  },
  {
    day: 'Día 2',
    focus: 'Prueba visual sin humo',
    channel: 'LinkedIn + vídeo corto (60 s)',
    message:
      'Comparativa en pantalla de dos negocios del mismo sector: uno con textos vagos y otro con datos claros, preguntas reales y Google Business Profile al día.',
    cta: 'Descargar la Checklist gratuita de 10 minutos.',
  },
  {
    day: 'Día 3',
    focus: 'Transparencia sobre lo que NO funciona',
    channel: 'Correo a interesados + LinkedIn',
    message:
      'Desmontar 3 mitos habituales: «Schema garantiza salir en IA», «necesitas un archivo secreto» y «el SEO tradicional ha muerto». Explicar qué sí está documentado en 2026.',
    cta: 'Responder qué duda te gustaría resolver en el curso.',
  },
  {
    day: 'Día 4',
    focus: 'Apertura de encuesta / diagnóstico rápido',
    channel: 'Email segmentado + WhatsApp a contactos cercanos',
    message:
      'Pregunta directa a clientes actuales de Webgae y suscriptores: ¿tienes web propia?, ¿qué te cuesta más (claridad, reseñas o medir)?',
    cta: 'Completar micro-encuesta de 30 segundos para prioridad beta.',
  },
  {
    day: 'Día 5',
    focus: 'Presentación del grupo beta (15 plazas)',
    channel: 'Página de ventas + email a lista prioritaria',
    message:
      'Presentar los 7 módulos, el Plan de 30 días y la oferta de lanzamiento (197 € pago único) exclusiva para 15 alumnos beta antes del precio estándar (297 €).',
    cta: 'Reservar plaza de lanzamiento (con garantía de 14 días).',
  },
  {
    day: 'Día 6',
    focus: 'Resolución de objeciones',
    channel: 'Email + post breve de preguntas frecuentes',
    message:
      'Responder las dudas reales recibidas en el Día 4 y 5: «no sé programar», «no tengo tiempo», «¿y si no tengo web?» y frontera realista de resultados.',
    cta: 'Últimas plazas beta con acceso a feedback directo.',
  },
  {
    day: 'Día 7',
    focus: 'Cierre de preventa y validación',
    channel: 'Email de recordatorio + LinkedIn',
    message:
      'Cierre del precio de lanzamiento de 197 € a las 23:59. Confirmar calendario de entrega progresiva de módulos y próximas entrevistas con los alumnos beta.',
    cta: 'Inscribirse antes del cambio a modalidad estándar.',
  },
];

export const betaProgram = {
  recommendedSeats: '10–15 alumnos beta (máximo 15 para atender bien el feedback).',
  betaPrice: '197 € pago único (100 € menos que la modalidad estándar de 297 €).',
  perks: [
    'Acceso anticipado a cada módulo a medida que se graba y a todas las plantillas finales.',
    '1 revisión rápida en texto de su página de servicio principal por el equipo de Webgae.',
    'Actualizaciones gratuitas durante 12 meses y mención opcional como caso práctico real (con permiso).',
  ],
  askedInReturn: [
    'Aplicar al menos los módulos 1, 3 y 5 en su empresa real durante 30 días.',
    'Participar en una breve entrevista de 15 minutos o formulario de feedback honesto.',
    'Autorizar (si están satisfechos) un testimonio atribuible con nombre, cargo y aprendizaje real.',
  ],
};

export const betaQuestions: string[] = [
  '¿Qué buscaste o te pasó exactamente para decidir que necesitabas mejorar tu visibilidad en IA ahora mismo?',
  'Antes de apuntarte, ¿qué duda o miedo estuvo a punto de frenarte a la hora de comprar el curso?',
  'Al probar tu empresa en ChatGPT, Gemini o Google, ¿qué resultado o error te sorprendió más?',
  '¿En qué paso concreto (técnico, redacción, reseñas o medición) sentiste que te faltaba tiempo o guía más simple?',
  'Si tuvieras que explicar a otro empresario qué te llevaste realmente en las dos primeras semanas, ¿qué destacarías?',
];

export const risks: RiskItem[] = [
  {
    number: '01',
    risk: 'Cambios frecuentes en los asistentes de IA',
    impact: 'Las capturas de interfaz o nombres de informes pueden quedar obsoletos en pocos meses.',
    mitigation:
      'Separar los vídeos de principios duraderos (claridad, entidad, contenido citable, reputación) de anexos cortos de pantalla de 2–4 minutos fáciles de regrabar cada trimestre, con fecha visible de revisión.',
  },
  {
    number: '02',
    risk: 'Empresas que todavía no tienen página web',
    impact: 'Bloqueo temprano en los módulos técnicos (2 a 5) y sensación de que el curso no es para ellas.',
    mitigation:
      'Incluir una «Ruta sin web / web mínima» enfocada en Google Business Profile, reseñas auténticas, directorios locales y la estructura de una primera página básica antes de escalar.',
  },
  {
    number: '03',
    risk: 'Dificultad para medir la visibilidad real',
    impact: 'Sensación de avanzar a ciegas por pérdida de referrers en apps móviles y ausencia de panel único.',
    mitigation:
      'Combinar 3 fuentes complementarias: informes de primera parte (GSC generativo y Bing AI Performance), Custom Channel Group en GA4 y la pregunta cualitativa «¿Cómo nos conociste?» en contacto.',
  },
  {
    number: '04',
    risk: 'Expectativas poco realistas de los alumnos',
    impact: 'Frustración o abandono temprano si esperan salir primeros en ChatGPT en pocos días.',
    mitigation:
      'Separar explícitamente en la portada del curso y en el Módulo 1 qué acciones dependen del alumno y qué resultados dependen de plataformas externas; nunca prometer apariciones garantizadas.',
  },
  {
    number: '05',
    risk: 'Falta de implementación tras consumir los vídeos',
    impact: 'El alumno entiende la teoría pero no ejecuta ningún cambio real en su empresa.',
    mitigation:
      'Estructurar cada módulo en torno a 1 único entregable práctico (no exámenes), un Plan de 30 días de 30–60 min/día y herramientas interactivas listas para rellenar y exportar en /recursos.',
  },
];

export const officialSources: OfficialSource[] = [
  {
    entity: 'Google Search Central',
    topic: 'Funciones de IA (AI Overviews / AI Mode), indexación y datos estructurados',
    url: 'https://developers.google.com/search/docs',
    statusNote: 'Confirma que las funciones de IA se apoyan en sistemas core de calidad y que no se necesitan archivos especiales ni Schema mágico.',
    reviewCycle: 'Trimestral',
  },
  {
    entity: 'Google Search Console',
    topic: 'Informe de rendimiento generativo y control Search generative AI',
    url: 'https://search.google.com/search-console/about',
    statusNote: 'Incluye clics, impresiones, CTR, grupos de consultas en Insights e inclusión/exclusión separada de Google-Extended.',
    reviewCycle: 'Trimestral',
  },
  {
    entity: 'OpenAI (Crawlers)',
    topic: 'OAI-SearchBot, GPTBot y ChatGPT-User',
    url: 'https://platform.openai.com/docs/bots',
    statusNote: 'Permite gestionar por separado la aparición en ChatGPT Search (OAI-SearchBot) y el entrenamiento de modelos (GPTBot).',
    reviewCycle: 'Semestral',
  },
  {
    entity: 'Perplexity',
    topic: 'PerplexityBot y Perplexity-User',
    url: 'https://docs.perplexity.ai',
    statusNote: 'PerplexityBot indexa para citas y búsqueda (no entrenamiento); Perplexity-User gestiona consultas en tiempo real.',
    reviewCycle: 'Semestral',
  },
  {
    entity: 'Bing Webmaster Tools',
    topic: 'AI Performance report (citaciones y grounding queries)',
    url: 'https://www.bing.com/webmasters',
    statusNote: 'Primer panel oficial de primera parte con Total Citations, Average Cited Pages y consultas de base en el ecosistema Microsoft/Copilot.',
    reviewCycle: 'Trimestral',
  },
  {
    entity: 'Schema.org & Validadores',
    topic: 'LocalBusiness, tipos sectoriales y retirada de FAQ rich results (2026)',
    url: 'https://validator.schema.org',
    statusNote: 'En mayo–agosto de 2026 Google retiró los resultados enriquecidos de FAQ; LocalBusiness sigue vigente. Usar validator.schema.org para sintaxis completa.',
    reviewCycle: 'Semestral',
  },
  {
    entity: 'Google Business Profile',
    topic: 'Gestión de presencia local, categorías, horarios y reseñas',
    url: 'https://support.google.com/business',
    statusNote: 'Base de identidad local imprescindible para comercios, clínicas, hostelería y despachos.',
    reviewCycle: 'Semestral',
  },
  {
    entity: 'Google Analytics 4',
    topic: 'Canal nativo AI Assistant y Custom Channel Groups',
    url: 'https://support.google.com/analytics',
    statusNote: 'El canal nativo puede omitir Perplexity y tráfico sin referrer en apps móviles; se complementa con Regex personalizado.',
    reviewCycle: 'Semestral',
  },
];
