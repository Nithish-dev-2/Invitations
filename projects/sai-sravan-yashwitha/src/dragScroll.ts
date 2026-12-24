// Touch devices keep native momentum scrolling; a mouse can drag the same viewport.
export function installDragScroll(view: HTMLElement) {
  let pointer: number | null = null;
  let startY = 0, startScroll = 0, previousY = 0, previousTime = 0, velocity = 0;
  let dragged = false, suppressClick = false, frame = 0;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const down = (event: PointerEvent) => {
    stop();
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointer = event.pointerId;
    startY = previousY = event.clientY;
    startScroll = view.scrollTop;
    previousTime = performance.now();
    velocity = 0;
    dragged = false;
  };
  const move = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    if (!dragged && Math.abs(event.clientY - startY) < 6) return;
    if (!dragged) {
      dragged = true;
      view.setPointerCapture(event.pointerId);
      view.classList.add('is-dragging');
    }
    event.preventDefault();
    const now = performance.now();
    const elapsed = Math.max(8, now - previousTime);
    velocity = Math.max(-1.2, Math.min(1.2, velocity * 0.35 + (previousY - event.clientY) / elapsed * 0.65));
    view.scrollTop = startScroll + startY - event.clientY;
    previousY = event.clientY;
    previousTime = now;
  };
  const up = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    view.classList.remove('is-dragging');
    if (view.hasPointerCapture(event.pointerId)) view.releasePointerCapture(event.pointerId);
    suppressClick = dragged;
    if (!dragged || event.type === 'pointercancel' || performance.now() - previousTime > 100 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last = performance.now();
    const coast = (now: number) => {
      const elapsed = Math.min(32, now - last);
      last = now;
      const before = view.scrollTop;
      view.scrollTop += velocity * elapsed;
      velocity *= Math.pow(0.9, elapsed / 16);
      if (Math.abs(velocity) > 0.025 && view.scrollTop !== before) frame = requestAnimationFrame(coast);
      else frame = 0;
    };
    frame = requestAnimationFrame(coast);
  };
  const click = (event: MouseEvent) => { if (suppressClick && event.detail > 0) { event.preventDefault(); event.stopPropagation(); suppressClick = false; } };
  const nativeDrag = (event: DragEvent) => event.preventDefault();
  view.addEventListener('pointerdown', down);
  view.addEventListener('pointermove', move, { passive: false });
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
  view.addEventListener('click', click, true);
  view.addEventListener('dragstart', nativeDrag);
  view.addEventListener('wheel', stop, { passive: true });
  return () => {
    stop();
    view.classList.remove('is-dragging');
    view.removeEventListener('pointerdown', down);
    view.removeEventListener('pointermove', move);
    view.removeEventListener('pointerup', up);
    view.removeEventListener('pointercancel', up);
    view.removeEventListener('click', click, true);
    view.removeEventListener('dragstart', nativeDrag);
    view.removeEventListener('wheel', stop);
  };
}
