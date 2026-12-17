/**
 * Turns the scroll position into scene targets.
 * Spec: openspec/specs/particle-scene → "Scroll-linked morphing", "Layout-aware placement".
 *
 * Offsets are cached (measure() on resize / font load / body resize) so the per-frame work is
 * a handful of arithmetic operations, without layout reads.
 */
import { SCENE_SECTIONS } from './sections';

export const WIDE_MIN_WIDTH = 900;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export interface AnchorBox {
  /** Horizontal centre in viewport pixels (not affected by vertical scrolling). */
  cx: number;
  width: number;
  height: number;
}

/**
 * Continuous section index for a scroll position: the morph from section b−1 to b starts when the
 * top of section b enters the bottom of the viewport and completes when it reaches 40% of its height.
 */
export function morphProgress(sectionTops: readonly number[], scrollY: number, viewportHeight: number): number {
  let morph = 0;
  for (let b = 1; b < sectionTops.length; b++) {
    morph += smoothstep(clamp01((scrollY + viewportHeight - sectionTops[b]) / (0.6 * viewportHeight)));
  }
  return morph;
}

/**
 * 0 while a section's intro is in view; grows to 1 as the reader moves on.
 * Wide screens: dims once the intro's bottom passes the middle (the shape sits beside the text).
 * Narrow screens: dims as soon as the intro text rises toward the shape above it.
 */
export function readingDepth(
  intro: { top: number; bottom: number },
  scrollY: number,
  viewportHeight: number,
  wide: boolean,
): number {
  return wide
    ? clamp01((scrollY + viewportHeight * 0.55 - intro.bottom) / (viewportHeight * 0.45))
    : clamp01((scrollY + viewportHeight * 0.55 - intro.top) / (viewportHeight * 0.3));
}

export class ScrollDriver {
  private readonly sections: HTMLElement[];
  private tops: number[] = [];
  private intros: Array<{ top: number; bottom: number }> = [];
  private anchors: Array<AnchorBox | null> = [];

  constructor(root: Document = document) {
    this.sections = SCENE_SECTIONS.map((s) => {
      const el = root.getElementById(s.id);
      if (!el) throw new Error(`Section #${s.id} is missing from the page`);
      return el;
    });
    this.measure();
  }

  get count(): number {
    return this.sections.length;
  }

  measure(): void {
    const scrollY = window.scrollY;
    this.tops = this.sections.map((el) => el.getBoundingClientRect().top + scrollY);
    this.intros = this.sections.map((el, i) => {
      const text = el.querySelector('.section-intro__text');
      if (!text) return { top: this.tops[i], bottom: this.tops[i] + window.innerHeight };
      const r = text.getBoundingClientRect();
      return { top: r.top + scrollY, bottom: r.bottom + scrollY };
    });
    this.anchors = this.sections.map((el) => {
      const anchor = el.querySelector<HTMLElement>('[data-scene-anchor]');
      if (!anchor) return null;
      const r = anchor.getBoundingClientRect();
      return r.width > 0 && r.height > 0 ? { cx: r.left + r.width / 2, width: r.width, height: r.height } : null;
    });
  }

  morph(scrollY: number, viewportHeight: number): number {
    return morphProgress(this.tops, scrollY, viewportHeight);
  }

  readDepth(index: number, scrollY: number, viewportHeight: number, wide: boolean): number {
    if (index === 0) return 0; // the hero never dims
    return readingDepth(this.intros[index], scrollY, viewportHeight, wide);
  }

  anchor(index: number): AnchorBox | null {
    return this.anchors[index] ?? null;
  }
}
