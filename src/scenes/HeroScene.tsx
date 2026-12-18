import { useRef } from 'react';
import * as THREE from 'three';
import { traceMesh } from './traces';
import { damp, useScene } from './useScene';

/** Scroll-linked data hall: instanced infrastructure, live fiber routes and a cinematic aisle push. */
export default function HeroScene({ accent }: { accent: string }) {
  const container = useRef<HTMLDivElement | null>(null);

  useScene(container, ({ renderer }) => {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const compact = matchMedia('(max-width: 700px)').matches;
    const rackDepth = compact ? 7 : 10;
    const rackCount = rackDepth * 2;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070a10');
    scene.fog = new THREE.Fog('#070a10', 15, compact ? 40 : 52);

    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 110);
    const blue = new THREE.Color(accent);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 124).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#111722', metalness: 0.5, roughness: 0.31 }),
    );
    floor.position.z = -12;
    scene.add(floor);

    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 104).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#0a1018', metalness: 0.24, roughness: 0.57 }),
    );
    ceiling.position.set(0, 5.55, -12);
    scene.add(ceiling);

    const rackShell = new THREE.MeshStandardMaterial({ color: '#202a36', metalness: 0.65, roughness: 0.38 });
    const rackFront = new THREE.MeshStandardMaterial({ color: '#0c121a', metalness: 0.48, roughness: 0.43 });
    const equipment = new THREE.MeshStandardMaterial({ color: '#344252', metalness: 0.52, roughness: 0.4 });
    const rackEdge = new THREE.MeshStandardMaterial({ color: '#627284', metalness: 0.64, roughness: 0.32 });
    const grille = new THREE.MeshStandardMaterial({ color: '#141d27', metalness: 0.3, roughness: 0.6 });
    const ledBlue = new THREE.MeshBasicMaterial({ color: blue, toneMapped: false });
    const ledSoft = new THREE.MeshBasicMaterial({ color: '#a9d9f0', toneMapped: false });

    const cabinet = new THREE.BoxGeometry(1.48, 4.35, 1.55);
    const front = new THREE.BoxGeometry(1.34, 4.12, 0.065);
    const post = new THREE.BoxGeometry(0.035, 4.15, 0.035);
    const crossRail = new THREE.BoxGeometry(1.32, 0.035, 0.035);
    const server = new THREE.BoxGeometry(1.15, 0.16, 0.46);
    const grilleLine = new THREE.BoxGeometry(0.38, 0.008, 0.009);
    const handle = new THREE.BoxGeometry(0.025, 0.3, 0.025);
    const led = new THREE.BoxGeometry(0.032, 0.042, 0.018);

    const makeInstances = (geometry: THREE.BufferGeometry, material: THREE.Material, count: number) => {
      const mesh = new THREE.InstancedMesh(geometry, material, count);
      mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
      mesh.frustumCulled = false;
      return mesh;
    };

    const cabinets = makeInstances(cabinet, rackShell, rackCount);
    const doors = makeInstances(front, rackFront, rackCount);
    const posts = makeInstances(post, rackEdge, rackCount * 2);
    const rails = makeInstances(crossRail, rackEdge, rackCount * 2);
    const servers = makeInstances(server, equipment, rackCount * 12);
    const grilleLines = makeInstances(grilleLine, grille, rackCount * 12 * 4);
    const handles = makeInstances(handle, rackEdge, rackCount);
    const blueLeds = makeInstances(led, ledBlue, rackCount * 6);
    const softLeds = makeInstances(led, ledSoft, rackCount * 6);
    const instanceObjects = [cabinets, doors, posts, rails, servers, grilleLines, handles, blueLeds, softLeds];
    const rackTransform = new THREE.Object3D();
    const localTransform = new THREE.Object3D();
    const worldMatrix = new THREE.Matrix4();
    const place = (mesh: THREE.InstancedMesh, index: number, x: number, y: number, z: number, rotation = 0) => {
      localTransform.position.set(x, y, z);
      localTransform.rotation.set(0, rotation, 0);
      localTransform.updateMatrix();
      worldMatrix.multiplyMatrices(rackTransform.matrix, localTransform.matrix);
      mesh.setMatrixAt(index, worldMatrix);
    };

    let rackIndex = 0;
    let postIndex = 0;
    let railIndex = 0;
    let serverIndex = 0;
    let grilleIndex = 0;
    let handleIndex = 0;
    let blueLedIndex = 0;
    let softLedIndex = 0;
    const blueLedPhases: number[] = [];

    for (const side of [-1, 1]) {
      for (let depth = 0; depth < rackDepth; depth++) {
        const z = 14 - depth * (compact ? 6.4 : 5.25);
        const x = side * (3.25 + (depth > rackDepth - 3 ? 0.12 : 0));
        const rotation = side < 0 ? Math.PI / 2 : -Math.PI / 2;
        rackTransform.position.set(x, 2.18, z);
        rackTransform.rotation.set(0, rotation, 0);
        rackTransform.updateMatrix();

        cabinets.setMatrixAt(rackIndex, rackTransform.matrix);
        place(doors, rackIndex, 0, 0, 0.79);
        place(posts, postIndex++, -0.64, 0, 0.84);
        place(posts, postIndex++, 0.64, 0, 0.84);
        place(rails, railIndex++, 0, -2.05, 0.84);
        place(rails, railIndex++, 0, 2.05, 0.84);
        place(handles, handleIndex++, -0.56, 0, 0.84);

        for (let row = 0; row < 12; row++) {
          const y = -1.58 + row * 0.285;
          place(servers, serverIndex++, 0, y, 0.82);
          for (let slat = 0; slat < 4; slat++) {
            place(grilleLines, grilleIndex++, -0.2, y - 0.045 + slat * 0.026, 1.055);
          }
          if (row % 2 === 0) {
            place(blueLeds, blueLedIndex++, 0.46, y, 1.058);
            blueLedPhases.push(depth * 0.58 + row * 0.83 + (side < 0 ? 0 : Math.PI));
            place(softLeds, softLedIndex++, 0.53, y, 1.058);
          }
        }
        rackIndex++;
      }
    }
    for (const mesh of instanceObjects) {
      mesh.instanceMatrix.needsUpdate = true;
      scene.add(mesh);
    }
    if (blueLeds.instanceColor) blueLeds.instanceColor.needsUpdate = true;

    const trayMaterial = new THREE.MeshStandardMaterial({ color: '#1a2632', metalness: 0.68, roughness: 0.34 });
    const trayRail = new THREE.BoxGeometry(0.055, 0.07, 76);
    const trayCross = new THREE.BoxGeometry(3.7, 0.045, 0.055);
    const trayRails = new THREE.Group();
    for (const x of [-1.85, 1.85]) {
      const rail = new THREE.Mesh(trayRail, trayMaterial);
      rail.position.set(x, 4.7, -11);
      trayRails.add(rail);
    }
    for (let z = 16; z > -44; z -= 5.5) {
      const cross = new THREE.Mesh(trayCross, trayMaterial);
      cross.position.set(0, 4.7, z);
      trayRails.add(cross);
    }
    scene.add(trayRails);

    const lightMaterial = new THREE.MeshBasicMaterial({ color: '#cad8e7', toneMapped: false });
    const lightPanel = new THREE.BoxGeometry(0.24, 0.035, 5.2);
    const ceilingLights = new THREE.Group();
    for (let z = 15; z > -44; z -= 8) {
      const panel = new THREE.Mesh(lightPanel, lightMaterial);
      panel.position.set(0, 5.05, z - 2.2);
      ceilingLights.add(panel);
    }
    scene.add(ceilingLights);

    const fiberRoutes: THREE.CatmullRomCurve3[] = [];
    const fiberBeds = new THREE.Group();
    const fiberBedMaterial = new THREE.MeshBasicMaterial({ color: '#237ca9', transparent: true, opacity: 0.42, toneMapped: false });
    const routeCount = compact ? 5 : 8;
    for (let index = 0; index < routeCount; index++) {
      const z = 12 - index * 7.2;
      const route = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.15, 4.18, z),
        new THREE.Vector3(-1.18, 4.12, z - 0.18),
        new THREE.Vector3(0, 3.82, z - 0.5),
        new THREE.Vector3(1.18, 4.12, z - 0.18),
        new THREE.Vector3(2.15, 4.18, z),
      ]);
      fiberRoutes.push(route);
      fiberBeds.add(new THREE.Mesh(new THREE.TubeGeometry(route, 36, 0.012, 5, false), fiberBedMaterial));
    }
    scene.add(fiberBeds);

    const pulseMaterial = new THREE.MeshBasicMaterial({ color: '#91e2ff', transparent: true, opacity: 0.92, toneMapped: false });
    const pulseGeometry = new THREE.SphereGeometry(0.047, 10, 8);
    const pulseCount = fiberRoutes.length * 2;
    const fiberSignals = new THREE.InstancedMesh(pulseGeometry, pulseMaterial, pulseCount);
    fiberSignals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    fiberSignals.frustumCulled = false;
    scene.add(fiberSignals);

    const traces = traceMesh(
      [
        [[-0.78, 18], [-0.78, -50]],
        [[0.78, 18], [0.78, -50]],
        [[-2.12, 12], [-2.12, -40]],
        [[2.12, 12], [2.12, -40]],
      ],
      { width: 0.047, y: 0.031, base: '#26394d', pulse: accent, baseOpacity: 0.35, speed: 3.2, spacing: 17, share: 0.35, fog: [7, 42] },
    );
    scene.add(traces);

    const guideMaterial = new THREE.MeshBasicMaterial({ color: blue, transparent: true, opacity: 0.21, toneMapped: false });
    const aisleGuides = new THREE.Group();
    const aisleLine = new THREE.BoxGeometry(0.022, 0.012, 110);
    for (const x of [-1.12, 1.12]) {
      const guide = new THREE.Mesh(aisleLine, guideMaterial);
      guide.position.set(x, 0.028, -12);
      aisleGuides.add(guide);
    }
    const floorMarker = new THREE.BoxGeometry(0.04, 0.012, 0.3);
    for (let z = 20; z > -48; z -= 5.5) {
      const marker = new THREE.Mesh(floorMarker, guideMaterial);
      marker.position.set(0, 0.029, z);
      aisleGuides.add(marker);
    }
    scene.add(aisleGuides);

    scene.add(new THREE.HemisphereLight('#b6cde3', '#0b1119', 1.25));
    const key = new THREE.DirectionalLight('#d2e4f5', 2.35);
    key.position.set(-7, 12, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#267eb6', 1.15);
    rim.position.set(6, 6, -28);
    scene.add(rim);
    const aisleGlow = new THREE.PointLight(blue, 95, 27, 1.55);
    const fill = new THREE.PointLight('#83b6dc', 46, 21, 1.7);
    const farGlow = new THREE.PointLight('#217bb4', 68, 30, 1.8);
    farGlow.position.set(0, 2.8, -34);
    scene.add(aisleGlow, fill, farGlow);

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const scrollState = { progress: 0 };
    const signalPoint = new THREE.Vector3();
    const signalObject = new THREE.Object3D();
    const ledColor = new THREE.Color();
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = container.current?.closest<HTMLElement>('.hero');
    const heroStage = container.current?.closest<HTMLElement>('.hero-stage');
    const heroStart = hero ? hero.getBoundingClientRect().top + scrollY : 0;
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX / innerWidth - 0.5;
      pointer.y = event.clientY / innerHeight - 0.5;
    };
    addEventListener('pointermove', onMove, { passive: true });

    return {
      scene,
      camera,
      update(time: number, delta: number) {
        eased.x = reducedMotion ? 0 : damp(eased.x, pointer.x, 1.5, delta);
        eased.y = reducedMotion ? 0 : damp(eased.y, pointer.y, 1.5, delta);
        const scrollRange = Math.max((hero?.offsetHeight ?? innerHeight) - (heroStage?.clientHeight ?? innerHeight), 1);
        const targetProgress = reducedMotion ? 0 : THREE.MathUtils.clamp((scrollY - heroStart) / scrollRange, 0, 1);
        scrollState.progress = reducedMotion ? 0 : damp(scrollState.progress, targetProgress, 3.35, delta);
        const progress = scrollState.progress;
        const idleMotion = reducedMotion ? 0 : 1;
        const aislePan = Math.sin(progress * Math.PI * 2) * 0.52;

        camera.position.set(
          eased.x * 0.42 + aislePan + Math.sin(time * 0.12) * 0.08 * idleMotion,
          2.42 - progress * 0.18 + eased.y * 0.1 + Math.sin(time * 0.16) * 0.025 * idleMotion,
          14.2 - progress * 15 + Math.sin(time * 0.1) * 0.08 * idleMotion,
        );
        camera.lookAt(
          eased.x * 0.16 + aislePan * 0.48 + Math.sin(time * 0.09) * 0.025 * idleMotion,
          2.22 - progress * 0.12 + Math.cos(time * 0.13) * 0.014 * idleMotion,
          -7.8 - progress * 15,
        );

        aisleGlow.position.set(Math.sin(time * 0.2) * 1.4, 3.15, 3 - progress * 22);
        aisleGlow.intensity = 74 + progress * 44;
        fill.position.set(-2.1, 2.1, -8 - progress * 15 + Math.cos(time * 0.16) * 2.6);
        for (let index = 0; index < blueLedPhases.length; index++) {
          const breathe = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(time * 1.55 - blueLedPhases[index] + progress * 3));
          ledColor.copy(blue).multiplyScalar(breathe);
          blueLeds.setColorAt(index, ledColor);
        }
        if (blueLeds.instanceColor) blueLeds.instanceColor.needsUpdate = true;

        const traceUniforms = traces.material.uniforms;
        if (traceUniforms.time) traceUniforms.time.value = time;
        if (traceUniforms.speed) traceUniforms.speed.value = 3.2 + progress * 7.2;
        if (traceUniforms.share) traceUniforms.share.value = 0.32 + progress * 0.68;
        if (traceUniforms.center?.value?.set) traceUniforms.center.value.set(0, 0, -progress * 15);

        for (let index = 0; index < pulseCount; index++) {
          const route = fiberRoutes[index % fiberRoutes.length];
          const lane = Math.floor(index / fiberRoutes.length);
          const routeProgress = (time * (0.11 + progress * 0.26) + lane * 0.48 + (index % fiberRoutes.length) * 0.075) % 1;
          route.getPointAt(routeProgress, signalPoint);
          signalObject.position.copy(signalPoint);
          signalObject.scale.setScalar(0.72 + 0.28 * Math.sin(routeProgress * Math.PI));
          signalObject.updateMatrix();
          fiberSignals.setMatrixAt(index, signalObject.matrix);
        }
        fiberSignals.instanceMatrix.needsUpdate = true;
        pulseMaterial.opacity = 0.58 + progress * 0.38;
      },
      dispose: () => removeEventListener('pointermove', onMove),
    };
  }, [accent]);

  return <div ref={container} className="scene" aria-hidden="true" />;
}
