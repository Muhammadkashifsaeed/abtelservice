import { useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createScreen, screenAspect } from './screens';
import type { ScreenName } from './screens';
import { traceMesh } from './traces';
import type { PathPoint } from './traces';
import { damp, random, useScene } from './useScene';

const ORDER = ['web', 'app', 'shop', 'ai', 'code', 'seo', 'desktop'] as const satisfies readonly ScreenName[];
type PanelName = (typeof ORDER)[number];
const GAP = 1.5;
const ROW = 6;
const HEIGHT: Partial<Record<ScreenName, number>> = { app: 5 };
const heightOf = (name: ScreenName): number => HEIGHT[name] ?? 4.3;
const widthOf = (name: ScreenName): number => heightOf(name) * screenAspect(name);
const ROW_WIDTH = ORDER.reduce((sum, name) => sum + widthOf(name) + GAP, 0);
type PanelLayout = { name: PanelName; x: number; z: number; lift: number; phase: number };
type PanelKind = { screen: ReturnType<typeof createScreen>; body: THREE.BufferGeometry; face: THREE.BufferGeometry; material: THREE.MeshStandardMaterial };

/** Rows of screens, each row shifted so the same kind never sits next to itself. */
function layoutPanels(rnd: () => number): PanelLayout[] {
  const panels: PanelLayout[] = [];
  for (let row = -3; row <= 2; row++) {
    let x = -ROW_WIDTH / 2 - (((row + 3) * 13.7) % ROW_WIDTH);
    while (x < 34) {
      for (const name of ORDER) {
        const w = widthOf(name);
        if (x + w > -34 && x < 34) panels.push({ name, x: x + w / 2, z: row * ROW, lift: 0.5 + rnd() * 0.9, phase: rnd() * 6 });
        x += w + GAP;
      }
    }
  }
  return panels;
}

/** Lines that run between the rows, like data moving between the projects. */
function layoutTraces(rnd: () => number): PathPoint[][] {
  const paths: PathPoint[][] = [];
  for (let row = -4; row <= 2; row++) {
    for (let n = 0; n < 5; n++) {
      const z = (row + 0.5) * ROW + (n - 2) * 0.22;
      paths.push([[-36, z], [36, z]]);
    }
    for (let n = 0; n < 5; n++) {
      const x = -30 + rnd() * 60;
      paths.push([[x, (row - 0.5) * ROW], [x, (row + 0.5) * ROW]]);
    }
  }
  return paths;
}

/** The studio's work, live: websites, stores, apps, AI chats, search results and code on floating screens. */
export default function HeroScene({ accent }: { accent: string }) {
  const container = useRef<HTMLDivElement | null>(null);

  useScene(container, ({ renderer }) => {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    const rnd = random(9);
    const color = new THREE.Color(accent);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#070707', 19, 40);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

    scene.add(new THREE.Mesh(
      new THREE.PlaneGeometry(140, 140).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#0b0d12', roughness: 0.55, metalness: 0.5 }),
    ));
    const traces = traceMesh(layoutTraces(rnd), { width: 0.06, base: '#3a2320', pulse: accent, baseOpacity: 0.8, speed: 4, spacing: 24, fog: [16, 34] });
    scene.add(traces);

    const shell = new THREE.MeshStandardMaterial({ color: '#262b36', roughness: 0.35, metalness: 0.7 });
    const kinds: Partial<Record<PanelName, PanelKind>> = {};
    ORDER.forEach((name, i) => {
      const screen = createScreen(name, 'dark', accent, i * 1.3);
      const w = widthOf(name);
      const h = heightOf(name);
      kinds[name] = {
        screen,
        body: new RoundedBoxGeometry(w + 0.24, 0.26, h + 0.24, 4, 0.1),
        face: new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2).translate(0, 0.14, 0),
        material: new THREE.MeshStandardMaterial({ map: screen.texture, emissiveMap: screen.texture, emissive: '#ffffff', emissiveIntensity: 0.85, roughness: 0.4 }),
      };
    });
    const panels = layoutPanels(rnd).map((p) => {
      const kind = kinds[p.name];
      if (!kind) throw new Error(`Missing screen configuration for ${p.name}.`);
      const group = new THREE.Group();
      group.add(new THREE.Mesh(kind.body, shell), new THREE.Mesh(kind.face, kind.material));
      group.position.set(p.x, p.lift, p.z);
      scene.add(group);
      return { ...p, group };
    });

    scene.add(new THREE.HemisphereLight('#9fb4e6', '#1a0d0b', 1));
    const key = new THREE.DirectionalLight('#c9d8ff', 1.6);
    key.position.set(-8, 14, -10);
    const glowA = new THREE.PointLight(color, 200, 24, 1.8);
    const glowB = new THREE.PointLight(color, 120, 20, 1.8);
    scene.add(key, glowA, glowB);

    let turn = 0;
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / innerWidth - 0.5;
      pointer.y = e.clientY / innerHeight - 0.5;
    };
    addEventListener('pointermove', onMove, { passive: true });

    return {
      scene,
      camera,
      update(time, delta) {
        eased.x = damp(eased.x, pointer.x, 2, delta);
        eased.y = damp(eased.y, pointer.y, 2, delta);
        const drift = Math.sin(time * 0.05) * 7;
        camera.position.set(drift + eased.x * 2.4, 17 - scrollY * 0.004, 11 + eased.y * 1.5);
        camera.lookAt(drift + 1.5, 0, -1.5);
        camera.rotateZ(-0.2);
        // One screen per frame keeps the work small and even.
        turn = (turn + 1) % ORDER.length;
        kinds[ORDER[turn]]?.screen.update(time);
        for (const p of panels) p.group.position.y = p.lift + Math.sin(time * 0.7 + p.phase) * 0.22;
        glowA.position.set(drift + 6 + Math.sin(time * 0.3) * 4, 3.4, -5);
        glowB.position.set(drift - 7 + Math.cos(time * 0.22) * 3, 3, 4);
        const traceUniforms = traces.material.uniforms;
        if (traceUniforms?.time) traceUniforms.time.value = time + 10;
        if (traceUniforms?.center?.value?.set) traceUniforms.center.value.set(drift, 0, 0);
      },
      dispose: () => removeEventListener('pointermove', onMove),
    };
  }, [accent]);

  return <div ref={container} className="scene" aria-hidden="true" />;
}
