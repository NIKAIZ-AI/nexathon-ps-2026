import { jsPDF } from 'jspdf';
import { siteConfig, SUGGESTED_RUBRIC } from '../config/siteConfig';
import { type ProblemStatement } from '../data/problemStatements';

export interface DownloadResult {
  ok: boolean;
  filename?: string;
  error?: string;
}

function addPageHeaderFooter(
  doc: jsPDF,
  pageNumber: number,
  totalPages: number,
  headerLabel: string,
) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setDrawColor(139, 92, 246);
  doc.setLineWidth(0.35);
  doc.line(16, 14, pageWidth - 16, 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text(headerLabel, 16, 11.5);
  doc.text(`${siteConfig.finaleDateLabel} · IST`, pageWidth - 16, 11.5, {
    align: 'right',
  });

  doc.setDrawColor(209, 213, 219);
  doc.line(16, pageHeight - 13, pageWidth - 16, pageHeight - 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(107, 114, 128);
  doc.text(
    `${siteConfig.organiser} · ${siteConfig.venueFull}`,
    16,
    pageHeight - 8.5,
  );
  doc.text(`Page ${pageNumber} of ${totalPages}`, pageWidth - 16, pageHeight - 8.5, {
    align: 'right',
  });
}

function renderWrappedSection(
  doc: jsPDF,
  label: string,
  body: string,
  x: number,
  y: number,
  maxWidth: number,
  pageHeight: number,
  onNewPage: () => number,
): number {
  let cursorY = y;
  if (cursorY > pageHeight - 30) {
    cursorY = onNewPage();
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(109, 40, 217);
  doc.text(label, x, cursorY);
  cursorY += 5.2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(31, 41, 55);
  const lines = doc.splitTextToSize(body, maxWidth) as string[];

  for (const line of lines) {
    if (cursorY > pageHeight - 19) {
      cursorY = onNewPage();
    }
    doc.text(line, x, cursorY);
    cursorY += 4.8;
  }

  return cursorY + 3.5;
}

export function downloadChallengePdf(statement: ProblemStatement): DownloadResult {
  try {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginX = 16;
    const contentWidth = pageWidth - marginX * 2;

    const addNextPage = () => {
      doc.addPage();
      return 22;
    };

    let y = 22;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(139, 92, 246);
    doc.text(
      `${siteConfig.eventName} · ${siteConfig.organiser} · ${siteConfig.finaleDateLabel}`,
      marginX,
      y,
    );
    y += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(17, 24, 39);
    doc.text(`${statement.id}: ${statement.title}`, marginX, y);
    y += 7.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(55, 65, 81);
    doc.text(
      `Domain: ${statement.domain}  |  Difficulty: ${statement.difficulty}  |  Category: ${statement.mode}`,
      marginX,
      y,
    );
    y += 4;

    doc.setDrawColor(229, 231, 235);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 8;

    y = renderWrappedSection(
      doc,
      'The problem',
      statement.problem,
      marginX,
      y,
      contentWidth,
      pageHeight,
      addNextPage,
    );
    y = renderWrappedSection(
      doc,
      'What to build',
      statement.whatToBuild,
      marginX,
      y,
      contentWidth,
      pageHeight,
      addNextPage,
    );
    y = renderWrappedSection(
      doc,
      'Expected demonstration',
      statement.expectedDemo,
      marginX,
      y,
      contentWidth,
      pageHeight,
      addNextPage,
    );

    if (y > pageHeight - 54) {
      y = addNextPage();
    }
    doc.setDrawColor(229, 231, 235);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 7;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text('Suggested judging rubric / 100 marks', marginX, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(55, 65, 81);
    doc.text(
      `${siteConfig.finaleModeLabel}: ${siteConfig.finaleDateLabel}, ${siteConfig.finaleTimeLabel} at ${siteConfig.venueFull}.`,
      marginX,
      y,
    );
    y += 5.5;

    for (const item of SUGGESTED_RUBRIC) {
      if (y > pageHeight - 19) {
        y = addNextPage();
      }
      doc.text(`• ${item.criterion}: ${item.weight}`, marginX + 2, y);
      y += 4.8;
    }

    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      addPageHeaderFooter(
        doc,
        i,
        totalPages,
        `${siteConfig.eventName} · ${statement.id} — ${statement.title}`,
      );
    }

    const filename = `Nexathon_2026_${statement.id}.pdf`;
    doc.save(filename);
    return { ok: true, filename };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : 'Failed to generate challenge PDF.',
    };
  }
}

export function downloadOfficialPdf(): DownloadResult {
  try {
    if (typeof document === 'undefined') {
      return { ok: false, error: 'Browser document unavailable for download.' };
    }
    const anchor = document.createElement('a');
    anchor.href = siteConfig.officialPdfPath;
    anchor.download = siteConfig.fullBookletFilename;
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    return { ok: true, filename: siteConfig.fullBookletFilename };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : 'Failed to trigger official PDF download.',
    };
  }
}

// Backwards-compatible alias
export const downloadFullBookletPdf = downloadOfficialPdf;

export function formatStatementAsText(statement: ProblemStatement): string {
  return [
    `${siteConfig.eventName} — ${statement.id}: ${statement.title}`,
    `Domain: ${statement.domain}`,
    `Difficulty: ${statement.difficulty} | Category: ${statement.mode}`,
    '',
    `The problem: ${statement.problem}`,
    '',
    `What to build: ${statement.whatToBuild}`,
    '',
    `Expected demonstration: ${statement.expectedDemo}`,
  ].join('\n');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}
