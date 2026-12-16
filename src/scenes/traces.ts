import * as THREE from 'three';

export type PathPoint = [number, number];
export type TraceOptions = {
  width?: number;
  y?: number;
  base: string;
  pulse: string;
  baseOpacity?: number;
  speed?: number;
  spacing?: number;
  share?: number;
  fog?: [number, number];
};

const direction = (a: PathPoint, b: PathPoint): PathPoint => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const l = Math.hypot(dx, dz) || 1;
  return [dx / l, dz / l];
};

/** Shifts a path sideways on the ground while keeping its corners clean. Points are [x, z]. */
export function offsetPath(points: PathPoint[], offset: number): PathPoint[] {
  return points.map((p, i) => {
    const before = i > 0 ? direction(points[i - 1], p) : direction(p, points[i + 1]);
    const after = i < points.length - 1 ? direction(p, points[i + 1]) : before;
    const nx = -(before[1] + after[1]);
    const nz = before[0] + after[0];
    const l = Math.hypot(nx, nz) || 1;
    const cos = (nx * -before[1] + nz * before[0]) / l;
    const miter = offset / Math.max(cos, 0.2);
    return [p[0] + (nx / l) * miter, p[1] + (nz / l) * miter];
  });
}

/**
 * Builds one flat mesh from many ground paths, with light pulses travelling along them.
 * `share` is the fraction of paths that carry light. `fog` fades the lines by distance from `center`.
 */
export function traceMesh(paths: PathPoint[][], { width = 0.06, y = 0.02, base, pulse, baseOpacity = 1, speed = 5, spacing = 26, share = 1, fog = [1e5, 1e6] }: TraceOptions): THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const position: number[] = [];
  const along: number[] = [];
  const phase: number[] = [];
  const index: number[] = [];
  paths.forEach((path, n) => {
    const left = offsetPath(path, width / 2);
    const right = offsetPath(path, -width / 2);
    const p = Math.abs((Math.sin((n + 1) * 91.7) * 43758.5) % 1);
    let length = 0;
    path.forEach((point, i) => {
      if (i) length += Math.hypot(point[0] - path[i - 1][0], point[1] - path[i - 1][1]);
      const v = position.length / 3;
      position.push(left[i][0], y, left[i][1], right[i][0], y, right[i][1]);
      along.push(length, length);
      phase.push(p, p);
      if (i) index.push(v - 2, v, v - 1, v - 1, v, v + 1);
    });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('along', new THREE.Float32BufferAttribute(along, 1));
  geometry.setAttribute('phase', new THREE.Float32BufferAttribute(phase, 1));
  geometry.setIndex(index);

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      time: { value: 0 },
      speed: { value: speed },
      spacing: { value: spacing },
      share: { value: share },
      base: { value: new THREE.Color(base) },
      pulse: { value: new THREE.Color(pulse) },
      baseOpacity: { value: baseOpacity },
      center: { value: new THREE.Vector3() },
      fade: { value: new THREE.Vector2(...fog) },
    },
    vertexShader: `
      attribute float along;
      attribute float phase;
      varying float vAlong;
      varying float vPhase;
      varying vec3 vWorld;
      void main() {
        vAlong = along;
        vPhase = phase;
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform float time, speed, spacing, share, baseOpacity;
      uniform vec3 base, pulse, center;
      uniform vec2 fade;
      varying float vAlong;
      varying float vPhase;
      varying vec3 vWorld;
      void main() {
        float p = fract((vAlong - time * speed * (0.7 + vPhase * 0.6)) / spacing + vPhase);
        float glow = smoothstep(0.5, 0.985, p) * (1.0 - smoothstep(0.985, 1.0, p)) * step(fract(vPhase * 7.13), share);
        float a = mix(baseOpacity, 1.0, glow) * (1.0 - smoothstep(fade.x, fade.y, distance(vWorld.xz, center.xz)));
        gl_FragColor = vec4(mix(base, pulse, glow), a);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  return mesh;
}
