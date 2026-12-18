import { useRef } from 'react';
import type { RefObject } from 'react';
import * as THREE from 'three';
import { placeLabel, sectionProgress, useScene } from './useScene';

// The same height formula runs on the GPU (dots) and in JavaScript (to stand the pins on the ground).
const waves: Array<[number, number, number, number]> = [[0.09, 0.05, 2.1, 0.11], [-0.05, 0.12, 1.5, 0.16], [0.17, -0.08, 0.7, 0.21], [0.03, 0.23, 0.5, 0.13]];
const heightAt = (x: number, z: number, t: number): number => waves.reduce((h, [a, b, amp, s]) => h + Math.sin(x * a + z * b + t * s + amp * 4) * amp, 0);
const glslHeight = waves.map(([a, b, amp, s]) =>
  `sin(p.x * ${a.toFixed(3)} + p.y * ${b.toFixed(3)} + time * ${s.toFixed(3)} + ${(amp * 4).toFixed(3)}) * ${amp.toFixed(3)}`).join(' + ');

const COLS = 300;
const ROWS = 170;

/** A landscape of data points. One pin rises per phase of the process, joined by a climbing growth line. */
export default function TerrainScene({ phases, accent, sectionRef }: { phases: ReadonlyArray<{ title: string; text: string; sceneLabel?: string }>; accent: string; sectionRef: RefObject<HTMLElement | null> }) {
  const container = useRef<HTMLDivElement | null>(null);
  const labels = useRef<Array<HTMLSpanElement | null>>([]);

  useScene(container, ({ container: el }) => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 300);

    const grid = new Float32Array(COLS * ROWS * 3);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) grid.set([(c / (COLS - 1) - 0.5) * 130, 0, 28 - r * 0.62], (r * COLS + c) * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(grid, 3));
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { time: { value: 0 }, scale: { value: 1 } },
      vertexShader: `
        uniform float time, scale;
        varying float vShade;
        varying float vFade;
        void main() {
          vec2 p = position.xz;
          float h = ${glslHeight};
          vec4 view = viewMatrix * vec4(p.x, h, p.y, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = clamp(scale * 0.14 / -view.z, 1.0, 9.0);
          vShade = smoothstep(-3.5, 3.5, h);
          vFade = 1.0 - smoothstep(60.0, 100.0, -view.z);
        }`,
      fragmentShader: `
        varying float vShade;
        varying float vFade;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = 1.0 - smoothstep(0.36, 0.5, d);
          gl_FragColor = vec4(vec3(mix(0.28, 0.62, vShade)), a * vFade);
        }`,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    const pinGeometry = new THREE.CylinderGeometry(0.11, 0.11, 1, 16).translate(0, 0.5, 0);
    const pinTops = phases.map(() => new THREE.Vector3());
    const pins = phases.map(() => {
      const pin = new THREE.Mesh(pinGeometry, new THREE.MeshBasicMaterial({ color: accent }));
      scene.add(pin);
      return pin;
    });
    // One segment of the growth line between each pair of pins, and a dot on each pin.
    const lineGeometry = new THREE.CylinderGeometry(0.09, 0.09, 1, 12).translate(0, 0.5, 0);
    const lines = pins.slice(1).map(() => new THREE.Mesh(lineGeometry, new THREE.MeshBasicMaterial({ color: '#0a0a0a' })));
    const dots = pins.map(() => new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), new THREE.MeshBasicMaterial({ color: accent })));
    scene.add(...lines, ...dots);
    const up = new THREE.Vector3(0, 1, 0);
    const step = new THREE.Vector3();
    let spread = 20;

    return {
      scene,
      camera,
      resize(w, h) {
        const desktop = w >= 900;
        spread = desktop
          ? Math.min((w / h) * 16, 28)
          : Math.min((w / h) * 14, 24) * (w < h ? 0.7 : 1);
        const scaleUniform = material.uniforms?.scale;
        if (scaleUniform) scaleUniform.value = h * Math.min(devicePixelRatio, 1.75);
      },
      update(time) {
        const sectionElement = sectionRef.current;
        if (!sectionElement) return;
        const progress = sectionProgress(sectionElement);
        const activeLabel = Math.round(progress * Math.max(phases.length - 1, 0));
        const desktop = el.clientWidth >= 900;
        const cameraOffsetX = desktop ? -3 : 0;
        const cameraOffsetY = desktop ? 4 : 0;
        const timeUniform = material.uniforms?.time;
        if (timeUniform) timeUniform.value = time;
        camera.position.set(cameraOffsetX, 8.5 + progress * 3 + cameraOffsetY, 34 - progress * 5);
        camera.lookAt(cameraOffsetX, 3.5 - progress + cameraOffsetY, -8);
        camera.updateMatrixWorld();
        pins.forEach((pin, i) => {
          const k = phases.length > 1 ? i / (phases.length - 1) : 0.5;
          const x = (k - 0.5) * spread * 1.15;
          const z = 4 - k * 12;
          const start = 0.08 + k * 0.5;
          const grown = THREE.MathUtils.smootherstep(progress, start, start + 0.2);
          const y = heightAt(x, z, time);
          const height = Math.max(grown * (2.4 + k * 6), 0.001);
          pin.position.set(x, y, z);
          pin.scale.y = height;
          pin.visible = grown > 0;
          const top = pinTops[i];
          top.set(x, y + height, z);
          dots[i].position.copy(top);
          dots[i].visible = grown > 0;
          if (i > 0) {
            const line = lines[i - 1];
            const before = pinTops[i - 1];
            step.copy(top).sub(before);
            line.position.copy(before);
            line.scale.y = Math.max(step.length() * THREE.MathUtils.smoothstep(grown, 0, 0.8), 0.001);
            line.quaternion.setFromUnitVectors(up, step.normalize());
            line.visible = grown > 0;
          }
          const showLabel = desktop ? grown > 0.35 : i === activeLabel && grown > 0.35;
          if (labels.current[i]) placeLabel(labels.current[i], top, camera, el, showLabel);
        });
      },
    };
  }, [phases.length, accent]);

  return (
    <div ref={container} className="scene" aria-hidden="true">
      {phases.map((p, i) => (
        <span key={i} className="scene-label is-solid" ref={(el) => { labels.current[i] = el; }}><span>{p.sceneLabel ?? p.title}</span></span>
      ))}
    </div>
  );
}
