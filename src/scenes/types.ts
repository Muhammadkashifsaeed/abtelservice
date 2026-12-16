import type { RefObject } from 'react';
import type * as THREE from 'three';

export type SceneContext = {
  renderer: THREE.WebGLRenderer;
  container: HTMLElement;
};

export type SceneWorld = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (time: number, delta: number) => void;
  resize?: (width: number, height: number) => void;
  dispose?: () => void;
};

export type SceneFactory = (context: SceneContext) => SceneWorld;
export type SceneContainerRef = RefObject<HTMLElement | null>;

export type SceneService = {
  id: number | string;
  scene: string;
  technologies: string[];
};
