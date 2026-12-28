import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  auditChecklist,
  citablePageBlocks,
  promptLibrary,
  thirtyDayPlan,
  initialTrackerEntries,
} from '../src/data/resources.ts';
import { officialSources } from '../src/data/commercial.ts';

const OUT_DIR = path.resolve('public/descargas');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Webgae editorial palette
const COLORS = {
  ink: '#0F172A',
  muted: '#475569',
  subtle: '#64748B',
  accent: '#0F766E',
  accentSoft: '#CCFBF1',
  surface: '#F8FAFC',
  subtleBg: '#F1F5F9',
  border: '#CBD5E1',
  white: '#FFFFFF',
};

// Ensure strings only use WinAnsi-safe glyphs for built-in PDF fonts
function safe(input) {
  if (input == null) return '';
  return String(input)
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2197/g, '')
    .replace(/\u2713|\u2714/g, 'x')
    .replace(/\u2610/g, '[ ]')
    .replace(/\u2014/g, '—')
    .replace(/\u2013/g, '–')
    .replace(/\u2026/g, '...')
    .replace(/\u00a0/g, ' ')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA1-\xFF\u2013\u2014\u20AC]/g, '');
}

function createDoc({ title, category, subtitle, landscape = false }) {
  const doc = new PDFDocument({
    size: 'A4',
    layout: landscape ? 'landscape' : 'portrait',
    margin: 48,
    bufferPages: true,
    info: {
      Title: safe(title),
      Author: 'Webgae.com — Academia abierta',
      Subject: safe(category),
      Keywords: 'GEO, AEO, SEO, pymes, Webgae, inteligencia artificial',
    },
  });

  const left = doc.page.margins.left;
  const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  // Top accent bar
  doc.rect(0, 0, doc.page.width, 6).fill(COLORS.accent);

  // Header brand line
  doc
    .font('Helvetica-Bold')
    .fontSize(8.5)
    .fillColor(COLORS.accent)
    .text('WEBGAE.COM  ·  ACADEMIA ABIERTA DE GEO PARA PYMES', left, 26, {
      continued: true,
      link: 'https://webgae.com/',
    })
    .font('Helvetica')
    .fillColor(COLORS.subtle)
    .text(`    |    ${safe(category.toUpperCase())}`, { link: null });

  // Title block
  doc.y = 48;
  doc
    .font('Helvetica-Bold')
    .fontSize(20)
    .fillColor(COLORS.ink)
    .text(safe(title), left, doc.y, { width: contentWidth, lineGap: 2 });

  if (subtitle) {
    doc.moveDown(0.4);
    doc
      .font('Helvetica')
      .fontSize(10.5)
      .fillColor(COLORS.muted)
      .text(safe(subtitle), left, doc.y, { width: contentWidth, lineGap: 2.5 });
  }

  doc.moveDown(0.7);
  doc
    .moveTo(left, doc.y)
    .lineTo(left + contentWidth, doc.y)
    .lineWidth(1)
    .strokeColor(COLORS.border)
    .stroke();
  doc.moveDown(0.8);

  return { doc, left, contentWidth };
}

function addFooters(doc, docTitle) {
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const left = doc.page.margins.left;
    const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const footerY = doc.page.height - 34;

    doc
      .save()
      .moveTo(left, footerY - 8)
      .lineTo(left + width, footerY - 8)
      .lineWidth(0.5)
      .strokeColor(COLORS.border)
      .stroke()
      .restore();

    doc
      .font('Helvetica')
      .fontSize(8)
      .fillColor(COLORS.subtle)
      .text(
        safe(`${docTitle}  ·  Material gratuito de Webgae.com (revisión dic. 2026)`),
        left,
        footerY,
        { width: width * 0.78, lineBreak: false, link: 'https://webgae.com/' }
      );

    doc
      .font('Helvetica')
      .fontSize(8)
      .fillColor(COLORS.subtle)
      .text(`Página ${i + 1} de ${range.count}`, left + width * 0.78, footerY, {
        width: width * 0.22,
        align: 'right',
        lineBreak: false,
      });
  }
}

