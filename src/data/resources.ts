export interface AuditItem {
  id: string;
  category: string;
  check: string;
  whyItMatters: string;
  priority: 'Alta' | 'Media';
}

export interface CitablePageBlock {
  heading: string;
  instruction: string;
  examples: {
    dental: string;
    restaurant: string;
    advisory: string;
  };
}

export interface PromptItem {
  id: string;
  number: string;
  title: string;
  goal: string;
  variables: string[];
  template: string;
  usageExample: string;
}

export interface PlanWeek {
  week: number;
  title: string;
  objective: string;
  outcome: string;
  tasks: {
    id: string;
    day: string;
    minutes: number;
    task: string;
  }[];
}

export interface TrackerEntry {
  id: string;
  date: string;
  query: string;
  platform: 'ChatGPT' | 'Gemini' | 'Perplexity' | 'Google AI Overviews';
  appears: 'Sí' | 'Parcial' | 'No';
  accuracy: 'Correcto' | 'Incompleto' | 'Error de datos';
  mentionType: 'Citación con enlace' | 'Solo mención' | 'Ninguna';
  sources: string;
  changesMade: string;
  notes: string;
}

export const auditChecklist: AuditItem[] = [
  // 1. Presencia en buscadores y asistentes de IA
  {
    id: 'a1',
    category: 'Presencia en IA y buscadores',
    check: 'Comprobar 10–15 consultas sin nombre de marca en ChatGPT, Gemini, Perplexity y Google AI Overviews.',
    whyItMatters: 'Muestra si existes en las recomendaciones reales antes de cambiar nada en la web.',
    priority: 'Alta',
  },
  {
    id: 'a2',
    category: 'Presencia en IA y buscadores',
    check: 'Buscar el nombre exacto de la empresa para detectar datos antiguos o inventados (horarios, servicios, ciudad).',
    whyItMatters: 'Evita perder clientes por alucinaciones o contradicciones entre fuentes.',
    priority: 'Alta',
  },
  {
    id: 'a3',
    category: 'Presencia en IA y buscadores',
    check: 'Verificar qué 3 competidores o directorios aparecen citados en tu lugar en esas consultas.',
    whyItMatters: 'Indica qué fuentes externas está priorizando cada plataforma en tu sector.',
    priority: 'Media',
  },

  // 2. Claridad de la información empresarial
  {
    id: 'a4',
    category: 'Claridad empresarial',
    check: 'El primer bloque de la portada explica qué haces, para quién, dónde trabajas, por qué confiar y cómo contactar.',
    whyItMatters: 'Elimina frases vagas que impiden identificar tu especialidad en pocos segundos.',
    priority: 'Alta',
  },
  {
    id: 'a5',
    category: 'Claridad empresarial',
    check: 'Nombre, dirección, teléfono y horarios (NAP) coinciden exactamente en la web, Google y redes.',
    whyItMatters: 'Refuerza que todas las fuentes hablen de la misma entidad de negocio.',
    priority: 'Alta',
  },
  {
    id: 'a6',
    category: 'Claridad empresarial',
    check: 'Existe una página «Sobre nosotros / Equipo» con personas reales, experiencia y credenciales verificables.',
    whyItMatters: 'Aporta señales claras de confianza y autoría (especialmente en salud, legal y fiscal).',
    priority: 'Media',
  },

  // 3. Optimización técnica y acceso
  {
    id: 'a7',
    category: 'Acceso y optimización web',
    check: 'Las páginas de servicio principales aparecen indexadas en Google Search Console sin bloqueos noindex.',
    whyItMatters: 'Si no está indexada, no es elegible en Google AI Overviews ni en búsqueda orgánica.',
    priority: 'Alta',
  },
  {
    id: 'a8',
    category: 'Acceso y optimización web',
    check: 'robots.txt permite OAI-SearchBot y PerplexityBot (separando búsqueda de bots de entrenamiento si lo deseas).',
    whyItMatters: 'Bloquear bots de búsqueda por error elimina tu elegibilidad en ChatGPT Search y Perplexity.',
    priority: 'Alta',
  },
  {
    id: 'a9',
    category: 'Acceso y optimización web',
    check: 'La información clave (servicios, cartas, tarifas orientativas) está en texto HTML, no solo en imágenes o PDFs.',
    whyItMatters: 'Los textos atrapados en fotos o PDFs escaneados son mucho más difíciles de extraer y citar.',
    priority: 'Alta',
  },
  {
    id: 'a10',
    category: 'Acceso y optimización web',
    check: 'Control Settings → Search generative AI revisado en GSC y sitemap XML enviado sin errores.',
    whyItMatters: 'Asegura participación intencionada en las experiencias generativas de Google.',
    priority: 'Media',
  },

  // 4. Datos estructurados
  {
    id: 'a11',
    category: 'Datos estructurados',
    check: 'Marcado LocalBusiness (o subtipo exacto: Dentist, Restaurant, AccountingService) activo con datos visibles reales.',
    whyItMatters: 'Clarifica identidad, dirección, horarios y categoría sin depender de suposiciones.',
    priority: 'Alta',
  },
  {
    id: 'a12',
    category: 'Datos estructurados',
    check: 'Validación pasada sin errores críticos en Rich Results Test y en validator.schema.org.',
    whyItMatters: 'Confirma sintaxis correcta (recordando que FAQPage ya no genera rich results en Google desde 2026).',
    priority: 'Media',
  },

  // 5. Contenido y preguntas frecuentes
  {
    id: 'a13',
    category: 'Contenido y FAQs',
    check: 'Cada servicio principal dispone de su propia URL dedicada con respuesta directa inicial y alcance claro.',
    whyItMatters: 'Permite responder consultas específicas en lugar de diluir todo en una única lista de servicios.',
    priority: 'Alta',
  },
  {
    id: 'a14',
    category: 'Contenido y FAQs',
    check: 'Al menos una página de servicio incluye 5–8 preguntas frecuentes reales con respuestas concretas.',
    whyItMatters: 'Alinea tu página con las dudas previas a contratar que los usuarios formulan en lenguaje natural.',
    priority: 'Alta',
  },
  {
    id: 'a15',
    category: 'Contenido y FAQs',
    check: 'El contenido incluye pruebas propias o fuentes verificables (datos, normativa oficial, ejemplos reales) y fecha de revisión.',
    whyItMatters: 'Diferencia tu web del relleno genérico repetido en decenas de competidores.',
    priority: 'Media',
  },

  // 6. Reputación y reseñas
  {
    id: 'a16',
    category: 'Reputación y autoridad',
    check: 'Google Business Profile completo al 100 % (categoría exacta, servicios, atributos, fotos reales, festivos y reserva/web).',
    whyItMatters: 'Es el principal ancla de confianza local para pymes y negocios con atención física.',
    priority: 'Alta',
  },
  {
    id: 'a17',
    category: 'Reputación y autoridad',
    check: 'Reseñas recientes respondidas con tono profesional y presencia activa en 3–5 directorios/asociaciones legítimas.',
    whyItMatters: 'Las menciones y opiniones detalladas aportan contexto real que respalda tu web.',
    priority: 'Media',
  },

  // 7. Medición y seguimiento
  {
    id: 'a18',
    category: 'Medición y seguimiento',
    check: 'Bing Webmaster Tools verificado, grupo de canales IA creado en GA4 y pregunta «¿Cómo nos conociste?» activa.',
    whyItMatters: 'Permite medir citaciones en Bing, tráfico referido y contactos reales cada mes.',
    priority: 'Alta',
  },
];

