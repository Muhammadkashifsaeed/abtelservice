import { useRef } from 'react';
import type { RefObject } from 'react';
import * as THREE from 'three';
import { createModels } from './models';
import { offsetPath, traceMesh } from './traces';
import type { PathPoint } from './traces';
import { damp, placeLabel, random, useScene } from './useScene';
import type { SceneService } from './types';

const GAP = 30;
const stationAt = (i: number): THREE.Vector3 => new THREE.Vector3(i * GAP, 0, (i % 2) * -9);

/** The bundle of lines that links one service to the next. */
function layoutTraces(count: number): PathPoint[][] {
  const main: PathPoint[] = [[-40, 0]];
  for (let i = 0; i < count; i++) {
    const a = stationAt(i);
    const b = stationAt(i + 1);
    const step = b.z - a.z;
    const mid = (a.x + b.x) / 2;
    main.push([mid - Math.abs(step) / 2, a.z], [mid + Math.abs(step) / 2, b.z]);
  }
  const lastZ = main.at(-1)?.[1] ?? 0;
  main.push([count * GAP + 40, lastZ]);
  const paths: PathPoint[][] = [];
  for (let n = -8; n <= 8; n++) paths.push(offsetPath(main, n * 0.3));

  // Side branches that leave each service at an angle.
  for (let i = 0; i < count; i++) {
    const { x, z } = stationAt(i);
    const back: PathPoint[] = [[x - 1, z - 3], [x - 1, z - 10], [x + 4, z - 15], [x + 4, z - 34]];
    const front: PathPoint[] = [[x + 2, z + 3], [x + 2, z + 8], [x - 4, z + 14], [x - 4, z + 34]];
    for (let n = -3; n <= 3; n++) paths.push(offsetPath(back, n * 0.3), offsetPath(front, n * 0.3));
  }
  return paths;
}

