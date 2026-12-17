/**
 * Page order + per-section 3D scene configuration.
 * Spec: openspec/specs/particle-scene → "One shape per section".
 *
 * Pure data (no three.js import): the page renderer reads it too, to place each section's
 * intro text on the opposite side of the particle shape.
 */
import type { ContentSectionId } from '../data/types';

export type SectionId = 'hero' | ContentSectionId;

export type ShapeId = 'core' | 'csharp' | 'blocks' | 'helix' | 'galaxy' | 'star' | 'at';

export interface SceneSection {
  id: SectionId;
  shape: ShapeId;
  /** Where the shape sits on wide screens (≥ 900px); the intro text takes the other side. */
  side: 'left' | 'right';
  /** [inner colour, outer colour, sparkle colour] as hex strings. */
  palette: readonly [string, string, string];
  /** Brightness multiplier (≈ 0.6 – 1.2). */
  intensity: number;
  /** Spin around the shape's own vertical axis, radians per second (0 = gentle sway instead). */
  spin: number;
  /** Fixed tilt around X (radians) applied after the spin, e.g. to look at a galaxy from above. */
  tilt: number;
}

export const SCENE_SECTIONS: readonly SceneSection[] = [
  { id: 'hero', shape: 'core', side: 'right', palette: ['#a78bfa', '#22d3ee', '#f0abfc'], intensity: 0.85, spin: 0.12, tilt: 0.25 },
  { id: 'about', shape: 'csharp', side: 'right', palette: ['#c084fc', '#7c3aed', '#f9a8d4'], intensity: 0.62, spin: 0, tilt: 0 },
  { id: 'skills', shape: 'blocks', side: 'left', palette: ['#5eead4', '#0ea5e9', '#e0f2fe'], intensity: 0.8, spin: 0.2, tilt: 0.55 },
  { id: 'experience', shape: 'helix', side: 'right', palette: ['#a5b4fc', '#6366f1', '#67e8f9'], intensity: 0.72, spin: 0.35, tilt: 0.18 },
  { id: 'projects', shape: 'galaxy', side: 'left', palette: ['#fcd34d', '#ec4899', '#a5b4fc'], intensity: 0.8, spin: 0.1, tilt: 1.05 },
  { id: 'honors', shape: 'star', side: 'right', palette: ['#fbbf24', '#f97316', '#fff7ed'], intensity: 0.55, spin: 0, tilt: 0 },
  { id: 'contact', shape: 'at', side: 'right', palette: ['#a78bfa', '#22d3ee', '#ffffff'], intensity: 0.62, spin: 0, tilt: 0 },
];

export const SECTION_IDS: readonly SectionId[] = SCENE_SECTIONS.map((s) => s.id);