export const citablePageBlocks: CitablePageBlock[] = [
  {
    heading: '1. Respuesta directa y resumen inicial (H1 + 3 líneas)',
    instruction:
      'Responde en el primer pantallazo qué servicio es, para quién está pensado, dónde se presta y cuál es el plazo o rango orientativo.',
    examples: {
      dental:
        'Implantes dentales en Ruzafa (Valencia): diagnóstico con escáner 3D, colocación guiada por cirugía mínimamente invasiva y opciones de financiación hasta 24 meses. Valoración inicial con el Dr. Javier Martí (colegiado n.º 4600XXXX).',
      restaurant:
        'Comidas y cenas para grupos en Triana (Sevilla): menú cerrado para entre 10 y 30 personas con opciones sin gluten y vegetarianas, terraza reservable bajo consulta y ticket medio desde 38 € por persona (bebida incluida).',
      advisory:
        'Asesoría fiscal y laboral en Bilbao para pymes y autónomos en Bizkaia: contabilidad, impuestos forales, nóminas y adaptación a TicketBAI / Batuz con gestor asignado y respuesta en menos de 24 horas laborables.',
    },
  },
  {
    heading: '2. Qué incluye exactamente (y qué no incluye)',
    instruction:
      'Evita la ambigüedad. Enumera con viñetas claras qué cubre el servicio base y qué se presupuesta aparte.',
    examples: {
      dental:
        'Incluye: estudio radiográfico 3D, plan de tratamiento por escrito, implante de titanio biocompatible, corona cerámica sobre implante y revisiones del primer año. No incluye (si el caso lo requiere): injerto óseo o sedación consciente.',
      restaurant:
        'Incluye: 4 entrantes al centro, plato principal a elegir, postre casero y 2 horas de barra libre de vino/cerveza/refresco. No incluye: copas ni prolongación de sala pasada la medianoche.',
      advisory:
        'Incluye: presentación de modelos trimestrales y anuales ante la Hacienda Foral de Bizkaia, soporte TicketBAI, alta/baja de trabajadores y revisión trimestral de resultados. No incluye: representación en inspecciones judiciales complejas.',
    },
  },
  {
    heading: '3. Para quién es adecuado (y para quién no)',
    instruction:
      'Ayuda a la IA y al cliente a decidir si encajas con una consulta específica.',
    examples: {
      dental:
        'Adecuado para pacientes adultos con una o varias ausencias dentales que buscan seguimiento presencial en Valencia. No realizamos tratamientos de urgencia nocturna ni cirugía hospitalaria con anestesia general.',
      restaurant:
        'Ideal para cenas de empresa, cumpleaños tranquilos y grupos familiares que valoran cocina de producto y carta adaptada a alérgenos. No disponemos de música en directo ni zona infantil cerrada.',
      advisory:
        'Pensado para autónomos de servicios, comercio y pymes de 1 a 25 empleados con domicilio fiscal en Bizkaia. No llevamos criptomonedas de alta frecuencia ni fiscalidad internacional multi-país.',
    },
  },
  {
    heading: '4. Proceso paso a paso y plazos habituales',
    instruction:
      'Describe en 3 o 4 pasos reales qué ocurre desde que te contactan hasta finalizar.',
    examples: {
      dental:
        '1) Primera cita de diagnóstico y TAC 3D (45 min). 2) Plan de tratamiento y presupuesto cerrado sin sorpresas. 3) Colocación del implante y fase de integración (normalmente 8–12 semanas). 4) Colocación de corona definitiva y control anual.',
      restaurant:
        '1) Consulta disponibilidad indicando fecha, comensales y alergias. 2) Enviamos 2 propuestas de menú cerrado en 24 h. 3) Confirmas mesa con una señal reembolsable hasta 72 h antes. 4) Ajuste final de alérgenos la víspera.',
      advisory:
        '1) Reunión inicial gratuita de diagnóstico (30 min, presencial en Bilbao u online). 2) Propuesta mensual cerrada según volumen de facturas y nóminas. 3) Migración ordenada de documentación con tu gestoría anterior en 7 días.',
    },
  },
  {
    heading: '5. Criterios de precio y rango orientativo',
    instruction:
      'Si no puedes publicar un precio fijo, explica con transparencia la horquilla real y qué variables la mueven.',
    examples: {
      dental:
        'El coste final depende del número de piezas, necesidad de regeneración ósea y tipo de prótesis. Por normativa sanitaria y diagnóstico individual, siempre entregamos presupuesto cerrado por escrito tras la valoración clínica.',
      restaurant:
        'Menús de grupo desde 38 € (tapa + principal) hasta 52 € (menú largo con maridaje), IVA incluido. El importe varía según día (mediodía vs. noche de viernes/sábado) y selección de bodega.',
      advisory:
        'Orientación de honorarios mensuales: autónomos sin trabajadores desde 75 €/mes + IVA; sociedades limitadas con hasta 3 nóminas entre 180 y 290 €/mes + IVA según volumen documental.',
    },
  },
  {
    heading: '6. Pruebas verificables, experiencia y fecha de revisión',
    instruction:
      'Incluye autoría, datos reales, enlaces a fuentes oficiales y la fecha en la que actualizaste la información.',
    examples: {
      dental:
        'Equipo liderado por la Dra. Elena Sáez (Implantología, col. 4600XXXX). Información clínica conforme a las recomendaciones del Consejo General de Dentistas de España. Última revisión: diciembre de 2026.',
      restaurant:
        'Gestión de sala y alérgenos conforme al Reglamento (UE) 1169/2011. Mención en guía local de Triana (edición 2026). Carta y precios revisados el 15 de diciembre de 2026.',
      advisory:
        'Equipo de asesores fiscales y graduados sociales colegiados en Bilbao. Guías contrastadas con la normativa oficial de la Hacienda Foral de Bizkaia (bizkaia.eus). Revisado en diciembre de 2026.',
    },
  },
  {
    heading: '7. Preguntas frecuentes reales (5–8 dudas)',
    instruction:
      'Usa las preguntas literales que recibes por teléfono o WhatsApp y responde en 2–4 frases claras.',
    examples: {
      dental:
        '¿Duele ponerse un implante? Se realiza con anestesia local y protocolo mínimamente invasivo; la molestia posterior suele controlarse con medicación pautada durante 48–72 horas.',
      restaurant:
        '¿Se puede adaptar el menú para celíacos? Sí, disponemos de pan, fritos en freidora independiente y carta detallada de alérgenos; solo necesitas avisarnos al confirmar la reserva.',
      advisory:
        '¿Tenéis que venir a mi oficina o es todo online? Puedes elegir: atendemos en nuestro despacho de Abando (Bilbao) y también gestionamos toda la documentación de forma digital segura.',
    },
  },
];

