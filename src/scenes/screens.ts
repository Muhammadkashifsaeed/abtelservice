import * as THREE from 'three';

/**
 * Small animated screens that show the studio's actual work: a website assembling itself, a shop
 * cart, a phone app, an AI chat, a page climbing the search results, code, and a desktop program.
 * Each one loops every CYCLE seconds: it plays first, then rests in its finished state.
 */
const CYCLE = 9;
// Where a loop rests. Visitors who prefer reduced motion see this moment.
const REST = 6.5;

export type ScreenName = 'web' | 'shop' | 'app' | 'mobileCode' | 'ai' | 'seo' | 'code' | 'desktop';

const palettes = {
  dark: { bg: '#141821', panel: '#232936', line: '#394253', text: '#eef0f4', muted: '#8a93a5' },
  light: { bg: '#fafaf8', panel: '#e4e4e1', line: '#cdcdc9', text: '#1b1d20', muted: '#8f9194' },
};
type ScreenTheme = keyof typeof palettes;
type ScreenColors = { bg: string; panel: string; line: string; text: string; muted: string; accent: string };
type ScreenDraw = (context: CanvasRenderingContext2D, colors: ScreenColors, time: number) => void;
type TextSegment = [text: string, color: string];
type ScreenCodeLine = TextSegment[];
const FONT = "'Libre Franklin Variable', Arial, sans-serif";

const part = (t: number, start: number, length: number): number => {
  const x = Math.min(Math.max((t - start) / length, 0), 1);
  return x * x * (3 - 2 * x);
};

function box(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string, r = 6, alpha = 1): void {
  if (w <= 0 || h <= 0 || alpha <= 0) return;
  g.globalAlpha = alpha;
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  g.fill();
  g.globalAlpha = 1;
}
function write(g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, color: string, weight = 600, align: CanvasTextAlign = 'left'): void {
  g.font = `${weight} ${size}px ${FONT}`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(text, x, y);
}
function windowBar(g: CanvasRenderingContext2D, c: ScreenColors, title: string): void {
  box(g, 0, 0, 640, 46, c.panel, 0);
  [c.accent, c.muted, c.muted].forEach((color, i) => box(g, 18 + i * 22, 17, 12, 12, color, 6));
  write(g, title, 320, 24, 17, c.muted, 500, 'center');
}

