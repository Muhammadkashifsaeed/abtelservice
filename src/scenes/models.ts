import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createScreen, screenAspect } from './screens';
import type { ScreenName } from './screens';

const smooth = THREE.MathUtils.smootherstep;
type ModelName = 'browser' | 'store' | 'phone' | 'chip' | 'chart' | 'desktop' | 'blocks';
type ModelDefinition = {
  group: THREE.Group;
  anchors: THREE.Vector3Tuple[];
  update: (time: number) => void;
};
type DisplayDefinition = { group: THREE.Group; update: (time: number) => void };

/**
 * Clay-style miniatures, one per service, each acting out that service. Every builder returns a
 * group standing on y = 0, roughly 8 units wide, two `anchors` where the technology labels attach,
 * and an optional `update(time)` that moves it.
 */
export function createModels(accent: string) {
  const clay = new THREE.MeshStandardMaterial({ color: '#ecebe8', roughness: 0.85 });
  const soft = new THREE.MeshStandardMaterial({ color: '#d6d6d3', roughness: 0.85 });
  const mid = new THREE.MeshStandardMaterial({ color: '#a9abad', roughness: 0.7 });
  const dark = new THREE.MeshStandardMaterial({ color: '#2a2d31', roughness: 0.5 });
  const glow = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6, emissive: accent, emissiveIntensity: 0.35 });

  const unit = new THREE.BoxGeometry(1, 1, 1);
  const finish = (mesh: THREE.Mesh, x: number, y: number, z: number): THREE.Mesh => {
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  // Boxes are placed by the centre of their base.
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material = clay): THREE.Mesh => {
    const mesh = finish(new THREE.Mesh(unit, material), x, y + h / 2, z);
    mesh.scale.set(w, h, d);
    return mesh;
  };
  const round = (w: number, h: number, d: number, r: number, x: number, y: number, z: number, material: THREE.Material = clay): THREE.Mesh =>
    finish(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), material), x, y + h / 2, z);
  const cylinder = (r: number, h: number, x: number, y: number, z: number, material: THREE.Material = clay): THREE.Mesh =>
    finish(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40), material), x, y + h / 2, z);
  const group = (...children: THREE.Object3D[]): THREE.Group => {
    const g = new THREE.Group();
    g.add(...children);
    return g;
  };
  const at = (g: THREE.Group, x: number, y: number, z: number, ry = 0): THREE.Group => {
    g.position.set(x, y, z);
    g.rotation.y = ry;
    return g;
  };

  /** A standing device whose face is an animated screen. Returns { group, update }. */
  const display = (name: ScreenName, w: number, { theme = 'light', frame = 0.12, body = dark, offset = 0 }: { theme?: 'light' | 'dark'; frame?: number; body?: THREE.Material; offset?: number } = {}): DisplayDefinition => {
    const h = w / screenAspect(name);
    const screen = createScreen(name, theme, accent, offset);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: screen.texture }));
    face.position.set(0, h / 2 + frame, 0.16);
    return { group: group(round(w + frame * 2, h + frame * 2, 0.3, 0.12, 0, 0, 0, body), face), update: screen.update };
  };

  const builders: Record<ModelName, () => ModelDefinition> = {
    // A web page assembling itself while its code is written next to it.
    browser: () => {
      const page = display('web', 6);
      const code = display('code', 3.6, { theme: 'dark' });
      return {
        group: group(box(9, 0.3, 7, 0, 0, 0, soft), at(page.group, -0.8, 0.3, -1.6), at(code.group, 1.9, 0.3, 1.5), box(1.6, 0.25, 1.6, -3, 0.3, 1.8), box(1, 0.5, 1, -3, 0.55, 1.8, soft)),
        anchors: [[-2.8, 4.7, -1.6], [3.7, 3.1, 1.5]],
        update(t) {
          page.update(t);
          code.update(t);
        },
      };
    },

    // Products are added to the cart above the shop, and orders leave through the door.
    store: () => {
      const sign = display('shop', 4.2);
      const g = group(
        box(9, 0.3, 7, 0, 0, 0, soft),
        box(5.6, 3, 3.6, -0.6, 0.3, -1.1), box(6, 0.3, 4, -0.6, 3.3, -1.1, soft),
        box(2.4, 1.4, 0.1, -1.9, 1, 0.74, dark), box(1.2, 2, 0.1, 1, 0.3, 0.74, dark),
        at(sign.group, -0.6, 3.6, -0.6),
        box(1, 0.06, 2.7, 1, 0.3, 2.1, mid), box(3.4, 0.06, 1, 2.7, 0.3, 2.95, mid),
      );
      for (let i = 0; i < 9; i++) {
        const strip = box(0.64, 0.12, 1.5, -3.16 + i * 0.64, 2.5, 1.35, i % 2 ? clay : glow);
        strip.rotation.x = 0.42;
        g.add(strip);
      }
      const parcels = [0, 1, 2, 3].map(() => {
        const parcel = group(box(0.7, 0.6, 0.7, 0, 0, 0), box(0.14, 0.62, 0.72, 0, 0, 0, glow));
        g.add(parcel);
        return parcel;
      });
      return {
        group: g,
        anchors: [[-2.6, 6.8, -0.6], [4.2, 1.1, 2.95]],
        update(t) {
          sign.update(t);
          parcels.forEach((parcel, i) => {
            const k = (t * 0.11 + i / 4 + 0.12) % 1;
            const d = k * 5.2;
            parcel.position.set(1 + Math.max(d - 2.1, 0), 0.36, 0.85 + Math.min(d, 2.1));
            parcel.scale.setScalar(Math.max(smooth(k, 0, 0.08) * (1 - smooth(k, 0.92, 1)), 0.001));
          });
        },
      };
    },

    // App UI on a phone, with its code running on a laptop beside it.
    phone: () => {
      const code = display('mobileCode', 3.9, { theme: 'dark', offset: 2 });
      const front = display('app', 2.3, { offset: 4 });
      const keys: THREE.Mesh[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 9; c++) {
          keys.push(box(0.28, 0.045, 0.19, -3.15 + c * 0.34, 0.48, -0.34 + r * 0.29, mid));
        }
      }
      return {
        group: group(
          box(8.6, 0.3, 6.6, 0, 0, 0, soft),
          round(4.25, 0.16, 2.15, 0.08, -1.65, 0.3, 0.35, dark),
          round(1.05, 0.025, 0.62, 0.04, -1.65, 0.46, 0.92, mid),
          round(3.55, 0.14, 0.14, 0.05, -1.65, 0.42, -0.86, mid),
          at(code.group, -1.65, 0.56, -1.66, 0.12),
          round(2.8, 0.2, 1.9, 0.08, 1.7, 0.3, 1.1, soft),
          at(front.group, 1.7, 0.5, 1.1, 0.12),
          ...keys,
        ),
        anchors: [[-2.7, 5.8, -0.9], [2.9, 5.4, 1.1]],
        update(t) {
          code.update(t);
          front.update(t);
          code.group.position.y = 0.56 + Math.sin(t * 0.9) * 0.08;
          front.group.position.y = 0.7 + Math.sin(t * 0.9 + 2) * 0.12;
          const pressed = Math.floor(t * 7) % keys.length;
          keys.forEach((key, i) => { key.position.y = 0.5025 - (i === pressed ? 0.02 : 0); });
        },
      };
    },

    // A chip thinking, and the conversation it is holding.
    chip: () => {
      const chat = display('ai', 4.6);
      const core = new THREE.Group();
      const nodes = ([[0, 0, 0], [1, -0.4, 0.4], [-0.9, -0.3, 0.6], [0.3, -0.3, -1], [-0.2, 0.8, 0.2]] satisfies THREE.Vector3Tuple[]).map(([x, y, z], i) => {
        const node = finish(new THREE.Mesh(new THREE.SphereGeometry(i ? 0.22 : 0.38, 24, 16), i ? clay : glow), x, y, z);
        core.add(node);
        if (i) {
          const to = new THREE.Vector3(x, y, z);
          const rod = cylinder(0.045, to.length(), 0, 0, 0, mid);
          rod.position.copy(to).multiplyScalar(0.5);
          rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.normalize());
          core.add(rod);
        }
        return node;
      });
      const die = round(1.9, 0.35, 1.9, 0.08, 0, 1.4, 0, glow);
      const chip = group(round(4.2, 0.6, 4.2, 0.12, 0, 0.45, 0), round(3, 0.35, 3, 0.1, 0, 1.05, 0, soft), die, core);
      for (let i = -3; i <= 3; i++) {
        for (const s of [-1, 1]) chip.add(box(0.24, 0.4, 0.7, i * 0.54, 0.3, s * 2.4, mid), box(0.7, 0.4, 0.24, s * 2.4, 0.3, i * 0.54, mid));
      }
      core.position.y = 2.9;
      return {
        group: group(box(9.4, 0.3, 8, 0, 0, 0, soft), at(chip, -1.6, 0, 0.9), at(chat.group, 1.9, 0.3, -2.9)),
        anchors: [[-3.4, 1.1, 2.8], [4, 3.7, -2.9]],
        update(t) {
          chat.update(t);
          core.rotation.y = t * 0.5;
          nodes.forEach((n, i) => n.scale.setScalar(1 + Math.max(Math.sin(t * 3 - i * 1.2), 0) * 0.3));
          die.scale.y = 1 + Math.max(Math.sin(t * 3), 0) * 0.25;
        },
      };
    },

    // Traffic grows bar by bar while a page climbs the search results under the magnifier.
    chart: () => {
      const results = display('seo', 4.4);
      const heights = [0.9, 1.4, 1.9, 2.6, 3.4, 4.5];
      const bars = heights.map((_, i) => box(0.85, 1, 0.85, -1.3 + i * 1, 0.3, -2.4, i === 5 ? glow : i % 2 ? soft : clay));
      const ring = finish(new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.14, 20, 56), dark), 0, 0, 0);
      const handle = cylinder(0.14, 1.2, 0, 0, 0, dark);
      handle.position.set(-0.95, 0.95, 0);
      handle.rotation.z = Math.PI / 4;
      const lens = group(ring, handle);
      return {
        group: group(box(9, 0.3, 7, 0, 0, 0, soft), ...bars, at(results.group, -1.5, 0.3, 1.9), lens),
        anchors: [[3.7, 5, -2.4], [-3.6, 3.6, 1.9]],
        update(t) {
          results.update(t);
          const k = (t + 6.5) % 9;
          bars.forEach((bar, i) => {
            const h = heights[i] * (0.25 + 0.75 * smooth(k, 0.4 + i * 0.5, 1.6 + i * 0.5) * (1 - smooth(k, 8.4, 9)));
            bar.scale.y = h;
            bar.position.y = 0.3 + h / 2;
          });
          // Follows the highlighted result from fourth place to first.
          lens.position.set(-3.1, 1.28 + (smooth(k, 2, 4.4) - smooth(k, 8.4, 9)) * 1.22, 2.45);
        },
      };
    },

    // Till software running on a desktop computer, printing receipts.
    desktop: () => {
      const screen = display('desktop', 4.9);
      const receipt = box(0.9, 1, 0.04, 3.2, 0, 0.4, clay);
      const keys: THREE.Mesh[] = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) keys.push(box(0.32, 0.08, 0.26, -3.1 + c * 0.4, 0.45, 1.36 + r * 0.34, soft));
      return {
        group: group(
          box(9, 0.3, 6.6, 0, 0, 0, soft),
          box(2, 0.15, 1.4, -1.3, 0.3, -0.9, mid), box(0.5, 1.2, 0.3, -1.3, 0.4, -1.1, mid), at(screen.group, -1.3, 1.2, -0.9),
          round(3.8, 0.16, 1.2, 0.06, -1.5, 0.3, 1.7), ...keys, round(0.55, 0.2, 0.8, 0.09, 1.2, 0.3, 1.7),
          round(1.7, 1.3, 1.9, 0.12, 3.2, 0.3, 0.4), box(1.1, 0.06, 0.2, 3.2, 1.58, 0.4, dark), box(0.2, 0.2, 0.06, 3.7, 0.7, 1.36, glow), receipt,
        ),
        anchors: [[-3.6, 4.9, -0.9], [4, 1.7, 0.4]],
        update(t) {
          screen.update(t);
          const h = 0.1 + smooth((t * 0.22 + 0.6) % 1, 0.1, 0.7) * 1.2;
          receipt.scale.y = h;
          receipt.position.y = 1.6 + h / 2;
          const pressed = Math.floor(t * 7) * 11 % keys.length;
          keys.forEach((key, i) => { key.position.y = i === pressed ? 0.45 : 0.49; });
        },
      };
    },

    // For any other service: parts coming together into one product.
    blocks: () => {
      const parts = [
        round(2.6, 2.6, 2.6, 0.1, -1.4, 0.3, -0.6), round(2.6, 1.6, 2.6, 0.1, 1.2, 0.3, -0.6, soft),
        round(2.6, 1.6, 2.6, 0.1, -1.4, 2.9, -0.6, soft), round(2.6, 2.6, 2.6, 0.1, 1.2, 1.9, -0.6, glow),
      ];
      const rest = parts.map((p) => p.position.y);
      return {
        group: group(box(9, 0.3, 7, 0, 0, 0, soft), ...parts),
        anchors: [[-1.4, 4.6, -0.6], [2.4, 4.6, -0.6]],
        update(t) {
          const k = (t + 5) % 8;
          parts.forEach((p, i) => { p.position.y = rest[i] + (1 - smooth(k, i * 0.5, 1.2 + i * 0.5) + smooth(k, 7.2, 8)) * (0.6 + i * 0.5); });
        },
      };
    },
  };

  return {
    build: (name: string): ModelDefinition => {
      const builder = Object.prototype.hasOwnProperty.call(builders, name) ? builders[name as ModelName] : builders.blocks;
      const model = builder();
      model.update(0);
      return model;
    },
    /** Small plain blocks scattered between the main miniatures. */
    filler: (rnd: () => number, x: number, z: number): THREE.Group => {
      const g = group(box(2 + rnd() * 2, 0.5 + rnd() * 0.9, 1.6 + rnd() * 1.6, 0, 0, 0));
      if (rnd() > 0.4) g.add(box(0.9, 0.5, 0.9, 0.2, 0.9, 0, soft));
      g.add(box(0.8, 0.4, 0.8, 2.4, 0, 0.8, soft), box(0.8, 0.4, 0.8, 2.4, 0, -0.4, soft));
      return at(g, x, 0, z, rnd() > 0.5 ? Math.PI / 2 : 0);
    },
  };
}