function ensureSpace(doc, neededHeight) {
  const bottomLimit = doc.page.height - doc.page.margins.bottom - 18;
  if (doc.y + neededHeight > bottomLimit) {
    doc.addPage();
    doc.rect(0, 0, doc.page.width, 4).fill(COLORS.accent);
    doc.y = doc.page.margins.top;
  }
}

function writePdf(filename, buildFn) {
  return new Promise((resolve, reject) => {
    const outPath = path.join(OUT_DIR, filename);
    const doc = buildFn();
    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);
    stream.on('finish', () => {
      const size = fs.statSync(outPath).size;
      console.log(`Generated ${filename} (${(size / 1024).toFixed(1)} KB)`);
      resolve();
    });
    stream.on('error', reject);
    doc.end();
  });
}

function drawCheckbox(doc, x, y, size = 10) {
  doc
    .save()
    .rect(x, y, size, size)
    .lineWidth(1)
    .strokeColor(COLORS.accent)
    .stroke()
    .restore();
}

function drawSectionHeading(doc, left, width, text, kicker) {
  ensureSpace(doc, 46);
  doc.moveDown(0.5);
  const startY = doc.y;
  doc.rect(left, startY + 2, 3.5, kicker ? 28 : 16).fill(COLORS.accent);
  if (kicker) {
    doc
      .font('Helvetica-Bold')
      .fontSize(7.5)
      .fillColor(COLORS.accent)
      .text(safe(kicker.toUpperCase()), left + 10, startY, { width: width - 10 });
    doc.y += 1;
  }
  doc
    .font('Helvetica-Bold')
    .fontSize(12.5)
    .fillColor(COLORS.ink)
    .text(safe(text), left + 10, doc.y, { width: width - 10 });
  doc.moveDown(0.5);
}

// 1. Auditoría GEO (18 comprobaciones)
async function buildAuditoria() {
  await writePdf('auditoria-geo-webgae.pdf', () => {
    const title = 'Checklist de auditoría GEO (18 comprobaciones)';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Auditoría GEO',
      subtitle:
        'Lista imprimible para diagnosticar cómo entienden y citan tu negocio los buscadores y asistentes de IA antes de empezar las mejoras.',
    });

    const categories = Array.from(new Set(auditChecklist.map((i) => i.category)));

    // Meta fill-in box
    const boxY = doc.y;
    doc
      .roundedRect(left, boxY, contentWidth, 44, 4)
      .fillAndStroke(COLORS.surface, COLORS.border);
    doc
      .font('Helvetica-Bold')
      .fontSize(8.5)
      .fillColor(COLORS.muted)
      .text('EMPRESA / WEB: _____________________________________', left + 12, boxY + 10, {
        width: contentWidth * 0.62,
      })
      .text('FECHA: ____ / ____ / 2026', left + contentWidth * 0.66, boxY + 10, {
        width: contentWidth * 0.3,
      });
    doc
      .font('Helvetica')
      .fontSize(8.5)
      .fillColor(COLORS.subtle)
      .text('RESPONSABLE: _______________________________________', left + 12, boxY + 26, {
        width: contentWidth * 0.62,
      })
      .text('PUNTUACIÓN: ____ / 18', left + contentWidth * 0.66, boxY + 26, {
        width: contentWidth * 0.3,
      });
    doc.y = boxY + 58;

    let count = 0;
    for (const cat of categories) {
      drawSectionHeading(doc, left, contentWidth, cat);
      const items = auditChecklist.filter((i) => i.category === cat);
      for (const item of items) {
        count++;
        doc.font('Helvetica-Bold').fontSize(9.5);
        const checkH = doc.heightOfString(safe(item.check), { width: contentWidth - 28 });
        doc.font('Helvetica').fontSize(8.5);
        const whyH = doc.heightOfString(safe(item.whyItMatters), { width: contentWidth - 28 });
        const rowH = checkH + whyH + 14;
        ensureSpace(doc, rowH);

        const y = doc.y;
        drawCheckbox(doc, left + 2, y + 2, 10);

        const priorityText = `Prioridad: ${item.priority}`;
        doc
          .font('Helvetica-Bold')
          .fontSize(9.5)
          .fillColor(COLORS.ink)
          .text(safe(`${count}. ${item.check}`), left + 20, y, { width: contentWidth - 110 });

        doc
          .font('Helvetica-Bold')
          .fontSize(7.5)
          .fillColor(item.priority === 'Alta' ? COLORS.accent : COLORS.subtle)
          .text(safe(priorityText), left + contentWidth - 86, y + 1, {
            width: 84,
            align: 'right',
          });

        doc.y = y + checkH + 3;
        doc
          .font('Helvetica')
          .fontSize(8.5)
          .fillColor(COLORS.muted)
          .text(safe(item.whyItMatters), left + 20, doc.y, {
            width: contentWidth - 24,
            lineGap: 1.5,
          });

        doc.moveDown(0.35);
        doc
          .moveTo(left + 20, doc.y)
          .lineTo(left + contentWidth, doc.y)
          .lineWidth(0.4)
          .strokeColor(COLORS.border)
          .stroke();
        doc.moveDown(0.45);
      }
    }

    ensureSpace(doc, 65);
    doc.moveDown(0.4);
    const noteY = doc.y;
    doc
      .roundedRect(left, noteY, contentWidth, 54, 4)
      .fillAndStroke(COLORS.subtleBg, COLORS.border);
    doc
      .font('Helvetica-Bold')
      .fontSize(8.5)
      .fillColor(COLORS.ink)
      .text('Notas y próximas acciones prioritarias', left + 12, noteY + 10);
    doc
      .moveTo(left + 12, noteY + 30)
      .lineTo(left + contentWidth - 12, noteY + 30)
      .lineWidth(0.5)
      .strokeColor(COLORS.border)
      .stroke();
    doc
      .moveTo(left + 12, noteY + 44)
      .lineTo(left + contentWidth - 12, noteY + 44)
      .lineWidth(0.5)
      .strokeColor(COLORS.border)
      .stroke();

    addFooters(doc, title);
    return doc;
  });
}