export const promptLibrary: PromptItem[] = [
  {
    id: 'p1',
    number: '01',
    title: 'Auditoría de claridad de tu empresa',
    goal: 'Detectar ambigüedades, eslóganes vacíos y datos faltantes en tu página de inicio actual.',
    variables: ['NOMBRE_EMPRESA', 'CIUDAD', 'TEXTO_PORTADA'],
    template: `Actúa como un consultor de claridad comercial para pequeñas empresas en España.
Analiza el siguiente texto de la portada de [NOMBRE_EMPRESA] (ubicada en [CIUDAD]).

Texto actual:
"""
[TEXTO_PORTADA]
"""

Responde en un listado breve y directo:
1. ¿Se entiende en 5 segundos qué vende, para quién y dónde trabaja?
2. ¿Qué frases son vagas o suenan a eslogan sin prueba real?
3. ¿Qué datos verificables faltan (horarios, especialidades, rango de precio, equipo, forma de contacto)?
4. Propón una versión alternativa de titular (H1) y primer párrafo de máximo 45 palabras, sin adjetivos exagerados.`,
    usageExample: 'Pega el texto superior de tu web y úsalo en el Módulo 3 para reescribir el primer bloque.',
  },
  {
    id: 'p2',
    number: '02',
    title: 'Identificar preguntas reales de clientes',
    goal: 'Generar las preguntas en lenguaje natural que los usuarios hacen a ChatGPT o Gemini antes de contratarte.',
    variables: ['SERVICIO', 'CIUDAD', 'PERFIL_CLIENTE'],
    template: `Ayúdame a listar 15 preguntas reales en español de España que haría [PERFIL_CLIENTE] en [CIUDAD] antes de contratar [SERVICIO].

Divide la lista en 3 bloques de 5 preguntas:
1. Búsquedas con condiciones concretas (ubicación, urgencia, requisitos o presupuesto).
2. Dudas previas sobre precio, plazos, proceso o qué incluye.
3. Preguntas comparativas («qué diferencia hay entre…», «cuándo conviene…»).

Usa un tono natural de conversación (como preguntaría una persona a ChatGPT), no palabras clave cortadas.`,
    usageExample: 'Usa 10 de estas preguntas para rellenar tu auditoría inicial en el Cuaderno GEO (Módulo 1).',
  },
  {
    id: 'p3',
    number: '03',
    title: 'Investigar subtemas y consultas del sector',
    goal: 'Descubrir los subtemas que deberías cubrir en tus páginas de servicio para responder de forma completa.',
    variables: ['SECTOR', 'SERVICIO', 'ZONA'],
    template: `Para un negocio de [SECTOR] en [ZONA] que ofrece [SERVICIO], enumera los 8 criterios concretos que un cliente compara antes de tomar una decisión (por ejemplo: normativa local, plazos, garantías, compatibilidades, experiencia del equipo, riesgos o letra pequeña).

Para cada criterio indica:
- Qué duda exacta tiene el cliente.
- Qué dato o prueba real debería mostrar la web para responderlo con honestidad.`,
    usageExample: 'Úsalo antes de crear o ampliar una página de servicio en el Módulo 5.',
  },
  {
    id: 'p4',
    number: '04',
    title: 'Borrador de página de servicio citable',
    goal: 'Estructurar una página siguiendo la plantilla de 7 bloques sin inventar datos.',
    variables: ['SERVICIO', 'CIUDAD', 'INCLUYE', 'NO_INCLUYE', 'RANGO_PRECIO', 'EQUIPO'],
    template: `Redacta el borrador de una página de servicio clara y verificable para [SERVICIO] en [CIUDAD].

Datos reales que DEBES respetar (no inventes cifras ni testimonios):
- Incluye: [INCLUYE]
- No incluye: [NO_INCLUYE]
- Criterios / rango de precio: [RANGO_PRECIO]
- Equipo / experiencia: [EQUIPO]

Usa exactamente estas secciones:
1. Resumen directo inicial (3 líneas).
2. Qué incluye y qué no.
3. Para quién es adecuado y para quién no.
4. Proceso paso a paso.
5. Criterios de precio.
6. 5 preguntas frecuentes con respuesta directa.

Tono profesional, cercano y sobrio. Evita palabras vacías como «revolucionario», «soluciones 360°» o «líderes indiscutibles».`,
    usageExample: 'Pega tus datos reales y revisa cada frase antes de publicarla en tu web.',
  },
  {
    id: 'p5',
    number: '05',
    title: 'Redactar preguntas frecuentes útiles desde notas reales',
    goal: 'Convertir dudas sueltas recibidas por WhatsApp o correo en FAQs limpias y directas.',
    variables: ['NOTAS_CLIENTES', 'SERVICIO'],
    template: `A partir de estas dudas y respuestas reales de clientes sobre [SERVICIO]:
"""
[NOTAS_CLIENTES]
"""

Redacta 6 preguntas frecuentes listas para publicar en la web.
Reglas:
- Cada pregunta debe sonar exactamente como habla un cliente real.
- La primera frase de cada respuesta debe contestar directamente (Sí / No / Rango / Depende de X y Y).
- Máximo 3–4 frases por respuesta. No inventes información que no esté en mis notas; señala entre corchetes [DATO PENDIENTE] si falta algo.`,
    usageExample: 'Ideal para transformar 5 minutos de audios o correos en un bloque FAQ útil.',
  },
  {
    id: 'p6',
    number: '06',
    title: 'Mejorar un texto existente para facilitar su lectura',
    goal: 'Transformar párrafos largos y densos en bloques escaneables y precisos.',
    variables: ['TEXTO_ACTUAL'],
    template: `Reescribe el siguiente texto de una web empresarial española para que sea mucho más claro, escaneable y directo, manteniendo el 100 % de los datos reales sin añadir afirmaciones nuevas:

"""
[TEXTO_ACTUAL]
"""

Reglas:
- Elimina paja introductoria y adjetivos grandilocuentes.
- Divide en párrafos de máximo 3 líneas y usa subtítulos o viñetas donde ayude a leer rápido.
- Marca con [REVISAR] cualquier frase que haga una promesa vaga sin respaldo.`,
    usageExample: 'Aplícalo a tu página «Sobre nosotros» o a un servicio antiguo que nunca actualizas.',
  },
  {
    id: 'p7',
    number: '07',
    title: 'Convertir experiencia diaria en contenido original',
    goal: 'Extraer ideas de guías o artículos diferenciadores basadas en casos reales (sin exponer datos personales).',
    variables: ['SECTOR', 'CASO_ANONIMO', 'ERROR_COMUN'],
    template: `Soy responsable de un negocio de [SECTOR] en España. Esta semana hemos resuelto este caso real (anónimo): [CASO_ANONIMO]. El error más frecuente que vemos en clientes antes de llegar es: [ERROR_COMUN].

Propón un guion estructurado para una guía práctica breve (600–800 palabras) que responda esa duda real con ejemplos y criterios claros. Incluye:
- Titular descriptivo sin clickbait.
- 4 subtítulos (H2) en forma de pregunta o paso.
- Qué fuente oficial española convendría enlazar para respaldar la guía.`,
    usageExample: 'Úsalo una vez al mes para crear contenido original que ninguna plantilla de IA puede copiar.',
  },
  {
    id: 'p8',
    number: '08',
    title: 'Detectar oportunidades de contenido local',
    goal: 'Identificar páginas o guías que faltan en tu web frente a las consultas de tu ciudad.',
    variables: ['SERVICIO', 'CIUDAD', 'TEMAS_ACTUALES'],
    template: `Tengo un negocio que ofrece [SERVICIO] en [CIUDAD]. Actualmente mi web solo tiene estas páginas/temas:
[TEMAS_ACTUALES]

Sugiere 6 temas concretos y útiles (no genéricos) que sí aporten valor a clientes locales en [CIUDAD] (normativas autonómicas, estacionalidad, comparativas prácticas, dudas frecuentes o preparación previa). Prioriza los 2 que más pueden ayudar a resolver dudas antes de pedir presupuesto.`,
    usageExample: 'Perfecto para planificar tu calendario trimestral sin publicar artículos irrelevantes.',
  },
  {
    id: 'p9',
    number: '09',
    title: 'Revisión final de rigor y anti-alucinaciones',
    goal: 'Auditar un borrador antes de publicarlo para asegurar honestidad, precisión y cero clichés.',
    variables: ['BORRADOR'],
    template: `Actúa como editor jefe riguroso. Revisa este borrador web antes de publicarlo:
"""
[BORRADOR]
"""

Devuelve una tabla con 3 comprobaciones:
1. Frases que contengan datos, porcentajes o promesas que deberían verificarse con una fuente oficial o matizarse.
2. Frases típicas de texto automático o relleno comercial que deberían simplificarse.
3. Datos prácticos que un cliente echaría de menos para dar el paso de contactar (ubicación, plazo, qué esperar, requisitos).`,
    usageExample: 'Último paso obligatorio antes de publicar cualquier nueva página de servicio en el Módulo 5.',
  },
];

