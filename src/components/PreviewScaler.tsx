import React, { useEffect, useRef, useState } from 'react';

interface PreviewScalerProps {
  children: React.ReactNode;
}

export const PreviewScaler: React.FC<PreviewScalerProps> = ({ children }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isNarrow, setIsNarrow] = useState(false);
  const [mode, setMode] = useState<'fit' | 'full'>('fit');
  const [scale, setScale] = useState(1);
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateNarrow = () => {
      setIsNarrow(window.innerWidth <= 768);
    };
    updateNarrow();
    window.addEventListener('resize', updateNarrow);
    return () => window.removeEventListener('resize', updateNarrow);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const measure = () => {
      const page = content.querySelector<HTMLElement>('.page-a4');
      const width = Math.max(page?.offsetWidth ?? 0, content.scrollWidth, 1);
      const height = Math.max(content.scrollHeight, 1);
      setContentSize({ width, height });

      const shouldFit = window.innerWidth <= 768 && mode === 'fit';
      if (!shouldFit) {
        setScale(1);
        return;
      }

      const available = Math.max(viewport.clientWidth, 1);
      setScale(Math.min(1, available / width));
    };

    window.addEventListener('resize', measure);
    measure();

    if (typeof ResizeObserver === 'undefined') {
      return () => {
        window.removeEventListener('resize', measure);
      };
    }

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(content);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [mode, children]);

  const fitted = isNarrow && mode === 'fit' && scale < 1;
  const scaledHeight = fitted ? Math.ceil(contentSize.height * scale) : undefined;

  return (
    <div className="preview-scaler w-full flex flex-col items-stretch">
      {isNarrow && (
        <div className="no-print preview-zoom-controls flex items-center justify-center gap-2 mb-2 px-2">
          <button
            type="button"
            id="btn-preview-fit"
            className={`btn btn-sm min-h-9 px-3 ${mode === 'fit' ? 'btn-primary text-white' : 'btn-outline'}`}
            aria-pressed={mode === 'fit'}
            onClick={() => setMode('fit')}
          >
            Ajustar
          </button>
          <button
            type="button"
            id="btn-preview-full"
            className={`btn btn-sm min-h-9 px-3 ${mode === 'full' ? 'btn-primary text-white' : 'btn-outline'}`}
            aria-pressed={mode === 'full'}
            onClick={() => setMode('full')}
          >
            100%
          </button>
        </div>
      )}

      <div
        ref={viewportRef}
        className={`preview-scale-viewport w-full ${
          isNarrow && mode === 'full' ? 'overflow-x-auto' : 'overflow-x-hidden'
        }`}
        style={scaledHeight ? { height: scaledHeight } : undefined}
      >
        <div
          ref={contentRef}
          className="preview-scale-content origin-top-left"
          style={
            fitted
              ? {
                  transform: `scale(${scale})`,
                  width: contentSize.width,
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
};
