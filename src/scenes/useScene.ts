import { useEffect } from 'react';
import type { DependencyList, RefObject } from 'react';
import * as THREE from 'three';
import type { SceneFactory } from './types';

/**
 * Runs a three.js scene on a canvas. Rendering stops while the canvas is off screen or the tab is hidden.
 * `create` returns { scene, camera, update(time, delta), resize?(w, h), dispose?() }.
 */
export function useScene<T extends HTMLElement>(canvasRef: RefObject<T | null>, create: SceneFactory, deps: DependencyList): void {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    // A canvas whose context was released cannot be reused, so each run draws on its own element.
    const surface = document.createElement('canvas');
    surface.className = 'scene-surface';
    canvas.append(surface);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: surface, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      surface.remove();
      return undefined;
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const world = create({ renderer, container: canvas });
    let last = 0;
    let time = 0;
    let frame = 0;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const delta = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      if (!still) time += delta;
      world.update(time, still ? 1 : delta);
      renderer.render(world.scene, world.camera);
    };
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      const pixelRatioLimit = w < 600 ? 1.25 : w < 800 ? 1.5 : 1.75;
      renderer.setPixelRatio(Math.min(devicePixelRatio, pixelRatioLimit));
      renderer.setSize(w, h, false);
      world.camera.aspect = w / h;
      world.resize?.(w, h);
      world.camera.updateProjectionMatrix();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    resize();

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    }, { rootMargin: '100px' });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      world.dispose?.();
      world.scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of materials) {
          if ('map' in material && material.map) material.map.dispose();
          material.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      surface.remove();
    };
    // `create` is a new function on every render; the caller lists what it really depends on.
  }, deps);
}

/** How far a tall section has been scrolled through, from 0 to 1. */
export function sectionProgress(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  const distance = r.height - innerHeight;
  return distance > 0 ? Math.min(Math.max(-r.top / distance, 0), 1) : 0;
}

/** Moves `value` towards `target` at a speed that does not depend on the frame rate. */
export const damp = (value: number, target: number, speed: number, delta: number): number => THREE.MathUtils.lerp(value, target, 1 - Math.exp(-speed * delta));

/** Places an HTML label over a point in the scene. */
const projected = new THREE.Vector3();
export function placeLabel(el: HTMLElement, point: THREE.Vector3, camera: THREE.Camera, container: HTMLElement, visible: boolean): void {
  projected.copy(point).project(camera);
  const x = (projected.x * 0.5 + 0.5) * container.clientWidth;
  const y = (-projected.y * 0.5 + 0.5) * container.clientHeight;
  el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  el.style.opacity = visible ? '1' : '0';
}

/** Repeatable random numbers, so the scenes look the same on every visit. */
export function random(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