const drawings: Record<ScreenName, ScreenDraw> = {
  web(g, c, t) {
    windowBar(g, c, 'yourbusiness.com');
    const rise = (start: number): [number, number] => [part(t, start, 0.7), (1 - part(t, start, 0.7)) * 36];
    let [a, dy] = rise(0.2);
    box(g, 30, 66 + dy, 70, 16, c.text, 4, a);
    for (let i = 0; i < 3; i++) box(g, 400 + i * 72, 68 + dy, 52, 10, c.muted, 4, a);
    [a, dy] = rise(0.8);
    box(g, 30, 116 + dy, 270, 28, c.text, 4, a);
    box(g, 30, 154 + dy, 210, 28, c.text, 4, a);
    [a, dy] = rise(1.4);
    box(g, 30, 200 + dy, 230, 10, c.muted, 4, a);
    box(g, 30, 220 + dy, 190, 10, c.muted, 4, a);
    [a, dy] = rise(2);
    box(g, 30, 248 + dy, 128, 40, c.accent, 6, a);
    [a, dy] = rise(1.6);
    box(g, 340, 110 + dy, 270, 180, c.panel, 8, a);
    box(g, 430, 160 + dy, 170, 120, c.accent, 60, a * 0.85);
    for (let i = 0; i < 3; i++) {
      [a, dy] = rise(2.6 + i * 0.35);
      box(g, 30 + i * 197, 314 + dy, 183, 104, c.panel, 8, a);
      box(g, 46 + i * 197, 332 + dy, 26, 26, i === 1 ? c.accent : c.muted, 6, a);
      box(g, 46 + i * 197, 374 + dy, 120, 9, c.muted, 4, a);
      box(g, 46 + i * 197, 392 + dy, 84, 9, c.line, 4, a);
    }
  },

  shop(g, c, t) {
    windowBar(g, c, 'Your store');
    const added = [1.2, 2.6, 4].filter((s) => t > s + 0.7).length;
    write(g, 'New arrivals', 30, 80, 26, c.text);
    box(g, 534, 62, 76, 36, c.accent, 18);
    write(g, `Cart ${added}`, 572, 81, 17, '#070707', 650, 'center');
    const shapes: Array<(x: number) => void> = [(x) => box(g, x + 46, 160, 90, 70, c.muted, 12), (x) => box(g, x + 61, 138, 60, 100, c.muted, 30), (x) => box(g, x + 36, 184, 110, 44, c.muted, 22)];
    for (let i = 0; i < 3; i++) {
      const x = 30 + i * 197;
      const start = 1.2 + i * 1.4;
      const press = part(t, start, 0.2) - part(t, start + 0.3, 0.3);
      box(g, x, 112, 183, 306, c.panel, 8);
      shapes[i](x);
      box(g, x + 16, 278, 110, 12, c.text, 4);
      box(g, x + 16, 300, 60, 12, c.muted, 4);
      const done = t > start;
      box(g, x + 16 + press * 4, 352 + press * 3, 151 - press * 8, 46 - press * 6, done ? c.accent : c.text, 6);
      write(g, done ? 'Added' : 'Add to cart', x + 91, 376, 18, done ? '#070707' : c.bg, 650, 'center');
      // The product flies into the cart.
      const fly = part(t, start + 0.1, 0.7);
      if (fly > 0 && fly < 1) box(g, x + 80 + (560 - x - 80) * fly, 190 - 110 * fly, 34 * (1 - fly * 0.6), 34 * (1 - fly * 0.6), c.accent, 8);
    }
  },

  app(g, c, t) {
    write(g, '9:41', 34, 34, 17, c.text);
    box(g, 110, 20, 80, 22, c.line, 11);
    // Swipes from the booking list to the confirmation.
    const swipe = part(t, 3.4, 0.6);
    const left = -300 * swipe;
    write(g, 'Book a visit', 24 + left, 84, 27, c.text);
    for (let i = 0; i < 4; i++) {
      const a = part(t, 0.2 + i * 0.25, 0.5);
      const chosen = i === 1 && t > 2;
      box(g, 20 + left, 118 + i * 92 + (1 - a) * 30, 260, 78, chosen ? c.accent : c.panel, 14, a);
      box(g, 36 + left, 134 + i * 92 + (1 - a) * 30, 46, 46, chosen ? '#070707' : c.muted, 23, a);
      box(g, 98 + left, 142 + i * 92 + (1 - a) * 30, 118, 12, chosen ? '#070707' : c.text, 5, a);
      box(g, 98 + left, 164 + i * 92 + (1 - a) * 30, 78, 10, chosen ? '#070707' : c.muted, 5, a);
    }
    box(g, 20 + left, 520, 260, 62, t > 2 ? c.text : c.line, 14);
    write(g, 'Confirm', 150 + left, 552, 21, c.bg, 650, 'center');

    const x = 300 + left;
    const pop = part(t, 4.1, 0.5);
    box(g, x + 150 - 62 * pop, 210 - 62 * pop, 124 * pop, 124 * pop, c.accent, 62);
    g.strokeStyle = '#070707';
    g.lineWidth = 11;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const tick = part(t, 4.5, 0.4);
    if (tick > 0) {
      g.beginPath();
      g.moveTo(x + 122, 212);
      g.lineTo(x + 142, 232);
      g.lineTo(x + 142 + 38 * tick, 232 - 42 * tick);
      g.stroke();
    }
    write(g, 'Booked', x + 150, 318, 32, c.text, 650, 'center');
    box(g, x + 60, 352, 180, 11, c.muted, 5);
    box(g, x + 20, 410, 260, 100, c.panel, 14);
    box(g, x + 40, 436, 130, 12, c.text, 5);
    box(g, x + 40, 466, 90, 10, c.muted, 5);
  },

  mobileCode(g, c, t) {
    windowBar(g, c, 'BookingScreen.tsx');
    const lines: ScreenCodeLine[] = [
      [['import ', c.accent], ['{ useState } ', c.text], ['from ', c.accent], ["'react'", '#d7c59a'], [';', c.text]],
      [['import ', c.accent], ['{ Screen, Button } ', c.text], ['from ', c.accent], ["'./ui'", '#d7c59a'], [';', c.text]],
      [],
      [['export ', c.accent], ['function ', c.accent], ['BookingScreen() {', c.text]],
      [['  const ', c.accent], ['[date, setDate]', c.text], [' = ', c.accent], ['useState', '#b6d8f1'], ['(today);', c.text]],
      [],
      [['  return ', c.accent], ['(', c.text]],
      [['    <Screen ', c.text], ['safeArea', c.muted], ['>', c.text]],
      [['      <Header ', c.text], ['title=', c.accent], ['"Book a visit"', '#d7c59a'], [' />', c.text]],
      [['      <ScheduleList ', c.text], ['value=', c.accent], ['{date}', c.text], [' />', c.text]],
      [['      <Button ', c.text], ['onPress=', c.accent], ['{confirmBooking}', c.text], ['>', c.text]],
      [['        Book visit', c.text]],
      [['      </Button>', c.text]],
      [['    </Screen>', c.text]],
      [['  );', c.text]],
      [['}', c.text]],
    ];
    const total = lines.flat().reduce((sum, [text]) => sum + text.length, 0);
    let remaining = Math.floor(part(t, 0.25, 5.4) * total);
    let cursorX = 66;
    let cursorY = 76;
    lines.forEach((line, i) => {
      const y = 76 + i * 21;
      if (i === 9 && t > 2.2) box(g, 48, y - 10, 570, 20, c.accent, 3, 0.1);
      write(g, String(i + 1).padStart(2, '0'), 31, y, 13, c.muted, 500, 'center');
      let x = 62;
      g.font = "500 18px Consolas, 'Courier New', monospace";
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      for (const [text, color] of line) {
        const shown = text.slice(0, remaining);
        remaining -= shown.length;
        if (!shown) continue;
        g.fillStyle = color;
        g.fillText(shown, x, y);
        x += g.measureText(shown).width;
        cursorX = x;
        cursorY = y;
      }
    });
    if (t % 1 < 0.58) box(g, cursorX + 2, cursorY - 8, 2, 16, c.accent, 1);
    box(g, 0, 430, 640, 1, c.line, 0);
    box(g, 18, 446, 7, 7, c.accent, 4);
    write(g, 'TypeScript   ·   Mobile preview', 36, 450, 11, c.muted, 500);
    write(g, 'iOS / Android', 618, 450, 11, c.muted, 500, 'right');
  },

  ai(g, c, t) {
    windowBar(g, c, 'AI assistant');
    const bubble = (start: number, mine: boolean, y: number, h: number, lines: string[]) => {
      const a = part(t, start, 0.4);
      const w = 340;
      const x = mine ? 610 - w : 30;
      box(g, x, y + (1 - a) * 20, w, h, mine ? c.accent : c.panel, 16, a);
      lines.forEach((text, i) => {
        g.globalAlpha = a;
        write(g, text, x + 20, y + 27 + i * 27 + (1 - a) * 20, 20, mine ? '#070707' : c.text, 550);
        g.globalAlpha = 1;
      });
    };
    const typing = (from: number, to: number, y: number) => {
      if (t < from || t > to) return;
      box(g, 30, y, 92, 50, c.panel, 16);
      for (let i = 0; i < 3; i++) box(g, 52 + i * 19, y + 20 - Math.max(Math.sin(t * 9 - i), 0) * 7, 10, 10, c.muted, 5);
    };
    bubble(0.3, true, 68, 54, ['Are you open this week?']);
    typing(0.9, 2, 142);
    bubble(2, false, 142, 82, ['Yes! Would you like', 'to book a time?']);
    bubble(3.1, true, 244, 54, ['Friday morning, please']);
    typing(3.700, 4.700, 318);
    bubble(4.700, false, 318, 82, ['Done. Our team will', 'confirm with you.']);
  },

  seo(g, c, t) {
    box(g, 30, 24, 580, 54, c.panel, 27);
    const query = 'best service near me';
    write(g, query.slice(0, Math.floor(part(t, 0, 1.4) * query.length)), 92, 52, 21, c.text, 500);
    g.strokeStyle = c.muted;
    g.lineWidth = 4;
    g.beginPath();
    g.arc(60, 49, 9, 0, 7);
    g.moveTo(67, 56);
    g.lineTo(74, 63);
    g.stroke();
    // Your page climbs from fourth to first while the others move down.
    const climb = part(t, 2, 0.6) + part(t, 2.9, 0.6) + part(t, 3.8, 0.6);
    const row = (slot: number, mine: boolean) => {
      const y = 100 + slot * 82;
      box(g, 30, y, 580, 70, mine ? c.accent : c.panel, 10);
      box(g, 88, y + 17, mine ? 0 : 220, 14, c.text, 4, 0.6);
      box(g, 88, y + 43, 380, 9, mine ? '#070707' : c.muted, 4, mine ? 0.65 : 1);
      if (mine) write(g, 'Your business', 88, y + 25, 22, '#070707', 700);
      write(g, String(Math.round(slot) + 1), 59, y + 37, 24, mine ? '#070707' : c.muted, 650, 'center');
    };
    for (let i = 0; i < 3; i++) row(i + Math.min(Math.max(climb - (2 - i), 0), 1), false);
    row(3 - climb, true);
  },

  code(g, c, t) {
    windowBar(g, c, 'App.jsx');
    // Each line is a list of [text, colour].
    const lines: ScreenCodeLine[] = [
      [['import ', c.accent], ['{ Store } ', c.text], ['from ', c.accent], ["'./store'", c.muted]],
      [],
      [['export function ', c.accent], ['Website() {', c.text]],
      [['  return ', c.accent], ['(', c.text]],
      [['    <Page ', c.text], ['fast secure', c.muted], ['>', c.text]],
      [['      <Store ', c.text], ['checkout', c.muted], [' />', c.text]],
      [['      <Contact ', c.text], ['whatsapp', c.muted], [' />', c.text]],
      [['    </Page>', c.text]],
      [['  )', c.text]],
      [['}', c.text]],
    ];
    const total = lines.flat().reduce((n, [s]) => n + s.length, 0);
    let left = Math.floor(Math.min(t / 5.5, 1) * total);
    let cursor: [number, number] = [66, 76];
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = "500 22px Consolas, 'Courier New', monospace";
    lines.forEach((line, i) => {
      const y = 76 + i * 36;
      g.fillStyle = c.line;
      g.fillText(String(i + 1).padStart(2), 20, y);
      let x = 66;
      for (const [text, color] of line) {
        const shown = text.slice(0, left);
        left -= shown.length;
        if (!shown) continue;
        g.fillStyle = color;
        g.fillText(shown, x, y);
        x += g.measureText(shown).width;
        cursor = [x, y];
      }
    });
    if (t % 1 < 0.6) box(g, cursor[0] + 2, cursor[1] - 14, 11, 27, c.accent, 1);
  },

  desktop(g, c, t) {
    windowBar(g, c, 'Point of sale');
    box(g, 0, 46, 118, 394, c.panel, 0);
    for (let i = 0; i < 5; i++) box(g, 20, 72 + i * 48, 78, 28, i === 1 ? c.accent : c.line, 6);
    const sales = [0.35, 0.5, 0.42, 0.66, 0.6, 0.82, 1];
    write(g, 'Sales today', 146, 80, 23, c.text);
    sales.forEach((v, i) => {
      const h = 130 * v * part(t, 0.3 + i * 0.25, 0.7);
      box(g, 146 + i * 67, 242 - h, 48, h, i === 6 ? c.accent : c.muted, 5);
    });
    for (let i = 0; i < 4; i++) {
      const a = part(t, 2.2 + i * 0.6, 0.4);
      box(g, 146, 266 + i * 41 + (1 - a) * 14, 464, 32, c.panel, 6, a);
      box(g, 162, 277 + i * 41 + (1 - a) * 14, 120 + (i % 2) * 50, 10, c.text, 4, a);
      box(g, 532, 277 + i * 41 + (1 - a) * 14, 62, 10, c.accent, 4, a);
    }
  },
};