// 2. Plantilla de página de servicio citable + 3 ejemplos
async function buildPlantillaCitable() {
  await writePdf('plantilla-pagina-citable-webgae.pdf', () => {
    const title = 'Plantilla de página de servicio citable';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Plantillas',
      subtitle:
        'Estructura reutilizable de 7 bloques con ejemplos reales para clínica dental (Valencia), restaurante (Sevilla) y gestoría (Bilbao).',
    });

    const sectors = [
      { key: 'dental', label: 'Clínica dental (Valencia)' },
      { key: 'restaurant', label: 'Restaurante (Sevilla)' },
      { key: 'advisory', label: 'Gestoría (Bilbao)' },
    ];

    citablePageBlocks.forEach((block, idx) => {
      drawSectionHeading(doc, left, contentWidth, block.heading, `Bloque ${idx + 1} de 7`);
      doc
        .font('Helvetica-Oblique')
        .fontSize(9.5)
        .fillColor(COLORS.muted)
        .text(safe(block.instruction), left, doc.y, { width: contentWidth, lineGap: 2 });
      doc.moveDown(0.5);

      for (const s of sectors) {
        const text = block.examples[s.key];
        doc.font('Helvetica').fontSize(9);
        const h = doc.heightOfString(safe(text), { width: contentWidth - 24, lineGap: 1.5 });
        const boxH = h + 28;
        ensureSpace(doc, boxH + 6);

        const y = doc.y;
        doc
          .roundedRect(left, y, contentWidth, boxH, 3)
          .fillAndStroke(COLORS.surface, COLORS.border);
        doc
          .font('Helvetica-Bold')
          .fontSize(8.2)
          .fillColor(COLORS.accent)
          .text(safe(s.label), left + 12, y + 8, { width: contentWidth - 24 });
        doc
          .font('Helvetica')
          .fontSize(9)
          .fillColor(COLORS.ink)
          .text(safe(text), left + 12, y + 20, { width: contentWidth - 24, lineGap: 1.5 });
        doc.y = y + boxH + 7;
      }
      doc.moveDown(0.3);
    });

    addFooters(doc, title);
    return doc;
  });
}

