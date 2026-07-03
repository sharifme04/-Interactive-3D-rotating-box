import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import {
  BOX_ROTATION_SPEED,
  PICK_COLORS,
  PULSE_DURATION_SECONDS,
  PULSE_SCALE,
  SCENE_BACKGROUND_COLOR,
} from './sceneConfig';
import { createCamera } from './factories/createCamera';
import { createInteractiveBox, type InteractiveBox } from './factories/createInteractiveBox';
import { createLights } from './factories/createLights';
import { createRenderer } from './factories/createRenderer';
import { disposeObject } from './disposeObject';

export interface PickEvent {
  /** Total number of successful box clicks so far. */
  clickCount: number;
  /** Pointer position in viewport (client) pixels at the moment of the click. */
  pointer: { x: number; y: number };
}

export type PickListener = (event: PickEvent) => void;

/**
 * Owns the complete Three.js lifecycle for the box scene: setup, render loop,
 * interaction and teardown. Deliberately framework-agnostic so it can be reused
 * or unit-tested outside React.
 */
export class SceneExperience {
  private readonly container: HTMLElement;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly controls: OrbitControls;
  private readonly box: InteractiveBox;

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly clock = new THREE.Clock();
  private readonly resizeObserver: ResizeObserver;

  private frameId = 0;
  private clickCount = 0;
  private pulseElapsed = Number.POSITIVE_INFINITY;
  private pickListener: PickListener | null = null;

  constructor(container: HTMLElement) {
    this.container = container;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(SCENE_BACKGROUND_COLOR);

    this.camera = createCamera(this.aspect);
    this.renderer = createRenderer();
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;

    this.box = createInteractiveBox();
    const grid = new THREE.GridHelper(10, 20, 0x8888ff, 0x444466);
    this.scene.add(...createLights(), this.box, grid);

    this.renderer.domElement.addEventListener('click', this.handleClick);
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(container);
  }

  /** Registers (or replaces) the listener notified on every successful pick. */
  setPickListener(listener: PickListener | null): void {
    this.pickListener = listener;
  }

  /** Starts the render loop. */
  start(): void {
    this.clock.start();
    this.renderFrame();
  }

  /** Stops the loop and releases every GPU, DOM and observer resource. */
  dispose(): void {
    cancelAnimationFrame(this.frameId);
    this.resizeObserver.disconnect();
    this.renderer.domElement.removeEventListener('click', this.handleClick);
    this.controls.dispose();
    disposeObject(this.scene);
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.pickListener = null;
  }

  private get aspect(): number {
    return this.container.clientWidth / Math.max(this.container.clientHeight, 1);
  }

  private readonly renderFrame = (): void => {
    this.frameId = requestAnimationFrame(this.renderFrame);
    const delta = this.clock.getDelta();
    this.updateBox(delta);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  private updateBox(delta: number): void {
    this.box.rotation.x += BOX_ROTATION_SPEED.x * delta;
    this.box.rotation.y += BOX_ROTATION_SPEED.y * delta;
    this.box.rotation.z += BOX_ROTATION_SPEED.z * delta;

    // Ease the click "pop" from its peak back to rest over the pulse duration.
    this.pulseElapsed += delta;
    const progress = Math.min(this.pulseElapsed / PULSE_DURATION_SECONDS, 1);
    this.box.scale.setScalar(1 + PULSE_SCALE * (1 - progress));
  }

  private readonly handleClick = (event: MouseEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    if (this.raycaster.intersectObject(this.box).length === 0) return;

    this.clickCount += 1;
    this.box.material.color.setHex(randomPickColor());
    this.pulseElapsed = 0;

    this.pickListener?.({
      clickCount: this.clickCount,
      pointer: { x: event.clientX, y: event.clientY },
    });
  };

  private readonly handleResize = (): void => {
    const { clientWidth: width, clientHeight: height } = this.container;
    if (width === 0 || height === 0) return;
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };
}

function randomPickColor(): number {
  return PICK_COLORS[Math.floor(Math.random() * PICK_COLORS.length)];
}
