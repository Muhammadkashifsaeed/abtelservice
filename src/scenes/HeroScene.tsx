import { useRef } from 'react';
import * as THREE from 'three';
import { traceMesh } from './traces';
import { damp, useScene } from './useScene';

/** A restrained, scroll-aware 3D data hall that keeps the former hero's motion and depth. */
export default function HeroScene({ accent }: { accent: string }) {
  const container = useRef<HTMLDivElement | null>(null);

  useScene(container, ({ renderer }) => {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080b10');
    scene.fog = new THREE.Fog('#080b10', 13, 48);
    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
    const blue = new THREE.Color(accent);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 120).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#111720', metalness: 0.42, roughness: 0.48 }),
    );
    floor.position.z = -12;
    scene.add(floor);

    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 100).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#0d1118', metalness: 0.18, roughness: 0.68 }),
    );
    ceiling.position.set(0, 5.5, -12);
    scene.add(ceiling);

    const rackShell = new THREE.MeshStandardMaterial({ color: '#202833', metalness: 0.7, roughness: 0.32 });
    const rackFront = new THREE.MeshStandardMaterial({ color: '#111821', metalness: 0.42, roughness: 0.54 });
    const vent = new THREE.MeshStandardMaterial({ color: '#303a47', metalness: 0.3, roughness: 0.58 });
    const ledBlue = new THREE.MeshBasicMaterial({ color: blue });
    const ledSoft = new THREE.MeshBasicMaterial({ color: '#9bc9e8' });

    const rack = new THREE.Group();
    const cabinet = new THREE.BoxGeometry(1.5, 4.25, 1.55);
    const front = new THREE.BoxGeometry(1.36, 4.05, 0.07);
    const rail = new THREE.BoxGeometry(0.035, 3.92, 0.035);
    const server = new THREE.BoxGeometry(1.18, 0.16, 0.48);
    const light = new THREE.BoxGeometry(0.035, 0.045, 0.025);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const z = 14 - i * 5.15;
        const x = side * (3.28 + (i > 7 ? 0.14 : 0));
        const unit = new THREE.Group();
        unit.position.set(x, 2.16, z);
        unit.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
        unit.add(new THREE.Mesh(cabinet, rackShell));
        const door = new THREE.Mesh(front, rackFront);
        door.position.z = 0.79;
        unit.add(door);

        for (const railX of [-0.56, 0.56]) {
          const vertical = new THREE.Mesh(rail, vent);
          vertical.position.set(railX, 0, 0.84);
          unit.add(vertical);
        }
        for (let row = 0; row < 12; row++) {
          const shelf = new THREE.Mesh(server, vent);
          shelf.position.set(0, -1.57 + row * 0.285, 0.82);
          unit.add(shelf);
          if (row % 2 === 0) {
            const indicator = new THREE.Mesh(light, row % 4 === 0 ? ledBlue : ledSoft);
            indicator.position.set(0.48, -1.57 + row * 0.285, 1.07);
            unit.add(indicator);
          }
        }
        rack.add(unit);
      }
    }
    scene.add(rack);

    // Fine grille detail makes each server shelf read as equipment rather than a solid block.
    const ventSlots = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.52, 0.014, 0.018),
      new THREE.MeshStandardMaterial({ color: '#11171e', metalness: 0.16, roughness: 0.72 }),
      20 * 12,
    );
    const ventSlot = new THREE.Object3D();
    const frontOffset = new THREE.Vector3(0, 0, 1.085);
    let ventIndex = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const z = 14 - i * 5.15;
        const x = side * (3.28 + (i > 7 ? 0.14 : 0));
        const rotation = side < 0 ? Math.PI / 2 : -Math.PI / 2;
        const facing = frontOffset.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), rotation);
        for (let row = 0; row < 12; row++) {
          ventSlot.position.set(x + facing.x, 2.16 - 1.57 + row * 0.285 + facing.y, z + facing.z);
          ventSlot.rotation.set(0, rotation, 0);
          ventSlot.updateMatrix();
          ventSlots.setMatrixAt(ventIndex++, ventSlot.matrix);
        }
      }
    }
    ventSlots.instanceMatrix.needsUpdate = true;
    scene.add(ventSlots);

    const beams = new THREE.Group();
    const beamMaterial = new THREE.MeshStandardMaterial({ color: '#1b2531', metalness: 0.62, roughness: 0.38 });
    for (let z = 17; z > -48; z -= 8) {
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.12, 0.16), beamMaterial);
      crossbar.position.set(0, 5.16, z);
      beams.add(crossbar);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.035, 5.6), new THREE.MeshBasicMaterial({ color: '#ccd9e6' }));
      strip.position.set(0, 5.08, z - 3.3);
      beams.add(strip);
    }
    scene.add(beams);

    const traces = traceMesh(
      [[[-0.6, 28], [-0.6, -52]], [[0.6, 28], [0.6, -52]]],
      { width: 0.055, y: 0.025, base: '#28384c', pulse: accent, baseOpacity: 0.46, speed: 5, spacing: 20, fog: [8, 40] },
    );
    scene.add(traces);

    const aisleGuides = new THREE.Group();
    const guideMaterial = new THREE.MeshBasicMaterial({ color: blue, transparent: true, opacity: 0.22, toneMapped: false });
    const aisleLine = new THREE.BoxGeometry(0.025, 0.012, 110);
    for (const x of [-1.12, 1.12]) {
      const guide = new THREE.Mesh(aisleLine, guideMaterial);
      guide.position.set(x, 0.025, -12);
      aisleGuides.add(guide);
    }
    const floorMarker = new THREE.BoxGeometry(0.045, 0.012, 0.34);
    for (let z = 20; z > -48; z -= 5.5) {
      const marker = new THREE.Mesh(floorMarker, guideMaterial);
      marker.position.set(0, 0.026, z);
      aisleGuides.add(marker);
    }
    scene.add(aisleGuides);

    scene.add(new THREE.HemisphereLight('#b5c9df', '#10151c', 1.15));
    const key = new THREE.DirectionalLight('#c7d7eb', 2.1);
    key.position.set(-7, 12, 5);
    scene.add(key);
    const aisleGlow = new THREE.PointLight(blue, 105, 23, 1.6);
    const fill = new THREE.PointLight('#83a6ce', 62, 18, 1.7);
    scene.add(aisleGlow, fill);

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
        const scrollShift = reducedMotion ? 0 : Math.min(Math.max(scrollY / Math.max(innerHeight, 1), 0), 1);
        camera.position.set(eased.x * 0.5, 2.45 + eased.y * 0.12, 10.8 - scrollShift * 1.1);
        camera.lookAt(eased.x * 0.2, 2.3, -9 - scrollShift * 2.4);
        aisleGlow.position.set(Math.sin(time * 0.22) * 1.8, 3.8, 1 - scrollShift * 11);
        fill.position.set(-2.2, 2.2, -10 + Math.cos(time * 0.18) * 3);
        ledBlue.color.copy(blue).multiplyScalar(0.78 + 0.22 * (0.5 + 0.5 * Math.sin(time * 2.2)));
        const uniforms = traces.material.uniforms;
        if (uniforms?.time) uniforms.time.value = time;
        if (uniforms?.center?.value?.set) uniforms.center.value.set(0, 0, -scrollShift * 12);
      },
      dispose: () => removeEventListener('pointermove', onMove),
    };
  }, [accent]);

  return <div ref={container} className="scene" aria-hidden="true" />;
}
