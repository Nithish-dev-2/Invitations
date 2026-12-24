import { useLayoutEffect, useRef } from 'react';

/**
 * Scales text down proportionally via container width only if a customized string
 * would otherwise overflow its line container.
 */
export function FitText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const row = ref.current!;
    const text = row.firstElementChild as HTMLSpanElement;
    let disposed = false;

    function fit() {
      if (disposed) return;
      text.style.fontSize = '';
      const available = row.getBoundingClientRect().width;
      let needed = text.getBoundingClientRect().width;
      let scale = 1;
      for (let pass = 0; pass < 3 && available > 0 && needed > available; pass++) {
        scale *= (available / needed) * (pass === 0 ? 0.991 : 0.98);
        text.style.fontSize = scale + 'em';
        needed = text.getBoundingClientRect().width;
      }
    }

    fit();
    let width = -1;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width !== width) {
        width = entry.contentRect.width;
        fit();
      }
    });

    observer.observe(row);
    document.fonts.ready.then(fit);
    document.fonts.addEventListener('loadingdone', fit);

    return () => {
      disposed = true;
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', fit);
    };
  }, [children]);

  return (
    <span ref={ref} className="kk-fit flex justify-center items-center leading-none whitespace-nowrap select-text [&>span]:flex-none">
      <span className="selection:text-[#651517] selection:bg-[#f9c3ba]">{children}</span>
    </span>
  );
}

/** Preloads local display and script faces used by Invitation, Celebrations, and Events. */
export function loadType() {
  return Promise.allSettled([
    document.fonts.load('400 20px "EB Garamond"'),
    document.fonts.load('italic 400 20px "EB Garamond"'),
    document.fonts.load('500 20px "EB Garamond"'),
    document.fonts.load('italic 600 20px "EB Garamond"'),
    document.fonts.load('600 20px "EB Garamond"'),
    document.fonts.load('400 40px "Great Vibes"'),
  ]);
}