const dotMaterial = () => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: { center: { value: new THREE.Vector3() } },
  vertexShader: `
    varying vec3 vWorld;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: `
    uniform vec3 center;
    varying vec3 vWorld;
    void main() {
      vec2 cell = fract(vWorld.xz / 1.15) - 0.5;
      float d = length(cell);
      float w = fwidth(d);
      float dotShape = 1.0 - smoothstep(0.055 - w, 0.055 + w, d);
      float fade = 1.0 - smoothstep(14.0, 40.0, distance(vWorld.xz, center.xz));
      gl_FragColor = vec4(0.35, 0.36, 0.38, dotShape * fade * 0.5);
    }`,
});

/**
 * An isometric landscape with one miniature per service. Scrolling moves the camera along
 * the lines from one to the next and pauses at each.
 */
export default function JourneyScene({ services, accent, sectionRef, onActive }: { services: SceneService[]; accent: string; sectionRef: RefObject<HTMLElement | null>; onActive: (index: number) => void }) {
  const container = useRef<HTMLDivElement | null>(null);
  const labels = useRef<Array<HTMLSpanElement | null>>([]);
  const models = services.map((s) => s.scene).join();

  useScene(container, ({ renderer, container: el }) => {
    const count = services.length;
    const rnd = random(21);
    let compact = el.clientWidth < 768;
    renderer.shadowMap.enabled = true;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(24, 1, 1, 200);
    const kit = createModels(accent);

    const stations = services.map((s, i) => {
      const model = kit.build(s.scene);
      const origin = stationAt(i);
      model.group.position.copy(origin);
      scene.add(model.group);
      const anchors = model.anchors.map((a) => new THREE.Vector3(...a).add(origin));
      return { ...model, origin, anchors };
    });
    for (let i = -1; i <= count; i++) {
      const { x, z } = stationAt(Math.abs(i));
      const px = i < 0 ? -GAP : x;
      scene.add(kit.filler(rnd, px + 11 + rnd() * 5, z - 13 - rnd() * 4), kit.filler(rnd, px - 11 - rnd() * 4, z + 13 + rnd() * 4), kit.filler(rnd, px + 13, z + 12 + rnd() * 5));
    }

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 260).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.16 }));
    ground.receiveShadow = true;
    const dots = new THREE.Mesh(ground.geometry, dotMaterial());
    dots.position.y = 0.01;
    const traces = traceMesh(layoutTraces(count), { width: 0.07, base: '#b7b8b8', pulse: accent, baseOpacity: 0.75, speed: 7, spacing: 34, share: 0.4, fog: [22, 46] });
    scene.add(ground, dots, traces);

    scene.add(new THREE.HemisphereLight('#ffffff', '#d9dad8', 2.1));
    const sun = new THREE.DirectionalLight('#ffffff', 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.radius = 5;
    sun.shadow.normalBias = 0.04;
    Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
    scene.add(sun, sun.target);

    const focus = new THREE.Vector3();
    let position = 0;
    let active = -1;
    let distance = 46;
    let started = false;

    return {
      scene,
      camera,
      resize(w, h) {
        const wide = w >= 900;
        compact = w < 768;
        // Keeps the model clear of the text: on the right on desktop, in the upper half on phones.
        distance = wide ? 46 : compact
          ? Math.min(40 + Math.max(h / w - 1, 0) * 18, 64)
          : Math.min(46 + (h / w - 1) * 22, 78);
        sun.shadow.mapSize.set(compact ? 512 : 2048, compact ? 512 : 2048);
        camera.setViewOffset(w, h, wide ? -w * 0.17 : 0, wide ? 0 : h * 0.2, w, h);
      },
      update(time, delta) {
        const sectionElement = sectionRef.current;
        if (!sectionElement || count === 0) return;
        const stageElement = el.closest<HTMLElement>('.journey-stage');
        const sectionStart = sectionElement.getBoundingClientRect().top + scrollY;
        const scrollRange = Math.max(sectionElement.offsetHeight - (stageElement?.clientHeight ?? innerHeight), 1);
        const progress = THREE.MathUtils.clamp((scrollY - sectionStart) / scrollRange, 0, 1);
        const raw = progress * (count - 1);
        const index = Math.min(Math.floor(raw), Math.max(count - 2, 0));
        const between = raw - index;
        // Rest at each station, then travel quickly through the middle.
        const target = index + THREE.MathUtils.smootherstep(between, 0.18, 0.82);
        position = started ? damp(position, target, compact ? 7.2 : 5, delta) : target;
        started = true;

        const from = Math.max(Math.min(Math.floor(position), count - 1), 0);
        const a = stationAt(from);
        const b = stationAt(from + 1);
        const f = position - from;
        focus.set(a.x + (b.x - a.x) * f, 0, a.z + (b.z - a.z) * THREE.MathUtils.smoothstep(f, 0.25, 0.75));
        const travel = Math.sin(Math.min(Math.abs(position - Math.round(position)) * 2, 1) * Math.PI / 2);
        const d = distance + travel * 10;
        camera.position.set(focus.x + d * 0.5, d * 0.5, focus.z + d * 0.66);
        camera.lookAt(focus.x, 1.4, focus.z);
        sun.position.set(focus.x - 16, 30, focus.z + 8);
        sun.target.position.copy(focus);
        const traceUniforms = traces.material.uniforms;
        const dotUniforms = dots.material.uniforms;
        if (traceUniforms?.time) traceUniforms.time.value = time;
        if (traceUniforms?.center?.value?.copy) traceUniforms.center.value.copy(focus);
        if (dotUniforms?.center?.value?.copy) dotUniforms.center.value.copy(focus);

        const next = Math.round(position);
        if (next !== active) {
          active = next;
          onActive(next);
        }
        camera.updateMatrixWorld();
        stations.forEach((s, i) => {
          // Only the miniatures near the camera move.
          if (Math.abs(position - i) < 0.9) s.update(time);
          s.anchors.forEach((anchor, k) => {
            const label = labels.current[i * 2 + k];
            if (label) placeLabel(label, anchor, camera, el, Math.abs(position - i) < 0.12);
          });
        });
      },
    };
  }, [models, accent]);

  return (
    <div ref={container} className="scene" aria-hidden="true">
      {services.flatMap((s, i) => [0, 1].map((k) => (
        <span key={`${s.id}-${k}`} className="scene-label" ref={(el) => { labels.current[i * 2 + k] = el; }}>
          {s.technologies[k] && <span>{s.technologies[k]}</span>}
        </span>
      )))}
    </div>
  );
}
