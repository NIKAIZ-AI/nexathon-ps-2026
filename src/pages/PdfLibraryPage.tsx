import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { downloadOfficialPdf } from '../services/DownloadService';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export default function PdfLibraryPage() {
  const viewerShellRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);

  const [numPages, setNumPages] = useState<number>(siteConfig.officialPageCount);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1.15);
  const [loadingDoc, setLoadingDoc] = useState<boolean>(true);
  const [renderingPage, setRenderingPage] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoadingDoc(true);
    setLoadError(null);

    const loadingTask = pdfjsLib.getDocument({
      url: siteConfig.officialPdfPath,
    });
    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }
        pdfDocRef.current = doc;
        setNumPages(doc.numPages);
        setLoadingDoc(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadingDoc(false);
        setLoadError(
          err instanceof Error
            ? `Unable to load embedded PDF viewer: ${err.message}`
            : 'Unable to load embedded PDF viewer.',
        );
      });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      void loadingTask.destroy();
      pdfDocRef.current = null;
    };
  }, []);

  useEffect(() => {
    const doc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!doc || !canvas || loadingDoc) return;

    let cancelled = false;
    setRenderingPage(true);

    doc
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled) return;
        const containerWidth = Math.max(
          280,
          (viewerShellRef.current?.clientWidth ?? 800) - 48,
        );
        const baseViewport = page.getViewport({ scale: 1 });
        const responsiveFitScale = Math.min(
          zoom,
          containerWidth / baseViewport.width,
        );
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: responsiveFitScale });

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);

        renderTaskRef.current?.cancel();
        const task = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        renderTaskRef.current = task;
        return task.promise;
      })
      .then(() => {
        if (!cancelled) setRenderingPage(false);
      })
      .catch((err) => {
        if (
          !cancelled &&
          err &&
          typeof err === 'object' &&
          'name' in err &&
          err.name !== 'RenderingCancelledException'
        ) {
          setRenderingPage(false);
        }
      });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
    };
  }, [pageNumber, zoom, loadingDoc]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = viewerShellRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
            {siteConfig.officialEditionLabel} · {siteConfig.officialPageCount}{' '}
            Pages
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            Official PDF Library
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
            Read or download the exact NEXATHON 2026 Problem Statement Bank PDF
            distributed by {siteConfig.organiser}, {siteConfig.venueFull}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={siteConfig.officialPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
          >
            <ExternalLink className="h-4 w-4 text-[#B794F6]" />
            <span>Open Native PDF</span>
          </a>
          <button
            type="button"
            onClick={() => downloadOfficialPdf()}
            className="btn-primary-sweep inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold text-[#FFFFFF]"
          >
            <Download className="h-4 w-4" />
            <span>Download Official PDF</span>
          </button>
        </div>
      </div>

      {/* Document Info Metadata Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-4">
          <p className="font-mono-tech text-[11px] text-[#A1A1AA] uppercase">
            File Name
          </p>
          <p className="mt-1 truncate text-sm font-semibold text-[#FFFFFF]">
            {siteConfig.fullBookletFilename}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-4">
          <p className="font-mono-tech text-[11px] text-[#A1A1AA] uppercase">
            Document Scope
          </p>
          <p className="mt-1 text-sm font-semibold text-[#FFFFFF]">
            30 Challenges (PS-01 to PS-30)
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-4">
          <p className="font-mono-tech text-[11px] text-[#A1A1AA] uppercase">
            Length
          </p>
          <p className="mt-1 text-sm font-semibold text-[#B794F6]">
            {numPages} Pages · {siteConfig.officialEditionLabel}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-4">
          <p className="font-mono-tech text-[11px] text-[#A1A1AA] uppercase">
            Issuing Body
          </p>
          <p className="mt-1 text-sm font-semibold text-[#FFFFFF]">
            {siteConfig.organiser} · {siteConfig.institution}
          </p>
        </div>
      </div>

      {/* Interactive PDF Viewer Container */}
      <div
        ref={viewerShellRef}
        className={`rounded-2xl border border-white/15 bg-[#0D0B14] ${
          isFullscreen ? 'fixed inset-0 z-50 flex flex-col rounded-none p-4' : ''
        }`}
      >
        {/* Viewer Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#B794F6]" />
            <span className="font-mono-tech text-xs font-semibold text-[#FFFFFF]">
              Page {pageNumber} of {numPages}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              disabled={pageNumber <= 1}
              aria-label="Previous PDF page"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 bg-[#050507] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>

            <label htmlFor="pdf-page-select" className="sr-only">
              Jump to PDF page
            </label>
            <select
              id="pdf-page-select"
              value={pageNumber}
              onChange={(e) => setPageNumber(Number(e.target.value))}
              className="min-h-[38px] rounded-lg border border-white/15 bg-[#050507] px-2.5 py-1 text-xs text-[#FFFFFF]"
            >
              {Array.from({ length: numPages }, (_, i) => i + 1).map((pg) => (
                <option key={pg} value={pg}>
                  Page {pg}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
              disabled={pageNumber >= numPages}
              aria-label="Next PDF page"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 bg-[#050507] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="mx-1 h-5 w-px bg-white/10" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out PDF"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#050507] text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[48px] text-center font-mono-tech text-xs text-[#A1A1AA]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.0, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in PDF"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#050507] text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen reading mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#050507] text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Rendered Canvas Area */}
        <div
          className={`flex flex-col items-center justify-center overflow-auto bg-[#050507]/85 p-4 sm:p-6 ${
            isFullscreen ? 'flex-1' : 'min-h-[520px]'
          }`}
        >
          {loadError ? (
            <div className="max-w-lg text-center">
              <p className="text-sm font-semibold text-[#FF244F]">{loadError}</p>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                You can open or download the official document directly using
                the buttons above.
              </p>
            </div>
          ) : (
            <>
              {(loadingDoc || renderingPage) && (
                <p className="mb-3 font-mono-tech text-xs text-[#B794F6]">
                  Rendering page {pageNumber}…
                </p>
              )}
              <canvas
                ref={canvasRef}
                data-testid="pdf-viewer-canvas"
                aria-label={`NEXATHON 2026 Problem Statements PDF Page ${pageNumber}`}
                className="max-w-full rounded-lg border border-white/15 bg-white shadow-2xl"
              />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
