export interface Lesson {
  id: string;
  number: string;
  title: string;
  durationMin: number;
  summary: string;
  scriptHook: string;
  scriptPoints: string[];
  screenDemo: string;
  commonMistake: string;
  closingAction: string;
  tools: string[];
  /** Optional embed URL (e.g. YouTube nocookie embed) when a recorded video is ready */
  videoUrl?: string;
}

export interface ModuleTool {
  name: string;
  cost: string;
  purpose: string;
  note?: string;
}

export interface CourseModule {
  slug: string;
  number: string;
  shortTitle: string;
  title: string;
  objective: string;
  durationMin: number;
  deliverable: string;
  smeExample: {
    business: string;
    detail: string;
  };
  tools: ModuleTool[];
  exercise: {
    title: string;
    estimatedTime: string;
    steps: string[];
  };
  lessons: Lesson[];
  updateCadence: string;
}

export interface BusinessProfile {
  id: string;
  title: string;
  city: string;
  sector: string;
  imageKey: 'dental' | 'restaurant' | 'advisory';
  imageAlt: string;
  currentAcquisition: string;
  aiQuestions: string[];
  neededInfo: string[];
  currentProblems: string[];
  missedOpportunities: string;
  courseChanges: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const courseStats = [
  { label: 'Módulos progresivos', value: '7' },
  { label: 'Lecciones en vídeo', value: '27' },
  { label: 'Duración total grabada', value: '5 h 15 min' },
  { label: 'Plan de aplicación', value: '30 días' },
];

export const businessProfiles: BusinessProfile[] = [
  {
    id: 'clinica-dental',
    title: 'Clínica dental en Valencia',
    city: 'Ruzafa / Ensanche, Valencia',
    sector: 'Salud y clínicas privadas',
    imageKey: 'dental',
    imageAlt: 'Recepción luminosa de una clínica dental moderna en Valencia con piedra clara y listones de roble',
    currentAcquisition:
      'Recomendaciones de pacientes, ficha de Google Business Profile, campañas puntuales de Google Ads en implantes u ortodoncia y visitas orgánicas generales.',
    aiQuestions: [
      '«Clínica dental en Ruzafa Valencia especializada en implantes y opciones de financiación.»',
      '«¿Cuánto suele costar una ortodoncia invisible en Valencia y qué clínicas tienen mejores valoraciones reales?»',
      '«Dentista en Valencia que atienda urgencias un sábado por la mañana.»',
    ],
    neededInfo: [
      'Especialidades detalladas y qué incluye cada tratamiento.',
      'Equipo médico colegiado (nombre, titulación, experiencia verificable).',
      'Dirección exacta, barrios cercanos, horarios reales y urgencias.',
      'Mutuas o condiciones de financiación y criterios orientativos de precio.',
    ],
    currentProblems: [
      'Páginas de tratamiento con textos genéricos repetidos de plantillas.',
      'Ausencia de perfiles reales de los odontólogos que avalen la información clínica.',
      'Horarios distintos entre la web, Google Business Profile y directorios médicos.',
      'Reseñas sin responder o muy breves que no mencionan el tratamiento.',
    ],
    missedOpportunities:
      'Pierde consultas comparativas de pacientes que investigan en ChatGPT, Gemini o Google AI Overviews antes de pedir primera cita, cediendo ese espacio a aseguradoras y comparadores.',
    courseChanges: [
      'Publicar páginas citables para implantes y ortodoncia con FAQs clínicas reales.',
      'Configurar marcado Dentist y perfiles de doctores coherentes con su ficha local.',
      'Unificar horarios, dirección y teléfono (NAP) en todas las fuentes.',
      'Activar un protocolo sencillo y ético para solicitar reseñas detalladas.',
    ],
  },
  {
    id: 'restaurante-sevilla',
    title: 'Restaurante en Sevilla',
    city: 'Triana / Centro, Sevilla',
    sector: 'Hostelería y restauración',
    imageKey: 'restaurant',
    imageAlt: 'Terraza contemporánea de restaurante en Sevilla al atardecer con mesas de lino y olivos',
    currentAcquisition:
      'Paso a pie, publicaciones en Instagram, reseñas en Google y plataformas de reservas como TheFork pagando comisión por comensal.',
    aiQuestions: [
      '«Restaurante en Triana Sevilla con terraza tranquila para cenar en pareja por 35–45 € por persona.»',
      '«Dónde comer tapas sin gluten en el centro de Sevilla cerca de la Catedral.»',
      '«Restaurantes en Sevilla para comida de grupo de 15 personas con menú cerrado.»',
    ],
    neededInfo: [
      'Tipo de cocina, platos insignia y ticket medio real.',
      'Carta en texto HTML legible (no únicamente PDF escaneado o foto en Instagram).',
      'Alérgenos explícitos, opciones sin gluten, vegetarianas o veganas.',
      'Disponibilidad de terraza, salones para grupos, horario de cocina y enlace de reserva directa.',
    ],
    currentProblems: [
      'La carta está colgada solo en imagen o PDF difícil de leer por buscadores.',
      'Sin página dedicada a menús de grupo, celebraciones o alérgenos.',
      'Contradicciones de horario en festivos o cierres por descanso.',
      'Ausencia de enlace claro a reserva directa frente a portales con comisión.',
    ],
    missedOpportunities:
      'Desaprovecha búsquedas hiperespecíficas de turistas y locales (alergias, presupuesto, terraza, grupos) que podrían entrar por reserva directa sin pagar comisión.',
    courseChanges: [
      'Convertir la carta principal y alérgenos a texto HTML estructurado y claro.',
      'Crear una página citable para comidas de grupo y eventos privados.',
      'Completar atributos, fotos y enlace de reserva directa en Google Business Profile.',
      'Coordinar menciones reales en guías gastronómicas locales y prensa de barrio.',
    ],
  },
  {
    id: 'gestoria-bilbao',
    title: 'Gestoría y asesoría en Bilbao',
    city: 'Abando, Bilbao (Bizkaia)',
    sector: 'Despachos y servicios B2B',
    imageKey: 'advisory',
    imageAlt: 'Sala de reuniones luminosa de una asesoría empresarial en Bilbao frente a la ría',
    currentAcquisition:
      'Boca a boca empresarial, derivaciones de abogados o bancos y una web corporativa antigua con pocas consultas entrantes.',
    aiQuestions: [
      '«Asesoría fiscal en Bilbao con experiencia en TicketBAI y autónomos de servicios digitales.»',
      '«¿Qué cuesta al mes una gestoría para una SL con 3 trabajadores en Bizkaia?»',
      '«Diferencias entre darse de alta como autónomo por cuenta propia o con asesoría en el País Vasco.»',
    ],
    neededInfo: [
      'Especialización normativa territorial (Hacienda Foral de Bizkaia, TicketBAI, Batuz).',
      'Servicios desglosados según perfil (autónomos, pymes, pymes industriales, startups).',
      'Rango orientativo de honorarios o qué determina el presupuesto.',
      'Modalidad presencial/online, equipo titular y guías actualizadas con fuentes oficiales.',
    ],
    currentProblems: [
      'Textos vacíos como «ofrecemos soluciones integrales a medida» sin decir territorio ni especialidad.',
      'Cero contenido práctico que responda las dudas previas a contratar.',
      'No diferencia la normativa foral frente a la estatal en su web.',
      'Sin seguimiento en Google Search Console, Bing Webmaster Tools ni GA4.',
    ],
    missedOpportunities:
      'Deja sin cubrir preguntas fiscales de altísima intención que autónomos y gerentes consultan en ChatGPT o Perplexity antes de solicitar presupuesto.',
    courseChanges: [
      'Reescribir las páginas de servicios indicando territorio, normativa y cliente ideal.',
      'Publicar 2 guías prácticas basadas en consultas reales con fecha de revisión.',
      'Implementar marcado AccountingService y coherencia de datos en directorios.',
      'Medir consultas de IA y tráfico referido mes a mes desde GA4, GSC y Bing.',
    ],
  },
];

export const modules: CourseModule[] = [
  {
    slug: 'modulo-1',
    number: '01',
    shortTitle: 'Diagnóstico GEO',
    title: 'Descubre si la IA conoce y recomienda tu empresa hoy',
    objective:
      'Entender qué es GEO (y su relación con SEO y AEO), comprender cómo generan respuestas los asistentes y registrar la línea base real de visibilidad de tu empresa.',
    durationMin: 46,
    deliverable: 'Cuaderno GEO v1 con 15 consultas evaluadas en 4 plataformas y 3 hallazgos prioritarios.',
    smeExample: {
      business: 'Clínica dental en Valencia',
      detail:
        'Comparativa real en ChatGPT, Gemini, Perplexity y Google AI Overviews mostrando cómo cambia la respuesta entre una consulta genérica y otra filtrada por barrio y necesidad.',
    },
    tools: [
      { name: 'ChatGPT', cost: 'Gratis (con límites)', purpose: 'Pruebas de visibilidad y exactitud en ChatGPT Search.' },
      { name: 'Gemini', cost: 'Gratis (con límites)', purpose: 'Comprobación de presencia y fuentes en el ecosistema Google.' },
      { name: 'Perplexity', cost: 'Gratis (con límites)', purpose: 'Verificación de enlaces citados y fuentes comparativas.' },
      { name: 'Google Search (incógnito)', cost: 'Gratis', purpose: 'Observación de AI Overviews y resultados locales sin historial.' },
      { name: 'Cuaderno GEO (Sheets / CSV)', cost: 'Gratis', purpose: 'Registro estructurado de la línea base mensual.' },
    ],
    exercise: {
      title: 'Auditoría base de 15 consultas en 4 plataformas',
      estimatedTime: '45–60 min',
      steps: [
        'Redacta 15 preguntas sin incluir el nombre de tu marca: 5 de servicio + ciudad, 5 de duda/precio y 5 comparativas o con condición específica.',
        'Ejecuta al menos las 10 primeras en ChatGPT, Gemini, Perplexity y Google (ventana privada o sesión limpia).',
        'Anota en el Cuaderno GEO si apareces, si los datos son correctos y qué competidores o directorios salen citados.',
        'Haz 2 búsquedas con el nombre exacto de tu empresa para detectar errores factuales (horarios, servicios, dirección).',
      ],
    },
    updateCadence: 'Trimestral (interfaces de asistentes y AI Overviews).',
    lessons: [
      {
        id: 'm1-l1',
        number: '1.1',
        title: 'SEO, AEO y GEO sin humo: qué cambia y qué sigue siendo igual',
        durationMin: 11,
        summary: 'Diferencias prácticas entre los tres conceptos, la base común documentada por Google y cómo detectar promesas engañosas.',
        scriptHook:
          'Si alguien te promete colocarte el primero en ChatGPT la semana que viene mediante un truco secreto, cierra esa pestaña. Vamos a ver qué cambia de verdad y qué sigue funcionando exactamente igual.',
        scriptPoints: [
          'Definición llana: SEO (aparecer en enlaces), AEO (responder preguntas concretas) y GEO (ser fuente comprensible y verificable en respuestas generativas).',
          'Por qué no son mundos opuestos: la documentación oficial de Google Search Central confirma que AI Overviews y AI Mode se apoyan en los mismos sistemas de calidad, indexación y Knowledge Graph.',
          'Qué promete este curso (controlar tu web, claridad, datos y reputación) y qué no promete (garantizar posiciones o menciones externas).',
        ],
        screenDemo: 'Tabla comparativa en pantalla: una búsqueda clásica en Google frente a una respuesta generativa en Perplexity y Google AI Overviews para «gestoría Bilbao autónomos».',
        commonMistake: 'Pensar que el GEO sustituye al SEO básico o que basta con añadir una frase rara en la web para salir recomendado.',
        closingAction: 'Anota las 3 dudas principales que crees que tus clientes buscan antes de llamarte.',
        tools: ['Google Search', 'Presentación Webgae'],
      },
      {
        id: 'm1-l2',
        number: '1.2',
        title: 'Cómo responden ChatGPT, Gemini, Perplexity y Google AI Overviews',
        durationMin: 13,
        summary: 'Explicación visual y sencilla de la búsqueda en tiempo real (RAG), el desglose de subconsultas (query fan-out) y el papel de las fuentes externas.',
        scriptHook:
          'Una IA no guarda tu página web entera en la cabeza como un folleto impreso. Cuando un cliente pregunta algo local o reciente, el asistente sale a buscar fuentes y compone una respuesta.',
        scriptPoints: [
          'Diferencia entre memoria del modelo (entrenamiento pasado) y búsqueda en tiempo real con recuperación de fuentes (RAG).',
          'Qué significa «query fan-out» en Google: una pregunta compleja se divide en subpreguntas paralelas (servicio, zona, opiniones, requisitos).',
          'De dónde sacan información sobre una pyme: tu web propia, Google Business Profile, directorios sectoriales, prensa local y reseñas.',
        ],
        screenDemo: 'Esquema visual en 3 pasos mostrando una consulta en Perplexity con las fuentes numeradas al lado derecho.',
        commonMistake: 'Creer que solo cuenta lo que dices de ti mismo en tu web, ignorando lo que dicen terceros y directorios.',
        closingAction: 'Identifica qué 3 fuentes externas hablan hoy de tu empresa en Internet.',
        tools: ['Perplexity', 'ChatGPT', 'Gemini'],
      },
      {
        id: 'm1-l3',
        number: '1.3',
        title: 'Cómo probar si tu pyme aparece (y qué consultas usar)',
        durationMin: 12,
        summary: 'Método reproducible para elegir 15 consultas realistas de negocio sin sesgo de marca y ejecutar la primera comprobación.',
        scriptHook:
          'El error más común al probar ChatGPT es escribir el nombre de tu propia empresa. Nadie que no te conozca busca así.',
        scriptPoints: [
          'Los 3 bloques de consultas: servicio + ciudad/barrio, dudas previas (precio, plazos, requisitos) y filtros de decisión (urgencias, sin gluten, TicketBAI).',
          'Por qué abrir una ventana privada o nuevo chat sin memoria activa al hacer la auditoría.',
          'Cómo comprobar también las búsquedas de marca para detectar información antigua o inventada (alucinaciones).',
        ],
        screenDemo: 'Demostración en vivo ejecutando 3 consultas reales para una clínica dental en Valencia en ChatGPT y Perplexity.',
        commonMistake: 'Usar palabras clave robóticas («clínica dental Valencia barata») en vez de preguntas naturales como habla un cliente real.',
        closingAction: 'Escribe tus 15 consultas en la primera columna del Cuaderno GEO.',
        tools: ['ChatGPT', 'Gemini', 'Perplexity', 'Google Search'],
      },
      {
        id: 'm1-l4',
        number: '1.4',
        title: 'Por qué las respuestas cambian y cómo registrar tu línea base',
        durationMin: 10,
        summary: 'Entender la variabilidad normal de los modelos generativos y aprender a documentar resultados sin sacar conclusiones precipitadas.',
        scriptHook:
          'Si hoy sales recomendado y mañana sales tercero, no significa que hayas roto nada. Las respuestas generativas no son un listado estático.',
        scriptPoints: [
          'Factores de variación: ubicación aproximada, historial previo, fecha, modelo activo y fuentes recuperadas en ese instante.',
          'Diferencia entre mención de marca (aparece el nombre) y citación con enlace (el usuario puede hacer clic hacia tu web).',
          'Cómo rellenar las columnas de línea base del Cuaderno GEO: fecha, plataforma, aparición, exactitud (1–3 o correcto/error) y competidores citados.',
        ],
        screenDemo: 'Relleno en directo de 4 filas del Cuaderno de seguimiento GEO en el campus de Webgae.',
        commonMistake: 'Celebrar o entrar en pánico por una única captura de pantalla aislada.',
        closingAction: 'Completa el ejercicio del módulo y señala tus 3 prioridades para los próximos 30 días.',
        tools: ['Cuaderno GEO'],
      },
    ],
  },
  {
    slug: 'modulo-2',
    number: '02',
    shortTitle: 'Acceso técnico',
    title: 'Abre la puerta a los buscadores de IA sin romper tu web',
    objective:
      'Verificar que tu web sea rastreable e indexable y revisar de forma informada el acceso de rastreadores de búsqueda frente a los de entrenamiento.',
    durationMin: 43,
    deliverable: 'Checklist técnica de acceso IA y nota lista para enviar al desarrollador o agencia si se requiere ajuste.',
    smeExample: {
      business: 'Restaurante en Sevilla',
      detail:
        'Caso típico de web bonita cuya carta solo estaba en imágenes JPG y que mantenía una regla antigua de bloqueo en robots.txt tras un rediseño.',
    },
    tools: [
      { name: 'Google Search Console', cost: 'Gratis', purpose: 'Estado de indexación y control oficial Search generative AI.' },
      { name: 'Bing Webmaster Tools', cost: 'Gratis', purpose: 'Indexación en Bing y acceso al AI Performance report.' },
      { name: 'Archivo robots.txt', cost: 'Gratis', purpose: 'Revisión de permisos de rastreo para OAI-SearchBot y PerplexityBot.' },
    ],
    exercise: {
      title: 'Revisión de permisos y consolas oficiales',
      estimatedTime: '30–40 min',
      steps: [
        'Abre tudominio.com/robots.txt en el navegador y comprueba si existe algún «Disallow: /» accidental o bloqueos a bots de búsqueda.',
        'En Google Search Console, revisa Cobertura/Páginas y comprueba que tus servicios principales aparecen como indexados.',
        'Verifica tu configuración en Settings → Search generative AI dentro de Search Console.',
        'Crea tu cuenta en Bing Webmaster Tools e importa tu web directamente desde Google Search Console.',
      ],
    },
    updateCadence: 'Trimestral (consolas GSC/Bing) y semestral (user-agents).',
    lessons: [
      {
        id: 'm2-l1',
        number: '2.1',
        title: 'Rastreo e indexación básica: lo primero que revisa Google y Bing',
        durationMin: 10,
        summary: 'Cómo comprobar en 5 minutos que tus páginas de servicio existen para los buscadores y no están atrapadas en imágenes o PDFs.',
        scriptHook:
          'Antes de hablar de inteligencia artificial, asegurémonos de que los buscadores pueden leer tu escaparate digital.',
        scriptPoints: [
          'Comprobación rápida con site:tudominio.com en Google y revisión en el informe de páginas de Search Console.',
          'Bloqueos frecuentes en pymes: etiquetas noindex heredadas de la web en pruebas, páginas huérfanas, errores 404 en servicios clave.',
          'Por qué el texto metido dentro de imágenes (cartas, flyers, tarifas) dificulta la lectura automática y conviene pasarlo a texto HTML real.',
        ],
        screenDemo: 'Inspección de URL en Google Search Console y comprobación de una carta en PDF frente a una página HTML.',
        commonMistake: 'Publicar un servicio nuevo y olvidarse de enlazarlo desde el menú o comprobar su indexación.',
        closingAction: 'Anota las URLs de tus 5 páginas más importantes y confirma si están indexadas.',
        tools: ['Google Search Console', 'Google Search'],
      },
      {
        id: 'm2-l2',
        number: '2.2',
        title: 'Rastreadores de búsqueda vs. entrenamiento en robots.txt',
        durationMin: 12,
        summary: 'Qué hace cada bot oficial (OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, Perplexity-User, Google-Extended) y cómo gestionarlo con criterio.',
        scriptHook:
          'Muchos negocios bloquean por miedo todo lo que lleva la palabra «IA»… y sin darse cuenta se borran de ChatGPT Search y Perplexity.',
        scriptPoints: [
          'OpenAI: diferencia documentada entre OAI-SearchBot (aparecer en búsqueda/citas), GPTBot (entrenamiento) y ChatGPT-User (consulta puntual).',
          'Perplexity: PerplexityBot (indexación de búsqueda, no entrenamiento) frente a Perplexity-User (búsqueda directa del usuario).',
          'Google: Google-Extended controla uso para entrenamiento de Gemini, no la presencia en AI Overviews.',
          'Ejemplo de bloque limpio en robots.txt si quieres permitir búsqueda pero restringir entrenamiento.',
        ],
        screenDemo: 'Lectura guiada de un archivo robots.txt real y plantilla de correo para pedir el ajuste a tu proveedor web.',
        commonMistake: 'Bloquear OAI-SearchBot o PerplexityBot creyendo que solo se está bloqueando el entrenamiento del modelo.',
        closingAction: 'Decide tu política (permitir búsqueda) y comprueba que ningún cortafuegos/WAF esté frenando estos bots.',
        tools: ['Navegador web', 'robots.txt'],
      },
      {
        id: 'm2-l3',
        number: '2.3',
        title: 'El panel de Google Search Console para IA generativa',
        durationMin: 11,
        summary: 'Revisión del control Search generative AI en Search Console y desmitificación de archivos «mágicos» para IA.',
        scriptHook:
          'En 2026 ya no necesitas adivinar cómo gestionar tu presencia en las respuestas de IA de Google: el control vive dentro de Search Console.',
        scriptPoints: [
          'Dónde encontrar Settings → Search generative AI (opciones Incluir / Excluir) y confirmación oficial de que excluir no penaliza los enlaces azules.',
          'Por qué Google Search Central indica que no se requieren archivos especiales ni formatos alternativos para aparecer en AI Overviews o AI Mode.',
          'Revisión rápida del sitemap XML actualizado.',
        ],
        screenDemo: 'Recorrido por el menú de Ajustes de Google Search Console y envío/verificación del sitemap.',
        commonMistake: 'Confundir Google-Extended con el ajuste Search generative AI o pagar por generar supuestos archivos secretos de posicionamiento IA.',
        closingAction: 'Confirma que tu propiedad está incluida en Search generative AI y que tu sitemap no tiene errores.',
        tools: ['Google Search Console'],
      },
      {
        id: 'm2-l4',
        number: '2.4',
        title: 'Alta y verificación en Bing Webmaster Tools (y por qué importa tanto)',
        durationMin: 10,
        summary: 'Importación en dos clics desde Search Console y presentación del informe oficial AI Performance report de Microsoft.',
        scriptHook:
          'Casi ninguna pyme en España entra en Bing Webmaster Tools, y hoy ofrece el único panel de primera parte que muestra qué consultas provocan citas en IA.',
        scriptPoints: [
          'Por qué Bing es relevante: alimenta Copilot y sirve de referencia temática en el ecosistema de búsqueda generativa.',
          'Paso a paso para importar propiedades verificadas desde Google Search Console sin tocar DNS.',
          'Primer vistazo al AI Performance report (Total Citations, páginas citadas y grounding queries).',
        ],
        screenDemo: 'Importación real de una propiedad y vista guiada de los apartados de Bing Webmaster Tools.',
        commonMistake: 'Ignorar Bing asumiendo que «en España todo el mundo usa solo Google».',
        closingAction: 'Deja tu web verificada en Bing para que empiece a recopilar datos desde hoy.',
        tools: ['Bing Webmaster Tools'],
      },
    ],
  },
  {
    slug: 'modulo-3',
    number: '03',
    shortTitle: 'Arquitectura web',
    title: 'Ordena tu web para que cualquier IA entienda qué vendes y dónde',
    objective:
      'Reestructurar la información clave de la web (inicio, servicios, ámbito local, equipo y preguntas frecuentes) con lenguaje directo y verificable.',
    durationMin: 49,
    deliverable: 'Mapa de arquitectura web simplificado + borrador reestructurado de la página de inicio y servicio principal.',
    smeExample: {
      business: 'Gestoría en Bilbao',
      detail:
        'Reescritura del encabezado principal: de «Soluciones integrales 360° para tu negocio» a «Asesoría fiscal, laboral y contable para pymes y autónomos en Bilbao y Bizkaia (especialistas en TicketBAI)».',
    },
    tools: [
      { name: 'Tu gestor web (WordPress u otro)', cost: 'Incluido en tu web', purpose: 'Edición de encabezados, menús y páginas de servicio.' },
      { name: 'Google Docs / Notion', cost: 'Gratis', purpose: 'Redacción limpia del mapa de páginas y textos.' },
      { name: 'ChatGPT / Gemini', cost: 'Gratis (con límites)', purpose: 'Detectar ambigüedades con la Biblioteca de prompts.' },
    ],
    exercise: {
      title: 'Reescritura de claridad de tu web',
      estimatedTime: '45–60 min',
      steps: [
        'Reescribe el titular y primer párrafo de tu portada respondiendo: qué haces, para quién, dónde trabajas, por qué confiar y cómo contactar.',
        'Dibuja el árbol mínimo de páginas (1 página por servicio principal + 1 página de equipo/nosotros + 1 página de contacto claro).',
        'Recopila 8 preguntas reales recibidas por teléfono, correo o WhatsApp en los últimos 30 días.',
      ],
    },
    updateCadence: 'Anual (principios duraderos de usabilidad y claridad).',
    lessons: [
      {
        id: 'm3-l1',
        number: '3.1',
        title: 'Los 5 datos mínimos de claridad empresarial en tu página de inicio',
        durationMin: 13,
        summary: 'Cómo sustituir eslóganes ambiguos por información verificable que entienda un visitante en 5 segundos y un motor generativo al instante.',
        scriptHook:
          'Si tapo el logotipo de tu página de inicio y leo solo las tres primeras frases, ¿alguien sabría en qué ciudad trabajas y qué vendes?',
        scriptPoints: [
          'La fórmula de 5 datos: actividad exacta, tipo de cliente, ubicación/cobertura geográfica, elemento diferenciador comprobable y vía de contacto.',
          'Comparativa de 3 titulares malos frente a 3 buenos (clínica, restaurante, gestoría).',
          'Dónde situar horarios, teléfono y dirección visible (pie de página coherente + página de contacto).',
        ],
        screenDemo: 'Test de la «prueba del logotipo tapado» sobre la portada de una asesoría y una clínica dental.',
        commonMistake: 'Usar frases vacías («pasión por la excelencia», «soluciones innovadoras») en el único H1 de la web.',
        closingAction: 'Reescribe tu primer bloque de portada usando la regla de los 5 datos.',
        tools: ['Google Docs', 'Prompt #1 de Biblioteca'],
      },
      {
        id: 'm3-l2',
        number: '3.2',
        title: 'Cómo organizar páginas de servicios y páginas locales sin duplicar',
        durationMin: 14,
        summary: 'Cuándo crear una página propia para un servicio o una ciudad/barrio y cómo evitar textos clónicos sin valor.',
        scriptHook:
          'Una sola página llamada «Servicios» con una lista de viñetas no le da a la IA material suficiente para recomendarte en un tratamiento o trámite concreto.',
        scriptPoints: [
          'Regla de oro: un servicio relevante con demanda propia merece su propia URL dedicada.',
          'Páginas locales con sentido real (sedes, barrios atendidos o desplazamientos documentados) vs. páginas puerta idénticas cambiando solo la ciudad.',
          'Qué información específica diferencia una página local legítima (cómo llegar, aparcamiento, normativa autonómica, reseñas de esa zona).',
        ],
        screenDemo: 'Ejemplo de árbol de URLs limpio para una clínica en Valencia y una gestoría en Bizkaia.',
        commonMistake: 'Crear 20 páginas iguales cambiando solo el nombre del pueblo.',
        closingAction: 'Lista tus 3–5 servicios principales que necesitan una URL individual.',
        tools: ['Google Docs'],
      },
      {
        id: 'm3-l3',
        number: '3.3',
        title: 'Arquitectura y enlaces internos pensados para responder preguntas',
        durationMin: 12,
        summary: 'Jerarquía limpia de encabezados (H1, H2, H3), página de equipo real para reforzar E-E-A-T y enlazado interno natural.',
        scriptHook:
          'Un buen menú y unos subtítulos claros hacen que tu web se lea como un índice de libro bien hecho, no como un cajón desastre.',
        scriptPoints: [
          'Un único H1 descriptivo por página; H2 formulados con dudas o temas claros; H3 para desgloses.',
          'Por qué tu página «Sobre nosotros / Equipo» es clave para demostrar experiencia real (nombres, años, colegiación, certificaciones).',
          'Cómo enlazar desde guías o FAQs hacia tus páginas de servicio con textos descriptivos.',
        ],
        screenDemo: 'Revisión de jerarquía H1–H3 en una página de servicio de WordPress.',
        commonMistake: 'Elegir tamaños de encabezado por estética en lugar de por orden lógico.',
        closingAction: 'Añade al menos 2 enlaces internos hacia tu servicio principal desde otras páginas relevantes.',
        tools: ['Tu CMS / WordPress'],
      },
      {
        id: 'm3-l4',
        number: '3.4',
        title: 'Cómo planificar secciones de preguntas y respuestas útiles',
        durationMin: 10,
        summary: 'Extracción de dudas auténticas desde atención al cliente y ubicación estratégica dentro de las páginas de servicio.',
        scriptHook:
          'No necesitas inventarte preguntas para un blog infinito: tus clientes ya te las envían cada semana por WhatsApp y en recepción.',
        scriptPoints: [
          'Fuentes de preguntas reales: correos de presupuesto, llamadas previas, objeciones en consulta y reseñas de competidores.',
          'Cómo redactar respuestas directas (primera frase clara, 2–4 frases de contexto) evitando rodeos.',
          'Dónde situarlas: integradas al final de cada servicio (en vez de esconderlas solo en una página genérica de FAQ).',
        ],
        screenDemo: 'Ejemplo de 6 preguntas reales clasificadas para un restaurante con terraza y grupos.',
        commonMistake: 'Responder «depende, llámanos» a todo sin aportar rangos, criterios ni pasos.',
        closingAction: 'Redacta tu lista de 8 preguntas frecuentes reales con respuesta directa.',
        tools: ['Prompt #2 y #5 de Biblioteca'],
      },
    ],
  },
  {
    slug: 'modulo-4',
    number: '04',
    shortTitle: 'Datos estructurados',
    title: 'Habla el idioma de los buscadores: entidades y Schema.org sin programar',
    objective:
      'Reforzar la identidad inequívoca del negocio (entidad, NAP, sameAs) e implementar y validar datos estructurados relevantes sin escribir código complejo.',
    durationMin: 36,
    deliverable: 'Marcado LocalBusiness validado sin errores + matriz de coherencia NAP.',
    smeExample: {
      business: 'Clínica dental (Dentist) vs. Restaurante (Restaurant)',
      detail:
        'Configuración práctica comparada de subtipos específicos de Schema.org, horarios, geo-coordenadas y enlaces sameAs a perfiles verificados.',
    },
    tools: [
      { name: 'Schema.org', cost: 'Gratis', purpose: 'Consulta oficial de tipos de entidad para pymes.' },
      { name: 'Schema Markup Validator', cost: 'Gratis', purpose: 'Validación sintáctica oficial (validator.schema.org).' },
      { name: 'Rich Results Test', cost: 'Gratis', purpose: 'Validación de resultados enriquecidos vigentes en Google.' },
      { name: 'Plugin SEO (Yoast / Rank Math)', cost: 'Plan gratuito suficiente', purpose: 'Inserción básica de datos estructurados en WordPress sin código.' },
    ],
    exercise: {
      title: 'Validación de identidad y LocalBusiness',
      estimatedTime: '35–45 min',
      steps: [
        'Rellena una tabla de coherencia NAP comparando exactamente tu web, Google Business Profile, LinkedIn/Instagram y 2 directorios.',
        'Revisa con tu plugin SEO (o pide a tu desarrollador usando la plantilla) que esté activo el subtipo correcto de LocalBusiness.',
        'Pasa la URL por Rich Results Test y por validator.schema.org y corrige cualquier error crítico.',
      ],
    },
    updateCadence: 'Semestral (cambios en soporte de Google Rich Results).',
    lessons: [
      {
        id: 'm4-l1',
        number: '4.1',
        title: 'Entidades, coherencia NAP y sameAs: que todas las fuentes hablen del mismo negocio',
        durationMin: 11,
        summary: 'Cómo ayudar a buscadores y modelos a vincular sin confusión tu web, tu ficha de Google y tus perfiles oficiales.',
        scriptHook:
          'Si en Google pones «Av. del Reino de Valencia, 42» y en tu web pones «Reino Valencia 42 bajo», para una persona es lo mismo. Para una máquina puede generar dudas.',
        scriptPoints: [
          'Qué es una entidad de negocio en términos sencillos (nombre oficial, actividad, ubicación, web, perfiles asociados).',
          'Importancia de mantener idénticos Nombre, Dirección, Teléfono y Horarios (NAP) en todos los canales.',
          'Qué hace la propiedad sameAs: conectar tu web con tu LinkedIn, Instagram, ficha de colegio profesional o directorio oficial.',
        ],
        screenDemo: 'Matriz de coherencia NAP con 3 fallos típicos en pymes españolas y cómo unificarlos.',
        commonMistake: 'Cambiar de número de móvil o de dirección y olvidarse de actualizar directorios antiguos.',
        closingAction: 'Revisa y unifica tus datos NAP en web y Google Business Profile.',
        tools: ['Google Business Profile', 'Hoja de cálculo'],
      },
      {
        id: 'm4-l2',
        number: '4.2',
        title: 'Qué es Schema.org y qué tipos importan de verdad a una pyme en 2026',
        durationMin: 13,
        summary: 'Diferencias entre LocalBusiness, Service, Organization, Person y BreadcrumbList — con la actualización oficial sobre FAQPage en 2026.',
        scriptHook:
          'Schema.org no es una varita mágica para aparecer en ChatGPT, pero sí es la etiqueta de identificación más clara que puedes darle a tu negocio.',
        scriptPoints: [
          'Explicación sin código: qué son los datos estructurados JSON-LD y cómo confirman datos ya visibles en la página.',
          'Tipos útiles para pymes: LocalBusiness (y subtipos exactos como Dentist, Restaurant, AccountingService, LegalService), Service, Person y BreadcrumbList.',
          'Actualización importante 2026: entre mayo y agosto de 2026 Google retiró completamente los resultados enriquecidos de FAQ (y su soporte en Rich Results Test). FAQPage no está penalizado y puede conservarse, pero el foco real son las FAQs visibles para humanos y una entidad LocalBusiness precisa.',
        ],
        screenDemo: 'Vista de la documentación oficial de Schema.org comparando Dentist vs. Restaurant vs. AccountingService.',
        commonMistake: 'Pagar por «marcar FAQs para salir en IA» o creer que Schema.org garantiza citaciones.',
        closingAction: 'Elige el subtipo exacto de LocalBusiness que corresponde a tu negocio.',
        tools: ['Schema.org'],
      },
      {
        id: 'm4-l3',
        number: '4.3',
        title: 'Implementación y validación sin programar',
        durationMin: 12,
        summary: 'Configuración básica en plugins habituales de WordPress y comprobación paso a paso en ambos validadores oficiales.',
        scriptHook:
          'No tienes que aprender a programar JSON-LD a mano. Lo que sí necesitas saber es comprobar que el resultado no tiene errores ni datos inventados.',
        scriptPoints: [
          'Configuración de datos de organización/negocio local en plugins gratuitos habituales (Yoast / Rank Math) o entrega de bloque revisado a tu desarrollador.',
          'Uso de Rich Results Test para comprobar tipos compatibles con Google.',
          'Uso de validator.schema.org para revisar la sintaxis completa (incluyendo FAQPage si tu plugin la genera).',
        ],
        screenDemo: 'Validación en tiempo real de una URL y lectura de errores frente a advertencias opcionales.',
        commonMistake: 'Incluir en el código marcado de precios, horarios o reseñas que no coinciden con lo que se ve en la página.',
        closingAction: 'Pasa tu página principal por los dos validadores y guarda captura sin errores.',
        tools: ['Rich Results Test', 'Schema Markup Validator', 'Plugin SEO'],
      },
    ],
  },
  {
    slug: 'modulo-5',
    number: '05',
    shortTitle: 'Contenido citable',
    title: 'Crea páginas citables que respondan preguntas reales de clientes',
    objective:
      'Redactar páginas de servicio y recursos propios claros, verificables y estructurados que resuelvan dudas concretas y puedan ser comprendidos y citados.',
    durationMin: 50,
    deliverable: '1 página de servicio citable publicada o lista para publicar + bloque de 6 FAQs verificables.',
    smeExample: {
      business: 'Clínica dental en Valencia y Gestoría en Bilbao',
      detail:
        'Análisis de una página real de implantes dentales y una guía de alta de autónomo en Bizkaia señalando exactamente qué párrafos pueden responder consultas de usuarios.',
    },
    tools: [
      { name: 'Plantilla de página citable (Webgae)', cost: 'Incluida', purpose: 'Estructura reutilizable en /recursos.' },
      { name: 'Biblioteca de 9 prompts (Webgae)', cost: 'Incluida', purpose: 'Asistencia para investigar y depurar textos.' },
      { name: 'ChatGPT / Gemini', cost: 'Gratis (con límites)', purpose: 'Revisión de claridad y estructura (nunca publicación sin revisar).' },
      { name: 'Fuentes oficiales (BOE, INE, AEAT, Hacienda Foral)', cost: 'Gratis', purpose: 'Respaldo verificable para afirmaciones y datos.' },
    ],
    exercise: {
      title: 'Publica tu primera página de servicio citable',
      estimatedTime: '60 min',
      steps: [
        'Elige tu servicio más rentable o con más preguntas repetidas.',
        'Rellena la Plantilla de página citable del campus de Recursos incluyendo respuesta directa inicial, alcance, criterios de precio, proceso y 6 FAQs.',
        'Añade al menos 1 dato verificable (normativa oficial, caso anónimo real o fuente sectorial) y firma/fecha de revisión.',
        'Pasa el borrador por el Prompt de revisión de claridad para detectar frases vagas o promesas sin respaldo.',
      ],
    },
    updateCadence: 'Anual (redacción editorial y pruebas de experiencia).',
    lessons: [
      {
        id: 'm5-l1',
        number: '5.1',
        title: 'Qué es una página citable y qué errores hacen invisible tu contenido',
        durationMin: 12,
        summary: 'Diferencia entre texto de relleno comercial y un bloque informativo claro, verificable y fácil de extraer.',
        scriptHook:
          'Una página citable no es un texto largo lleno de adjetivos: es la respuesta más clara, honesta y ordenada que existe sobre ese tema en tu zona.',
        scriptPoints: [
          'Los 5 rasgos de una página citable: respuesta directa arriba, datos concretos, estructura con subtítulos claros, autoría real y fecha de actualización.',
          'Errores frecuentes: párrafos eternos sin aire, ocultar el precio o cómo funciona tras un formulario, contradicciones con tu propia web.',
          'Por qué el contenido genérico creado en masa con IA no aporta nada que el modelo no sepa ya.',
        ],
        screenDemo: 'Comparación lado a lado de un párrafo comercial vago frente a un bloque claro y verificable.',
        commonMistake: 'Escribir textos largos pensados solo para «rellenar palabras» sin responder ninguna duda real.',
        closingAction: 'Revisa una página actual y subraya las frases que no aportan ningún dato concreto.',
        tools: ['Google Docs'],
      },
      {
        id: 'm5-l2',
        number: '5.2',
        title: 'Estructura paso a paso de una página de servicio orientada a preguntas',
        durationMin: 14,
        summary: 'Aplicación guiada de la Plantilla de página citable de Webgae bloque por bloque.',
        scriptHook:
          'No hace falta empezar con la hoja en blanco. Esta plantilla de 7 bloques funciona igual de bien para una reforma, una clínica o una asesoría.',
        scriptPoints: [
          'Bloque 1: resumen directo (qué es, para quién, dónde y plazo/rango orientativo).',
          'Bloque 2–4: qué incluye y qué no, proceso paso a paso y criterios reales de presupuesto.',
          'Bloque 5–7: experiencia verificable/casos anónimos, FAQs específicas y llamada a la acción clara.',
        ],
        screenDemo: 'Recorrido interactivo por la Plantilla de página citable en /recursos alternando los 3 ejemplos de pymes.',
        commonMistake: 'Omitir «para quién NO es» o no explicar qué determina el precio por miedo a perder consultas.',
        closingAction: 'Copia la plantilla en Markdown o Docs y rellena el esquema de tu servicio principal.',
        tools: ['Plantilla de página citable Webgae'],
      },
      {
        id: 'm5-l3',
        number: '5.3',
        title: 'Cómo añadir valor original, fuentes y datos propios (aunque seas una pyme)',
        durationMin: 13,
        summary: 'Técnicas sencillas para aportar información que ninguna plantilla ni competencia copiada puede ofrecer.',
        scriptHook:
          'Tu ventaja competitiva no es competir contra un periódico nacional: es compartir lo que ves cada semana con tus clientes reales.',
        scriptPoints: [
          'Citar fuentes oficiales en España (BOE, Agencia Tributaria, Haciendas Forales, colegios profesionales, INE) con enlace directo.',
          'Transformar 10 dudas o presupuestos recientes en patrones útiles (sin datos personales).',
          'Añadir fotos reales propias, casos tipo (problema → decisión → resultado) y fecha visible de última revisión.',
        ],
        screenDemo: 'Cómo insertar una tabla de rangos/requisitos y una cita a fuente oficial en una guía de gestoría.',
        commonMistake: 'Inventar estadísticas redondas («el 85 % de las empresas…») sin citar ningún estudio verificable.',
        closingAction: 'Añade 1 fuente oficial o 1 dato propio verificado a tu página en progreso.',
        tools: ['BOE / INE / Fuentes sectoriales'],
      },
      {
        id: 'm5-l4',
        number: '5.4',
        title: 'Cómo usar ChatGPT y Gemini como asistentes de redacción sin sonar robótico',
        durationMin: 11,
        summary: 'Flujo práctico de edición asistida: extraer dudas, ordenar ideas y auditar claridad manteniendo siempre tu criterio profesional.',
        scriptHook:
          'Usa la IA como un editor exigente que revisa tus notas, nunca como un sustituto que publica por ti sin leer.',
        scriptPoints: [
          'Cómo darle contexto real de tu empresa antes de pedir cualquier texto (prompts con variables editables).',
          'Flujo en 3 pasos: notas de voz/ideas propias → estructura clara con prompt → revisión humana de exactitud.',
          'Control de calidad: borrar clichés típicos de IA y verificar cifras, plazos y normativa.',
        ],
        screenDemo: 'Uso en vivo de los Prompts #4, #6 y #9 desde la Biblioteca del campus de Recursos.',
        commonMistake: 'Copiar y pegar directamente el primer resultado de ChatGPT con datos genéricos o inventados.',
        closingAction: 'Ejecuta el prompt de revisión de claridad sobre tu página de servicio antes de publicarla.',
        tools: ['Biblioteca de prompts Webgae', 'ChatGPT / Gemini'],
      },
    ],
  },
  {
    slug: 'modulo-6',
    number: '06',
    shortTitle: 'Autoridad y reseñas',
    title: 'Construye autoridad local, reseñas y menciones legítimas',
    objective:
      'Consolidar señales externas de confianza (Google Business Profile, reseñas auténticas, directorios relevantes y menciones locales) sin caer en prácticas artificiales.',
    durationMin: 46,
    deliverable: 'Google Business Profile revisado + plan trimestral de 5 fuentes locales legítimas.',
    smeExample: {
      business: 'Restaurante en Sevilla',
      detail:
        'Plan de visibilidad combinando ficha de Google completa (atributos, carta HTML y reserva directa), solicitud de reseñas reales y colaboración con 2 guías gastronómicas locales.',
    },
    tools: [
      { name: 'Google Business Profile', cost: 'Gratis', purpose: 'Ancla local principal: horarios, servicios, fotos, reseñas y enlace.' },
      { name: 'Google Alerts', cost: 'Gratis', purpose: 'Avisos automáticos por email de nuevas menciones de marca.' },
      { name: 'Enlace / QR de reseñas', cost: 'Gratis', purpose: 'Facilitar que clientes satisfechos dejen opinión detallada.' },
    ],
    exercise: {
      title: 'Optimización local y mapa de 5 menciones',
      estimatedTime: '45 min',
      steps: [
        'Completa al 100 % tu Google Business Profile (categorías exactas, descripción natural, servicios, horarios especiales y 5 fotos reales recientes).',
        'Prepara tu mensaje ético (sin incentivos) y enlace corto para pedir reseñas después de un servicio.',
        'Selecciona 5 sitios legítimos donde solicitar presencia o colaboración (colegio profesional, cámara/asociación, directorio sectorial o medio local).',
      ],
    },
    updateCadence: 'Semestral (políticas de reseñas y atributos de GBP).',
    lessons: [
      {
        id: 'm6-l1',
        number: '6.1',
        title: 'Google Business Profile como ancla de confianza local',
        durationMin: 12,
        summary: 'Ajustes clave que refuerzan la coherencia local de tu empresa y evitan contradicciones con tu web.',
        scriptHook:
          'Si solo tuvieras una tarde para mejorar la visibilidad local de tu negocio, empieza por aquí antes que por abrir una red social nueva.',
        scriptPoints: [
          'Categoría principal exacta (la decisión más importante) y categorías secundarias reales sin relleno.',
          'Lista de servicios/productos, atributos específicos (accesibilidad, sin gluten, cita online) y enlace UTM hacia la web.',
          'Actualización proactiva de horarios en festivos, fotos reales de instalaciones y equipo.',
        ],
        screenDemo: 'Auditoría en vivo de una ficha local de Google Business Profile señalando campos olvidados.',
        commonMistake: 'Rellenar el nombre comercial con palabras clave artificiales (riesgo de suspensión).',
        closingAction: 'Revisa categoría, servicios, horarios y enlace web en tu ficha hoy.',
        tools: ['Google Business Profile'],
      },
      {
        id: 'm6-l2',
        number: '6.2',
        title: 'Reseñas que aportan contexto real (y cómo responderlas)',
        durationMin: 11,
        summary: 'Cómo conseguir reseñas auténticas con detalles útiles sin infringir políticas, y cómo responder críticas con serenidad.',
        scriptHook:
          'Una reseña que solo dice «Todo genial» ayuda poco. Una que cuenta qué servicio contrató y qué resolvió vale oro para clientes y buscadores.',
        scriptPoints: [
          'Por qué pedir reseñas en el momento adecuado y con total honestidad (sin comprar opiniones ni regalar descuentos a cambio).',
          'Responder siempre: agradecer detalles reales y responder reseñas negativas con calma, datos objetivos y solución.',
          'Guion de WhatsApp o correo corto para enviar el enlace oficial de reseña.',
        ],
        screenDemo: 'Ejemplo de respuesta profesional a una reseña positiva y a una crítica injusta.',
        commonMistake: 'Dejar reseñas sin contestar durante meses o contestar a la defensiva.',
        closingAction: 'Crea tu enlace corto de reseña y guárdalo en un mensaje listo para enviar.',
        tools: ['Google Business Profile'],
      },
      {
        id: 'm6-l3',
        number: '6.3',
        title: 'Directorios útiles, asociaciones y medios locales',
        durationMin: 13,
        summary: 'Cómo distinguir fuentes con autoridad real en España frente a directorios abandonados sin tráfico.',
        scriptHook:
          'No necesitas estar en 200 directorios olvidados. Necesitas aparecer con datos exactos en los 5 o 10 sitios que tu sector y tu ciudad sí consultan.',
        scriptPoints: [
          'Prioridad 1: colegios profesionales, cámaras de comercio, asociaciones de empresarios y guías oficiales.',
          'Prioridad 2: portales verticales relevantes de tu sector (Doctoralia/clínicas, TripAdvisor/guías locales, directorios de despachos).',
          'Prioridad 3: prensa de barrio, podcasts sectoriales y entrevistas en blogs locales.',
        ],
        screenDemo: 'Lista de verificación para evaluar en 1 minuto si un directorio merece la pena.',
        commonMistake: 'Pagar a servicios que dan de alta la empresa en cientos de webs sin relación ni calidad.',
        closingAction: 'Elige 5 fuentes legítimas y anótalas en tu plan trimestral.',
        tools: ['Google Alerts', 'Búsqueda avanzada Google'],
      },
      {
        id: 'm6-l4',
        number: '6.4',
        title: 'Menciones de marca vs. enlaces artificiales: qué hacer y qué evitar',
        durationMin: 10,
        summary: 'Cómo generar menciones legítimas (incluso sin enlace) y por qué los atajos comprados ponen en riesgo tu web.',
        scriptHook:
          'A diferencia de hace diez años, hoy una mención clara de tu marca en un medio o guía fiable cuenta aunque no siempre lleve un enlace perfecto.',
        scriptPoints: [
          'Ideas asumibles para pymes: publicar una guía útil local, patrocinar un evento real del barrio, colaborar con empresas complementarias (no competidoras).',
          'Configuración rápida de Google Alerts para enterarte cuando alguien menciona tu empresa o fundadores.',
          'Señales de alarma: packs baratos de «100 backlinks», redes de blogs falsos y reseñas automatizadas.',
        ],
        screenDemo: 'Creación de una alerta en Google Alerts con el nombre de empresa y ciudad.',
        commonMistake: 'Aceptar correos de spam que ofrecen comprar enlaces masivos.',
        closingAction: 'Activa tu alerta gratuita de marca y define 1 colaboración real para el próximo mes.',
        tools: ['Google Alerts'],
      },
    ],
  },
  {
    slug: 'modulo-7',
    number: '07',
    shortTitle: 'Medición y mejora',
    title: 'Mide tu visibilidad real y mantén tu ventaja cada mes',
    objective:
      'Configurar un sistema realista de seguimiento que combine GA4, Google Search Console, Bing Webmaster Tools y el Cuaderno GEO mensual.',
    durationMin: 45,
    deliverable: 'Canal de tráfico IA configurado en GA4 + panel mensual operativo en tu Cuaderno GEO.',
    smeExample: {
      business: 'Gestoría en Bilbao',
      detail:
        'Comparativa Mes 0 frente a Mes 1 mostrando evolución de consultas auditadas, citaciones en Bing y primeras visitas referidas desde ChatGPT y Perplexity.',
    },
    tools: [
      { name: 'Google Analytics 4', cost: 'Gratis', purpose: 'Seguimiento del canal AI Assistant y Custom Channel Group.' },
      { name: 'Google Search Console', cost: 'Gratis', purpose: 'Informe de rendimiento generativo e Insights por grupos de consultas.' },
      { name: 'Bing Webmaster Tools', cost: 'Gratis', purpose: 'AI Performance report (citaciones y grounding queries).' },
      { name: 'Cuaderno GEO (Webgae)', cost: 'Incluido', purpose: 'Registro mensual exportable a CSV en /recursos.' },
    ],
    exercise: {
      title: 'Cierre de mes y tablero de control GEO',
      estimatedTime: '40–50 min',
      steps: [
        'Revisa en GA4 si aparece tráfico en el canal AI Assistant y crea el grupo personalizado con Regex para incluir Perplexity.',
        'Revisa el informe generativo en GSC (sin sumar dos veces al total orgánico) y el AI Performance report en Bing.',
        'Añade la pregunta «¿Cómo nos encontraste?» a tu formulario o guion de primera llamada.',
        'Repite 10 consultas del Cuaderno GEO y registra la comparativa frente al Módulo 1.',
      ],
    },
    updateCadence: 'Trimestral (cambios frecuentes en informes de GSC, Bing y GA4).',
    lessons: [
      {
        id: 'm7-l1',
        number: '7.1',
        title: 'Cómo medir tráfico procedente de asistentes de IA en GA4',
        durationMin: 12,
        summary: 'Revisión del canal nativo AI Assistant y creación paso a paso de un Custom Channel Group con Regex para no perder Perplexity ni otros.',
        scriptHook:
          'GA4 ya separa parte del tráfico de asistentes de IA, pero se deja fuera referencias importantes si no creas un grupo personalizado en tres minutos.',
        scriptPoints: [
          'Qué capta el canal nativo AI Assistant (ai-assistant) y sus huecos habituales (perplexity.ai y tráfico desde apps móviles que pierden el referrer).',
          'Creación del Custom Channel Group con Regex: chatgpt.com | perplexity.ai | gemini.google.com | copilot.microsoft.com | claude.ai | deepseek.com.',
          'Paso crítico: colocar el grupo por encima de Referral y Direct para que las visitas queden bien etiquetadas.',
        ],
        screenDemo: 'Creación guiada del Custom Channel Group dentro de Administrador → Configuración de datos → Grupos de canales en GA4.',
        commonMistake: 'Dejar el canal al final de la lista o creer que el tráfico directo no puede contener visitas de apps de IA.',
        closingAction: 'Configura hoy tu grupo de canales y guarda la regla Regex en tus notas.',
        tools: ['Google Analytics 4'],
      },
      {
        id: 'm7-l2',
        number: '7.2',
        title: 'Qué mirar en Google Search Console y Bing Webmaster Tools',
        durationMin: 12,
        summary: 'Lectura sin errores de los informes de rendimiento generativo de Google y de citaciones de Bing.',
        scriptHook:
          'Hay un fallo estadístico muy común al presentar informes de IA en Google Search Console: sumar dos veces los mismos clics.',
        scriptPoints: [
          'GSC: dónde consultar clics, impresiones y CTR en funciones generativas, y grupos temáticos de consultas en Insights.',
          'Advertencia oficial: esas cifras ya están incluidas en el total de Búsqueda web (no se suman aparte).',
          'Bing Webmaster Tools: cómo interpretar Total Citations, Average Cited Pages y grounding queries para inspirar mejoras de contenido.',
        ],
        screenDemo: 'Lectura guiada de las métricas clave de GSC y Bing Webmaster Tools.',
        commonMistake: 'Sumar los clics de búsqueda orgánica + clics de IA generativa inflando el tráfico real.',
        closingAction: 'Anota tus primeros datos de referencia de GSC y Bing en tu Cuaderno GEO.',
        tools: ['Google Search Console', 'Bing Webmaster Tools'],
      },
      {
        id: 'm7-l3',
        number: '7.3',
        title: 'Métricas útiles vs. métricas que inducen a error',
        durationMin: 11,
        summary: 'Cómo distinguir avances de negocio reales frente a datos de vanidad que no generan clientes.',
        scriptHook:
          'No te obsesiones con cuántas veces te menciona una IA si nadie llama, reserva ni pide presupuesto. Vamos a medir lo que paga facturas.',
        scriptPoints: [
          'Métricas engañosas: capturas puntuales de un solo día, «puntuaciones mágicas» inventadas por herramientas, menciones con datos erróneos.',
          'Métricas útiles: tendencia en 3 meses de presencia/exactitud en tus 15 consultas, páginas citadas en Bing, sesiones referidas en GA4 y respuestas a «¿cómo nos conociste?».',
          'Cómo detectar y corregir rápido cuando una IA empieza a mostrar un dato desactualizado.',
        ],
        screenDemo: 'Comparación de dos informes mensuales: uno confuso de vanidad y uno limpio de negocio.',
        commonMistake: 'Medir cada semana esperando saltos inmediatos cuando el ciclo normal en pymes es mensual/trimestral.',
        closingAction: 'Añade el campo «¿Cómo nos conociste? (incluye ChatGPT / IA)» a tu formulario de contacto.',
        tools: ['Cuaderno GEO', 'GA4'],
      },
      {
        id: 'm7-l4',
        number: '7.4',
        title: 'Tu rutina GEO mensual de 2 horas y plan de mejora continua',
        durationMin: 10,
        summary: 'Calendario sostenible para mantener tu web, reputación y seguimiento al día sin convertirlo en un trabajo a jornada completa.',
        scriptHook:
          'La diferencia entre una pyme que logra resultados y otra que abandona está en una rutina pequeña que sí puedes cumplir cada mes.',
        scriptPoints: [
          'Bloque 1 (30 min): re-ejecutar tus consultas prioritarias y revisar datos de GA4, GSC y Bing.',
          'Bloque 2 (45 min): actualizar 1 página existente (precio orientativo, fecha, FAQ nueva) con una duda real del mes.',
          'Bloque 3 (45 min): solicitar reseñas a clientes satisfechos, responder las recibidas y avanzar en 1 mención local.',
        ],
        screenDemo: 'Exportación a CSV del Cuaderno GEO desde /recursos y repaso final del checklist de mantenimiento.',
        commonMistake: 'Intentar hacerlo todo en un fin de semana y no volver a tocar la web en todo el año.',
        closingAction: 'Agenda un bloque fijo de 2 horas en tu calendario para el primer lunes de cada mes.',
        tools: ['Cuaderno GEO', 'Calendario'],
      },
    ],
  },
];

export const faqs: FAQItem[] = [
  {
    question: '¿Este curso garantiza que mi empresa aparezca recomendada en ChatGPT o Google AI Overviews?',
    answer:
      'No. Ninguna agencia ni curso serio puede garantizar apariciones, posiciones ni recomendaciones en plataformas de terceros cuyos algoritmos cambian continuamente. Este curso garantiza un método claro y ejecutable para mejorar los factores que sí dependen de ti: accesibilidad técnica, claridad de tu web, datos estructurados válidos, contenido citable, reputación local y medición.',
  },
  {
    question: '¿Necesito saber programar o tener conocimientos avanzados de SEO?',
    answer:
      'No. El contenido está redactado para dueños de pyme, autónomos y responsables de negocio. Cuando hay una revisión técnica puntual (por ejemplo en robots.txt o JSON-LD), el curso incluye instrucciones listas para enviar en un correo a tu desarrollador o agencia.',
  },
  {
    question: '¿Qué pasa si todavía no tengo página web o mi web es muy básica?',
    answer:
      'El curso incluye una ruta alternativa para negocios sin web o con web mínima: el enfoque inmediato se concentra en Google Business Profile, reseñas reales, directorios locales legítimos y la estructura de una primera página de servicios de una sola pantalla antes de escalar.',
  },
  {
    question: '¿Tengo que pagar suscripciones de herramientas para seguir el curso?',
    answer:
      'No es obligatorio. Todas las demostraciones y ejercicios usan herramientas gratuitas o con plan gratuito suficiente (ChatGPT, Gemini, Perplexity, Google Search Console, Bing Webmaster Tools, Google Analytics 4, Google Business Profile, Schema.org y Google Alerts). Cuando existe una función de pago o límite diario, se indica explícitamente.',
  },
  {
    question: '¿Cuánto tiempo tengo que dedicarle para completar el plan?',
    answer:
      'Los vídeos suman 5 horas y 15 minutos en total (27 lecciones de entre 10 y 14 minutos). El Plan de 30 días está diseñado para dedicarse entre 30 y 60 minutos diarios de lunes a viernes, aplicando cada paso directamente a tu empresa.',
  },
  {
    question: '¿Sirve para cualquier sector o solo para clínicas, restaurantes y gestorías?',
    answer:
      'Esos tres casos se utilizan como ejemplos concretos en España para aterrizar cada lección, pero la metodología se aplica a cualquier negocio que dependa de conseguir clientes por Internet: comercios locales, fisioterapeutas, reformas, despachos legales, formación o servicios B2B.',
  },
  {
    question: '¿Cómo se mantiene actualizado el curso si las IA cambian cada pocos meses?',
    answer:
      'Separamos los vídeos de principios duraderos (claridad empresarial, contenido citable, reputación local) de anexos cortos de interfaz que se revisan de forma trimestral o semestral. Cada apartado muestra su fecha de última revisión documental.',
  },
  {
    question: '¿En qué se diferencia de un curso de SEO tradicional?',
    answer:
      'Un curso SEO clásico suele centrarse en listas de palabras clave, auditorías técnicas complejas y consecución masiva de enlaces. Este curso prioriza preguntas reales en lenguaje natural, entidades de negocio coherentes, páginas pensadas para ser resumidas con exactitud y medición específica en GA4, Search Console y Bing Webmaster Tools.',
  },
  {
    question: '¿El curso es realmente gratuito y sin registro?',
    answer:
      'Sí. Todos los módulos, los 27 guiones de clase, la auditoría interactiva de 18 comprobaciones, la plantilla de página citable, la biblioteca de prompts, el plan de 30 días y el Cuaderno GEO están abiertos directamente en la web, sin formularios, sin tarjeta ni creación de cuenta.',
  },
  {
    question: '¿Dónde se guarda mi progreso en las checklists y en el Cuaderno GEO?',
    answer:
      'Todo lo que marcas o registras se almacena únicamente en tu navegador (localStorage), de forma privada. Además, puedes exportar en cualquier momento tu auditoría en Markdown y tu Cuaderno GEO en CSV para guardarlos o compartirlos con tu equipo.',
  },
];

export const totalLessons = modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
export const totalMinutes = modules.reduce((acc, mod) => acc + mod.durationMin, 0);

export function getLessonSlug(lesson: Lesson): string {
  return `leccion-${lesson.number.replace(/\./g, '-')}`;
}

export function getLessonUrl(modSlug: string, lesson: Lesson): string {
  return `/modulos/${modSlug}/${getLessonSlug(lesson)}/`;
}

export interface FlatLessonEntry {
  mod: CourseModule;
  lesson: Lesson;
  lessonSlug: string;
  url: string;
  globalIndex: number;
  prev: { modSlug: string; lesson: Lesson; url: string } | null;
  next: { modSlug: string; lesson: Lesson; url: string } | null;
}

export function getAllLessonsFlat(): FlatLessonEntry[] {
  const flat: { mod: CourseModule; lesson: Lesson; lessonSlug: string; url: string }[] = [];
  for (const mod of modules) {
    for (const lesson of mod.lessons) {
      const lessonSlug = getLessonSlug(lesson);
      flat.push({
        mod,
        lesson,
        lessonSlug,
        url: `/modulos/${mod.slug}/${lessonSlug}/`,
      });
    }
  }
  return flat.map((item, idx) => ({
    ...item,
    globalIndex: idx + 1,
    prev: idx > 0 ? { modSlug: flat[idx - 1].mod.slug, lesson: flat[idx - 1].lesson, url: flat[idx - 1].url } : null,
    next: idx < flat.length - 1 ? { modSlug: flat[idx + 1].mod.slug, lesson: flat[idx + 1].lesson, url: flat[idx + 1].url } : null,
  }));
}

/** Related prompt IDs from src/data/resources.ts for each module */
export const modulePromptIds: Record<string, string[]> = {
  'modulo-1': ['p2'],
  'modulo-2': ['p1'],
  'modulo-3': ['p1', 'p3'],
  'modulo-4': ['p1'],
  'modulo-5': ['p4', 'p5', 'p6', 'p7', 'p9'],
  'modulo-6': ['p8'],
  'modulo-7': ['p9'],
};

