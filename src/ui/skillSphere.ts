/**
 * DOM-based 3D skill sphere: auto-rotates, drag to spin (with inertia), highlights a group
 * while its card is hovered or focused, and stops animating while off-screen.
 * Spec: openspec/specs/interactive-effects → "Interactive skill sphere".
 */
import { isMotion } from './motion';

const MAX_LABEL_LENGTH = 22;
const DRAG_SPEED = 0.006; // radians per pixel

interface Tag {
  el: HTMLElement;
  group: string;
  x: number;
  y: number;
  z: number;
}

/** Round-robin across groups so colours mix around the sphere. */
function interleave<T>(lists: T[][]): T[] {
  const out: T[] = [];
  const longest = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) for (const list of lists) if (i < list.length) out.push(list[i]);
  return out;
}

export function initSkillSphere(): void {
  const host = document.querySelector<HTMLElement>('[data-skill-sphere]');
  if (!host) return;
  const groups = [...document.querySelectorAll<HTMLElement>('.skill-group[data-in-sphere="true"]')];

  const perGroup = groups.map((g) => {
    const color = getComputedStyle(g).getPropertyValue('--group').trim();
    const group = g.dataset.group ?? '';
    return [...g.querySelectorAll<HTMLElement>('.chip')]
      .map((chip) => chip.dataset.short ?? chip.textContent ?? '')
      .filter((label) => label.length > 0 && label.length <= MAX_LABEL_LENGTH)
      .map((label) => {
        const el = document.createElement('span');
        el.className = 'sphere-tag';
        el.textContent = label;
        el.style.setProperty('--tag', color);
        return { el, group, x: 0, y: 0, z: 0 } as Tag;
      });
  });
  const tags = interleave(perGroup);
  if (tags.length === 0) return;
  const fragment = document.createDocumentFragment();
  tags.forEach((t) => fragment.appendChild(t.el));
  host.appendChild(fragment);

  // Even distribution on a unit sphere (Fibonacci lattice).
  const golden = Math.PI * (3 - Math.sqrt(5));
  tags.forEach((t, i) => {
    const y = 1 - ((i + 0.5) / tags.length) * 2;
    const r = Math.sqrt(1 - y * y);
    t.x = Math.cos(i * golden) * r;
    t.y = y;
    t.z = Math.sin(i * golden) * r;
  });

  let radius = host.clientWidth * 0.38;
  new ResizeObserver(() => (radius = host.clientWidth * 0.38)).observe(host);

  const rotate = (ax: number, ay: number) => {
    const cx = Math.cos(ax);
    const sx = Math.sin(ax);
    const cy = Math.cos(ay);
    const sy = Math.sin(ay);
    for (const t of tags) {
      const x = t.x * cy + t.z * sy;
      let z = -t.x * sy + t.z * cy;
      const y = t.y * cx - z * sx;
      z = t.y * sx + z * cx;
      t.x = x;
      t.y = y;
      t.z = z;
    }
  };

  const render = () => {
    for (const t of tags) {
      const depth = (t.z + 1) / 2;
      const scale = 0.62 + depth * 0.58;
      t.el.style.transform = `translate3d(${(t.x * radius).toFixed(1)}px, ${(-t.y * radius).toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      t.el.style.opacity = (0.22 + depth * 0.78).toFixed(3);
      t.el.style.zIndex = String(Math.round(depth * 100));
    }
  };

  // ----- Drag with inertia (auto-rotation only while motion is on) -----
  const AUTO = { x: 0.07, y: 0.3 };
  let vx = isMotion() ? AUTO.x : 0;
  let vy = isMotion() ? AUTO.y : 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;

  host.addEventListener('pointerdown', (e) => {
    dragging = true;
    host.setPointerCapture(e.pointerId);
    host.classList.add('is-dragging');
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = performance.now();
    vx = 0;
    vy = 0;
  });
  host.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastT) / 1000;
    const ax = (e.clientY - lastY) * DRAG_SPEED;
    const ay = (e.clientX - lastX) * DRAG_SPEED;
    rotate(ax, ay);
    vx = Math.max(-4, Math.min(4, ax / dt));
    vy = Math.max(-4, Math.min(4, ay / dt));
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = now;
    render();
  });
  const endDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    host.classList.remove('is-dragging');
    if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
  };
  host.addEventListener('pointerup', endDrag);
  host.addEventListener('pointercancel', endDrag);

  // ----- Group highlight -----
  const setActive = (group: string | null) => {
    if (group) host.dataset.activeGroup = group;
    else delete host.dataset.activeGroup;
    tags.forEach((t) => t.el.classList.toggle('is-active', t.group === group));
  };
  for (const g of groups) {
    const id = g.dataset.group ?? null;
    g.addEventListener('pointerenter', () => setActive(id));
    g.addEventListener('pointerleave', () => setActive(null));
    g.addEventListener('focusin', () => setActive(id));
    g.addEventListener('focusout', () => setActive(null));
  }

  // ----- Loop only while visible -----
  let raf = 0;
  let last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!dragging) {
      const motion = isMotion();
      const k = 1 - Math.exp(-dt * (motion ? 1.2 : 3));
      vx += ((motion ? AUTO.x : 0) - vx) * k;
      vy += ((motion ? AUTO.y : 0) - vy) * k;
      if (Math.abs(vx) + Math.abs(vy) < 1e-4) return;
      rotate(vx * dt, vy * dt);
    }
    render();
  };
  render();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    }).observe(host);
  } else {
    raf = requestAnimationFrame(loop);
  }
}