// 3. Plantilla robots.txt y correo técnico
async function buildRobots() {
  await writePdf('plantilla-robots-y-correo-tecnico.pdf', () => {
    const title = 'Plantilla de robots.txt y correo técnico';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Plantillas',
      subtitle:
        'Ejemplo orientativo para permitir rastreadores de búsqueda en IA y modelo de correo listo para enviar a tu desarrollador o proveedor web.',
    });

    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLORS.muted)
      .text(
        safe(
          'Aviso: revisa siempre estas reglas con tu desarrollador, agencia o proveedor de hosting antes de modificar el archivo robots.txt en producción.'
        ),
        left,
        doc.y,
        { width: contentWidth, lineGap: 2 }
      );
    doc.moveDown(0.8);

    drawSectionHeading(doc, left, contentWidth, '1. Ejemplo de reglas en robots.txt', 'Archivo técnico');
    const robotsSnippet = [
      '# Permite rastreadores de búsqueda y citas en IA',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      '',
      'User-agent: PerplexityBot',
      'Allow: /',
      '',
      '# Opcional: restringe uso para entrenamiento de modelos sin bloquear búsqueda',
      '# User-agent: GPTBot',
      '# Disallow: /',
      '#',
      '# User-agent: Google-Extended',
      '# Disallow: /',
    ].join('\n');

    doc.font('Courier').fontSize(9);
    const codeH = doc.heightOfString(safe(robotsSnippet), { width: contentWidth - 28, lineGap: 2 }) + 26;
    ensureSpace(doc, codeH);
    const codeY = doc.y;
    doc.roundedRect(left, codeY, contentWidth, codeH, 4).fillAndStroke(COLORS.subtleBg, COLORS.border);
    doc
      .font('Courier')
      .fontSize(9)
      .fillColor(COLORS.ink)
      .text(safe(robotsSnippet), left + 14, codeY + 13, { width: contentWidth - 28, lineGap: 2 });
    doc.y = codeY + codeH + 16;

    drawSectionHeading(
      doc,
      left,
      contentWidth,
      '2. Plantilla de correo para tu proveedor web',
      'Listo para copiar y enviar'
    );

    const emailLines = [
      'Asunto: Revisión de rastreadores de búsqueda IA en robots.txt y datos LocalBusiness',
      '',
      'Hola,',
      '',
      'Estoy aplicando una revisión básica de visibilidad en buscadores y asistentes de IA para nuestra web.',
      '',
      '¿Podríais confirmar estos 3 puntos cuando tengáis un momento?',
      '',
      '1. Que nuestro archivo robots.txt y el cortafuegos/WAF permiten el acceso a OAI-SearchBot (ChatGPT Search) y PerplexityBot.',
      '2. Que nuestras páginas principales de servicios están indexadas y sin etiqueta noindex.',
      '3. Que el marcado Schema.org de tipo LocalBusiness (o nuestro subtipo sectorial) coincide exactamente con nuestros horarios, dirección y teléfono visibles.',
      '',
      'Muchas gracias.',
    ].join('\n');

    doc.font('Helvetica').fontSize(10);
    const emailH = doc.heightOfString(safe(emailLines), { width: contentWidth - 28, lineGap: 2.5 }) + 28;
    ensureSpace(doc, emailH);
    const emailY = doc.y;
    doc.roundedRect(left, emailY, contentWidth, emailH, 4).fillAndStroke(COLORS.surface, COLORS.border);
    doc
      .font('Helvetica')
      .fontSize(10)
      .fillColor(COLORS.ink)
      .text(safe(emailLines), left + 14, emailY + 14, { width: contentWidth - 28, lineGap: 2.5 });
    doc.y = emailY + emailH + 18;

    drawSectionHeading(doc, left, contentWidth, 'Diferencia rápida entre rastreadores', 'Referencia');
    const bots = [
      ['OAI-SearchBot', 'Búsqueda y citas en ChatGPT Search (recomendado permitir).'],
      ['GPTBot', 'Recopilación para entrenamiento de modelos de OpenAI (opcional restringir).'],
      ['PerplexityBot', 'Indexación de fuentes para respuestas en Perplexity (recomendado permitir).'],
      ['Google-Extended', 'Control para entrenamiento/grounding de Gemini; no afecta a Google Search clásico.'],
    ];
    for (const [bot, desc] of bots) {
      ensureSpace(doc, 22);
      const y = doc.y;
      doc.font('Courier-Bold').fontSize(8.8).fillColor(COLORS.accent).text(safe(bot), left + 4, y, { width: 120 });
      doc.font('Helvetica').fontSize(9).fillColor(COLORS.muted).text(safe(desc), left + 128, y, { width: contentWidth - 132 });
      doc.moveDown(0.5);
    }

    addFooters(doc, title);
    return doc;
  });
}

