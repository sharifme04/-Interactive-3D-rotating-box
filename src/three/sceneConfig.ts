/**
 * Central, dependency-free tuning constants for the box scene.
 * Keeping them here makes the visual behaviour easy to discover and adjust
 * without touching the engine logic.
 */

/** Solid background colour for the scene. */
export const SCENE_BACKGROUND_COLOR = 0x1a1a2e;

/** Perspective camera parameters. */
export const CAMERA = {
  fov: 75,
  near: 0.1,
  far: 1000,
  position: [3, 3, 5],
} as const;

/** Box angular velocity per axis, in radians per second (frame-rate independent). */
export const BOX_ROTATION_SPEED = { x: 0.3, y: 0.6, z: 0.18 } as const;

/** Colours cycled through each time the box is clicked. */
export const PICK_COLORS = [0xff6b6b, 0x4ecdc4, 0xffe66d, 0xa29bfe, 0xfd79a8] as const;

/** "Pop" animation played on each click. */
export const PULSE_DURATION_SECONDS = 0.2;
export const PULSE_SCALE = 0.2;

/** Cap the device pixel ratio to avoid rendering excess pixels on HiDPI screens. */
export const MAX_PIXEL_RATIO = 2;
