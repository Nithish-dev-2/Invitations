export interface OpeningOptions {
  onOpenComplete?: () => void;
  onOpenStart?: () => void;
  reducedMotion?: boolean;
  waitFor?: Promise<unknown>;
}
export interface OpeningController {
  ready: Promise<{ failed: number }>;
  open(): boolean;
  reset(): void;
  seek(timeMs: number): void;
  destroy(): void;
}
export function mountOpening(root: HTMLElement, options?: OpeningOptions): OpeningController;