// 4. Biblioteca de 9 prompts GEO
async function buildPrompts() {
  await writePdf('biblioteca-prompts-geo-webgae.pdf', () => {
    const title = 'Biblioteca de 9 prompts GEO para pymes';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Prompts',
      subtitle:
        'Los 9 prompts del curso listos para copiar en ChatGPT, Gemini o Claude. Sustituye los campos entre corchetes por los datos reales de tu negocio.',
    });

    for (const p of promptLibrary) {
      doc.font('Courier').fontSize(8.3);
      const tplH = doc.heightOfString(safe(p.template), { width: contentWidth - 24, lineGap: 1.5 });
      const needed = 70 + tplH;
      if (needed < 360) ensureSpace(doc, needed);
      else ensureSpace(doc, 110);

      drawSectionHeading(doc, left, contentWidth, p.title, `Prompt ${p.number} de 9`);
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(COLORS.muted)
        .text(safe(`Objetivo: ${p.goal}`), left, doc.y, { width: contentWidth, lineGap: 1.5 });
      if (p.variables && p.variables.length) {
        doc.moveDown(0.2);
        doc
          .font('Helvetica-Bold')
          .fontSize(8)
          .fillColor(COLORS.subtle)
          .text(safe(`Variables editables: ${p.variables.join(', ')}`), left, doc.y, {
            width: contentWidth,
          });
      }
      doc.moveDown(0.4);

      const boxH = tplH + 20;
      ensureSpace(doc, Math.min(boxH + 10, 620));
      const yNow = doc.y;
      doc.roundedRect(left, yNow, contentWidth, boxH, 4).fillAndStroke(COLORS.subtleBg, COLORS.border);
      doc
        .font('Courier')
        .fontSize(8.3)
        .fillColor(COLORS.ink)
        .text(safe(p.template), left + 12, yNow + 10, { width: contentWidth - 24, lineGap: 1.5 });
      doc.y = yNow + boxH + 6;

      if (p.usageExample) {
        doc
          .font('Helvetica-Oblique')
          .fontSize(8.2)
          .fillColor(COLORS.subtle)
          .text(safe(`Consejo de uso: ${p.usageExample}`), left, doc.y, {
            width: contentWidth,
            lineGap: 1.5,
          });
      }
      doc.moveDown(0.7);
    }

    addFooters(doc, title);
    return doc;
  });
}

