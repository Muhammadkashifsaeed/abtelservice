'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useText } from '@/lib/site';
import { createModels } from './models';
import { useScene } from './useScene';

export default function JourneyModelScene({ scene: modelName }: { scene: string }) {
  const container = useRef<HTMLDivElement>(null);
  const t = useText();
  const accent = t('settings.accent');

  useScene(container, ({ renderer }: { renderer: THREE.WebGLRenderer }) => {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(24, 1, 1, 180);
    camera.position.set(14, 14, 19);
    camera.lookAt(0, 1.8, 0);

    const model = createModels(accent).build(modelName);
    scene.add(model.group);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2),
      new THREE.ShadowMaterial({ opacity: 0.18 }),
    );
    ground.receiveShadow = true;
    scene.add(ground);

    scene.add(new THREE.HemisphereLight('#ffffff', '#d9dad8', 2.1));
    const key = new THREE.DirectionalLight('#ffffff', 2);
    key.position.set(-16, 30, 8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 5;
    key.shadow.normalBias = 0.04;
    Object.assign(key.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 75 });
    scene.add(key, key.target);

    return {
      scene,
      camera,
      update(time: number) {
        model.update(time);
      },
    };
  }, [modelName, accent]);

  return <div ref={container} className="scene service-scene-canvas" aria-hidden="true" />;
}