export const thirtyDayPlan: PlanWeek[] = [
  {
    week: 1,
    title: 'Semana 1 — Diagnóstico y acceso técnico',
    objective: 'Conocer la situación real de tu empresa en IA y asegurar que los buscadores pueden leer tu web.',
    outcome: 'Cuaderno GEO con línea base + GSC y Bing Webmaster Tools verificados.',
    tasks: [
      { id: 'w1-d1', day: 'Día 1 (M1)', minutes: 35, task: 'Definir 15 consultas reales sin nombre de marca (servicio, dudas y comparativas).' },
      { id: 'w1-d2', day: 'Día 2 (M1)', minutes: 45, task: 'Probar las consultas en ChatGPT, Gemini, Perplexity y Google AI Overviews.' },
      { id: 'w1-d3', day: 'Día 3 (M1)', minutes: 35, task: 'Registrar presencia, exactitud y competidores citados en el Cuaderno GEO.' },
      { id: 'w1-d4', day: 'Día 4 (M2)', minutes: 30, task: 'Revisar indexación en Search Console y archivo robots.txt (OAI-SearchBot y PerplexityBot).' },
      { id: 'w1-d5', day: 'Día 5 (M2)', minutes: 35, task: 'Verificar propiedad en Bing Webmaster Tools y completar la Checklist técnica.' },
    ],
  },
  {
    week: 2,
    title: 'Semana 2 — Arquitectura y datos estructurados',
    objective: 'Dejar clara la identidad de tu negocio (qué, dónde, quién) y validar LocalBusiness.',
    outcome: 'Portada reescrita, mapa de páginas y marcado LocalBusiness validado sin errores.',
    tasks: [
      { id: 'w2-d1', day: 'Día 6 (M3)', minutes: 40, task: 'Aplicar la regla de los 5 datos al titular y primer bloque de tu página de inicio.' },
      { id: 'w2-d2', day: 'Día 7 (M3)', minutes: 40, task: 'Definir el árbol de servicios principales y revisar la jerarquía H1–H3.' },
      { id: 'w2-d3', day: 'Día 8 (M3)', minutes: 35, task: 'Recopilar 8 preguntas reales de clientes recibidas por WhatsApp, email o teléfono.' },
      { id: 'w2-d4', day: 'Día 9 (M4)', minutes: 45, task: 'Crear la matriz de coherencia NAP (web, Google Business Profile, redes y directorios).' },
      { id: 'w2-d5', day: 'Día 10 (M4)', minutes: 45, task: 'Configurar o revisar LocalBusiness y validar en Rich Results Test y validator.schema.org.' },
    ],
  },
  {
    week: 3,
    title: 'Semana 3 — Contenido citable y reputación local',
    objective: 'Publicar tu primera página de servicio citable y reforzar las señales externas de confianza.',
    outcome: '1 página de servicio optimizada publicada + Google Business Profile al 100 %.',
    tasks: [
      { id: 'w3-d1', day: 'Día 11 (M5)', minutes: 50, task: 'Rellenar los 7 bloques de la Plantilla de página citable para tu servicio estrella.' },
      { id: 'w3-d2', day: 'Día 12 (M5)', minutes: 40, task: 'Añadir 1 fuente oficial verificable, autoría, fecha de revisión y 6 FAQs concretas.' },
      { id: 'w3-d3', day: 'Día 13 (M5)', minutes: 40, task: 'Ejecutar el Prompt #9 de rigor, corregir frases vagas y publicar la página en tu web.' },
      { id: 'w3-d4', day: 'Día 14 (M6)', minutes: 45, task: 'Optimizar Google Business Profile (categoría exacta, servicios, atributos, festivos y fotos).' },
      { id: 'w3-d5', day: 'Día 15 (M6)', minutes: 40, task: 'Preparar enlace corto de reseña y elegir 5 directorios/asociaciones/medios locales legítimos.' },
    ],
  },
  {
    week: 4,
    title: 'Semana 4 — Medición y rutina mensual sostenible',
    objective: 'Instalar el sistema de seguimiento real y planificar el mantenimiento del próximo trimestre.',
    outcome: 'Panel GA4 + GSC + Bing operativo y rutina mensual agendada.',
    tasks: [
      { id: 'w4-d1', day: 'Día 16 (M6)', minutes: 35, task: 'Activar Google Alerts para tu marca y solicitar presencia en las 2 primeras fuentes locales.' },
      { id: 'w4-d2', day: 'Día 17 (M7)', minutes: 40, task: 'Configurar el Custom Channel Group en GA4 con Regex para asistentes de IA.' },
      { id: 'w4-d3', day: 'Día 18 (M7)', minutes: 35, task: 'Registrar datos de GSC (informe generativo) y Bing (AI Performance report).' },
      { id: 'w4-d4', day: 'Día 19 (M7)', minutes: 30, task: 'Añadir «¿Cómo nos conociste?» al formulario de contacto o protocolo de llamadas.' },
      { id: 'w4-d5', day: 'Día 20 (M7)', minutes: 45, task: 'Repetir 10 consultas clave, comparar con Día 3 y agendar tu bloque mensual de 2 horas.' },
    ],
  },
];