// 5. Cuaderno de seguimiento GEO (Landscape A4 table)
async function buildCuaderno() {
  await writePdf('cuaderno-seguimiento-geo-webgae.pdf', () => {
    const title = 'Cuaderno de seguimiento GEO';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Hojas de seguimiento',
      subtitle:
        'Plantilla imprimible para registrar tus consultas mensuales sin nombre de marca, comprobar exactitud y anotar fuentes citadas en ChatGPT, Gemini, Perplexity y Google AI Overviews.',
      landscape: true,
    });

    const cols = [
      { label: 'Fecha', width: 58 },
      { label: 'Consulta real', width: 148 },
      { label: 'Plataforma', width: 82 },
      { label: '¿Aparece?', width: 56 },
      { label: 'Exactitud', width: 58 },
      { label: 'Tipo mención', width: 72 },
      { label: 'Fuentes citadas', width: 112 },
      { label: 'Cambios realizados / Notas', width: contentWidth - (58 + 148 + 82 + 56 + 58 + 72 + 112) },
    ];

    function drawTableHeader() {
      const y = doc.y;
      doc.rect(left, y, contentWidth, 24).fill(COLORS.accent);
      let x = left;
      for (const col of cols) {
        doc
          .font('Helvetica-Bold')
          .fontSize(7.6)
          .fillColor(COLORS.white)
          .text(safe(col.label), x + 5, y + 8, { width: col.width - 10, lineBreak: false });
        x += col.width;
      }
      doc.y = y + 24;
    }

    drawTableHeader();

    // Example rows from src/data/resources.ts
    for (let idx = 0; idx < initialTrackerEntries.length; idx++) {
      const entry = initialTrackerEntries[idx];
      const vals = [
        entry.date,
        entry.query,
        entry.platform,
        entry.appears,
        entry.accuracy,
        entry.mentionType,
        entry.sources,
        [entry.changesMade, entry.notes].filter(Boolean).join(' · '),
      ];
      doc.font('Helvetica').fontSize(7.4);
      const maxH = Math.max(
        26,
        ...vals.map((v, i) => doc.heightOfString(safe(v), { width: cols[i].width - 10 }) + 12)
      );
      ensureSpace(doc, maxH);
      const y = doc.y;
      doc
        .rect(left, y, contentWidth, maxH)
        .fillAndStroke(idx % 2 === 0 ? COLORS.surface : COLORS.white, COLORS.border);
      let x = left;
      vals.forEach((v, i) => {
        doc
          .font(i === 0 ? 'Helvetica-Bold' : 'Helvetica')
          .fontSize(7.4)
          .fillColor(COLORS.ink)
          .text(safe(v), x + 5, y + 6, { width: cols[i].width - 10, lineGap: 1.2 });
        x += cols[i].width;
      });
      doc.y = y + maxH;
    }

    // Blank printable rows
    for (let r = 0; r < 10; r++) {
      const rowH = 30;
      if (doc.y + rowH > doc.page.height - doc.page.margins.bottom - 18) {
        doc.addPage();
        doc.rect(0, 0, doc.page.width, 4).fill(COLORS.accent);
        doc.y = doc.page.margins.top;
        drawTableHeader();
      }
      const y = doc.y;
      doc.rect(left, y, contentWidth, rowH).fillAndStroke(COLORS.white, COLORS.border);
      let x = left;
      for (let i = 0; i < cols.length; i++) {
        if (i > 0) {
          doc
            .moveTo(x, y)
            .lineTo(x, y + rowH)
            .lineWidth(0.4)
            .strokeColor(COLORS.border)
            .stroke();
        }
        x += cols[i].width;
      }
      doc.y = y + rowH;
    }

    doc.moveDown(0.7);
    doc
      .font('Helvetica')
      .fontSize(8.2)
      .fillColor(COLORS.muted)
      .text(
        safe(
          'Consejo: las 3 primeras filas son ejemplos orientativos (clínica, restaurante y gestoría). Repite las mismas consultas cada 30 días sin personalizar tu historial y compara exactitud y citaciones.'
        ),
        left,
        doc.y,
        { width: contentWidth }
      );

    addFooters(doc, title);
    return doc;
  });
}

