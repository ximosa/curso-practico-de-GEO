export type DownloadCategory =
  | 'Auditoría GEO'
  | 'Plantillas'
  | 'Prompts'
  | 'Hojas de seguimiento'
  | 'Plan de implementación de 30 días'
  | 'Documentación complementaria';

export interface DownloadableResource {
  id: string;
  category: DownloadCategory;
  title: string;
  description: string;
  format: string;
  filePath: string;
  fileName: string;
  relatedModules: string[];
}

export interface PendingResource {
  title: string;
  category: DownloadCategory;
  reason: string;
}

export const downloadCategories: DownloadCategory[] = [
  'Auditoría GEO',
  'Plantillas',
  'Prompts',
  'Hojas de seguimiento',
  'Plan de implementación de 30 días',
  'Documentación complementaria',
];

export const downloadableResources: DownloadableResource[] = [
  {
    id: 'dl-auditoria',
    category: 'Auditoría GEO',
    title: 'Checklist de auditoría GEO (18 comprobaciones)',
    description:
      'Documento PDF listo para imprimir, marcar con bolígrafo o compartir con tu equipo antes de iniciar las mejoras.',
    format: 'PDF (.pdf)',
    filePath: '/descargas/auditoria-geo-webgae.pdf',
    fileName: 'auditoria-geo-webgae.pdf',
    relatedModules: ['modulo-1', 'modulo-2'],
  },
  {
    id: 'dl-plantilla-citable',
    category: 'Plantillas',
    title: 'Plantilla de página de servicio citable + 3 ejemplos',
    description:
      'Estructura de 7 bloques en PDF con textos reales para clínica dental (Valencia), restaurante (Sevilla) y gestoría (Bilbao).',
    format: 'PDF (.pdf)',
    filePath: '/descargas/plantilla-pagina-citable-webgae.pdf',
    fileName: 'plantilla-pagina-citable-webgae.pdf',
    relatedModules: ['modulo-3', 'modulo-5'],
  },
  {
    id: 'dl-checklist-robots',
    category: 'Plantillas',
    title: 'Ejemplo de archivo robots.txt y correo para tu proveedor web',
    description:
      'Guía PDF lista para copiar y enviar a tu desarrollador o agencia si necesitas permitir rastreadores de búsqueda IA.',
    format: 'PDF (.pdf)',
    filePath: '/descargas/plantilla-robots-y-correo-tecnico.pdf',
    fileName: 'plantilla-robots-y-correo-tecnico.pdf',
    relatedModules: ['modulo-2', 'modulo-4'],
  },
  {
    id: 'dl-prompts',
    category: 'Prompts',
    title: 'Biblioteca completa de 9 prompts GEO para ChatGPT y Gemini',
    description:
      'Los 9 prompts maquetados en PDF con variables editables e instrucciones de uso para auditar claridad, redactar páginas y evitar clichés.',
    format: 'PDF (.pdf)',
    filePath: '/descargas/biblioteca-prompts-geo-webgae.pdf',
    fileName: 'biblioteca-prompts-geo-webgae.pdf',
    relatedModules: ['modulo-1', 'modulo-3', 'modulo-5'],
  },
  {
    id: 'dl-cuaderno-csv',
    category: 'Hojas de seguimiento',
    title: 'Cuaderno de seguimiento GEO (tabla imprimible)',
    description:
      'Plantilla apaisada en PDF con 3 ejemplos reales y filas en blanco para registrar consultas, plataformas, exactitud y citaciones.',
    format: 'PDF (.pdf)',
    filePath: '/descargas/cuaderno-seguimiento-geo-webgae.pdf',
    fileName: 'cuaderno-seguimiento-geo-webgae.pdf',
    relatedModules: ['modulo-1', 'modulo-7'],
  },
  {
    id: 'dl-plan-30',
    category: 'Plan de implementación de 30 días',
    title: 'Plan de acción de 30 días (4 semanas · 20 sesiones)',
    description:
      'Hoja de ruta práctica en PDF con casillas de verificación en bloques de 30 a 50 minutos para aplicar todos los módulos.',
    format: 'PDF (.pdf)',
    filePath: '/descargas/plan-30-dias-geo-webgae.pdf',
    fileName: 'plan-30-dias-geo-webgae.pdf',
    relatedModules: ['modulo-1', 'modulo-2', 'modulo-3', 'modulo-4', 'modulo-5', 'modulo-6', 'modulo-7'],
  },
  {
    id: 'dl-fuentes',
    category: 'Documentación complementaria',
    title: 'Índice de fuentes oficiales y calendario de revisión (2026)',
    description:
      'PDF con enlaces clicables a Google Search Central, OpenAI, Perplexity, Bing Webmaster Tools, Schema.org y GA4.',
    format: 'PDF (.pdf)',
    filePath: '/descargas/fuentes-oficiales-geo-2026.pdf',
    fileName: 'fuentes-oficiales-geo-2026.pdf',
    relatedModules: ['modulo-2', 'modulo-4', 'modulo-7'],
  },
];

export const pendingResources: PendingResource[] = [
  {
    title: '27 vídeos grabados de las lecciones',
    category: 'Documentación complementaria',
    reason: 'Actualmente están publicados los guiones completos listos para grabar; cuando cada vídeo esté subido, se añadirá su campo videoUrl en src/data/course.ts.',
  },
  {
    title: 'Capturas de pantalla anotadas de GSC, Bing AI Performance y GA4',
    category: 'Documentación complementaria',
    reason: 'Deben capturarse sobre propiedades reales anonimizadas antes de grabar los módulos 2 y 7 para reflejar siempre la interfaz vigente.',
  },
  {
    title: 'Anexo descargable para pymes sin página web (solo GBP)',
    category: 'Auditoría GEO',
    reason: 'Recomendado como PDF adicional para negocios que todavía no disponen de dominio propio ni CMS.',
  },
];