export const initialTrackerEntries: TrackerEntry[] = [
  {
    id: 'sample-1',
    date: '2026-12-01',
    query: 'clínica dental en Ruzafa Valencia implantes y financiación',
    platform: 'Perplexity',
    appears: 'Parcial',
    accuracy: 'Incompleto',
    mentionType: 'Solo mención',
    sources: 'Doctoralia, directorio local',
    changesMade: 'Línea base inicial (sin cambios todavía)',
    notes: 'Muestra ejemplo: no enlaza a la página de implantes propia.',
  },
  {
    id: 'sample-2',
    date: '2026-12-01',
    query: 'restaurante en Triana Sevilla terraza tranquila sin gluten',
    platform: 'ChatGPT',
    appears: 'No',
    accuracy: 'Error de datos',
    mentionType: 'Ninguna',
    sources: 'Guía gastronómica local, TripAdvisor',
    changesMade: 'Carta actualmente en PDF sin alérgenos en HTML',
    notes: 'Muestra ejemplo: prioridad pasar carta y alérgenos a HTML.',
  },
  {
    id: 'sample-3',
    date: '2026-12-15',
    query: 'asesoría fiscal en Bilbao TicketBAI autónomos',
    platform: 'Google AI Overviews',
    appears: 'Sí',
    accuracy: 'Correcto',
    mentionType: 'Citación con enlace',
    sources: 'Web propia + bizkaia.eus',
    changesMade: 'Página de servicio actualizada con guía TicketBAI y fuente oficial',
    notes: 'Muestra ejemplo: primera citación verificada tras revisión de estructura.',
  },
];