// 6. Plan de implementación de 30 días
async function buildPlan30() {
  await writePdf('plan-30-dias-geo-webgae.pdf', () => {
    const title = 'Plan de acción de 30 días (4 semanas)';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Plan de implementación de 30 días',
      subtitle:
        'Hoja de ruta práctica en 20 sesiones cortas (30 a 50 minutos) para aplicar todos los módulos del curso sobre tu negocio real.',
    });

    for (const week of thirtyDayPlan) {
      drawSectionHeading(doc, left, contentWidth, week.title, `Semana ${week.week} de 4`);
      doc
        .font('Helvetica')
        .fontSize(9.2)
        .fillColor(COLORS.muted)
        .text(safe(`Objetivo: ${week.objective}`), left, doc.y, { width: contentWidth, lineGap: 1.5 });
      doc.moveDown(0.2);
      doc
        .font('Helvetica-Bold')
        .fontSize(8.6)
        .fillColor(COLORS.accent)
        .text(safe(`Entregable: ${week.outcome}`), left, doc.y, { width: contentWidth });
      doc.moveDown(0.5);

      for (const task of week.tasks) {
        doc.font('Helvetica').fontSize(9);
        const lineText = `${task.day} (${task.minutes} min): ${task.task}`;
        const h = doc.heightOfString(safe(lineText), { width: contentWidth - 26, lineGap: 1.5 });
        ensureSpace(doc, h + 10);
        const y = doc.y;
        drawCheckbox(doc, left + 2, y + 1, 10);
        doc
          .font('Helvetica-Bold')
          .fontSize(9)
          .fillColor(COLORS.ink)
          .text(safe(`${task.day} (${task.minutes} min): `), left + 20, y, {
            width: contentWidth - 22,
            continued: true,
          })
          .font('Helvetica')
          .fillColor(COLORS.muted)
          .text(safe(task.task), { lineGap: 1.5 });
        doc.moveDown(0.45);
      }
      doc.moveDown(0.35);
    }

    addFooters(doc, title);
    return doc;
  });
}

// 7. Fuentes oficiales GEO 2026
async function buildFuentes() {
  await writePdf('fuentes-oficiales-geo-2026.pdf', () => {
    const title = 'Índice de fuentes oficiales GEO (2026)';
    const { doc, left, contentWidth } = createDoc({
      title,
      category: 'Documentación complementaria',
      subtitle:
        'Referencias primarias y oficiales consultadas para elaborar los 7 módulos y las plantillas del curso. Última revisión: diciembre de 2026.',
    });

    for (const s of officialSources) {
      doc.font('Helvetica').fontSize(8.8);
      const noteH = doc.heightOfString(safe(s.statusNote), { width: contentWidth - 24, lineGap: 1.5 });
      const cardH = noteH + 60;
      ensureSpace(doc, cardH + 8);

      const y = doc.y;
      doc.roundedRect(left, y, contentWidth, cardH, 4).fillAndStroke(COLORS.surface, COLORS.border);

      doc
        .font('Helvetica-Bold')
        .fontSize(9.8)
        .fillColor(COLORS.ink)
        .text(safe(s.entity), left + 12, y + 9, { width: contentWidth * 0.65 });

      doc
        .font('Helvetica-Bold')
        .fontSize(7.6)
        .fillColor(COLORS.accent)
        .text(safe(`Revisión: ${s.reviewCycle}`), left + contentWidth * 0.65, y + 10, {
          width: contentWidth * 0.35 - 12,
          align: 'right',
        });

      doc
        .font('Helvetica-Bold')
        .fontSize(8.3)
        .fillColor(COLORS.subtle)
        .text(safe(s.topic), left + 12, y + 23, { width: contentWidth - 24 });

      doc
        .font('Helvetica')
        .fontSize(8.8)
        .fillColor(COLORS.muted)
        .text(safe(s.statusNote), left + 12, y + 36, { width: contentWidth - 24, lineGap: 1.5 });

      const linkY = y + 36 + noteH + 7;
      doc
        .font('Helvetica')
        .fontSize(7.8)
        .fillColor(COLORS.accent)
        .text(safe(s.url), left + 12, linkY, {
          width: contentWidth - 24,
          link: s.url,
          underline: true,
          lineBreak: false,
        });
      doc.y = y + cardH + 10;
    }

    addFooters(doc, title);
    return doc;
  });
}

async function main() {
  await buildAuditoria();
  await buildPlantillaCitable();
  await buildRobots();
  await buildPrompts();
  await buildCuaderno();
  await buildPlan30();
  await buildFuentes();
  console.log('All 7 PDFs generated successfully in public/descargas/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