/** Width divided by height. */
export const screenAspect = (name: ScreenName): number => (name === 'app' ? 300 / 620 : 640 / 440);

/** Creates one animated screen. Call `update(time)` each frame; it redraws at most 20 times a second. */
export function createScreen(name: ScreenName, theme: ScreenTheme, accent: string, offset = 0) {
  const canvas = document.createElement('canvas');
  const [w, h] = name === 'app' ? [300, 620] : [640, 440];
  const resolutionScale = name === 'mobileCode' ? 2 : 1;
  canvas.width = w * resolutionScale;
  canvas.height = h * resolutionScale;
  const g = canvas.getContext('2d', { willReadFrequently: true }); // kept in memory, which uploads much faster
  if (!g) throw new Error('A 2D canvas context is required to draw the scene screens.');
  if (resolutionScale > 1) g.scale(resolutionScale, resolutionScale);
  const colors = { ...palettes[theme], accent };
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = name === 'mobileCode' ? 16 : 8;
  let last = -1;
  const update = (time: number) => {
    const now = Math.floor(time * 20);
    if (now === last) return;
    last = now;
    box(g, 0, 0, w, h, colors.bg, 0);
    drawings[name](g, colors, (time + REST + offset) % CYCLE);
    texture.needsUpdate = true;
  };
  update(0);
  return { texture, update };
}
