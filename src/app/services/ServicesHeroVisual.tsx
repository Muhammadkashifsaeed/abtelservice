'use client';

import { useReducedMotion, motion, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent } from 'react';

/** A quiet, text-free visual system for the services landing hero. */
export default function ServicesHeroVisual() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.8 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.8 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 15);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -15);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="service-index-visual"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div
        className="service-index-scene"
        style={reduceMotion ? undefined : { x, y, rotateX: y, rotateY: x }}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.16, ease: [0.2, 0.7, 0.1, 1] }}
      >
        <div className="service-index-halo" />
        <div className="service-index-base" />
        <svg className="service-index-network" viewBox="0 0 600 600" fill="none">
          <defs>
            <linearGradient id="service-network-line" x1="96" y1="113" x2="488" y2="489" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3E9ACF" stopOpacity=".12" />
              <stop offset=".53" stopColor="#8BD9FF" stopOpacity=".7" />
              <stop offset="1" stopColor="#3E9ACF" stopOpacity=".08" />
            </linearGradient>
            <radialGradient id="service-network-glow">
              <stop stopColor="#73D2FF" />
              <stop offset="1" stopColor="#3E9ACF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="300" r="226" stroke="url(#service-network-line)" strokeDasharray="2 10" />
          <ellipse cx="300" cy="300" rx="242" ry="102" transform="rotate(-32 300 300)" stroke="url(#service-network-line)" />
          <ellipse cx="300" cy="300" rx="185" ry="78" transform="rotate(52 300 300)" stroke="url(#service-network-line)" strokeOpacity=".55" />
          <path d="M117 413 220 347l72 42 114-139 79 36" stroke="url(#service-network-line)" strokeWidth="1.4" />
          <path d="m161 190 78 37 77-71 102 67 69-41" stroke="url(#service-network-line)" strokeWidth="1.2" strokeOpacity=".6" />
          <path className="service-flow service-flow-a" d="M117 413 220 347l72 42 114-139 79 36" />
          <path className="service-flow service-flow-b" d="m161 190 78 37 77-71 102 67 69-41" />
          {[[117, 413], [220, 347], [292, 389], [406, 250], [485, 286], [161, 190], [239, 227], [316, 156], [418, 223], [487, 182]].map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`}>
              <circle className={index % 3 === 0 ? 'service-node-aura service-node-active' : 'service-node-aura'} cx={cx} cy={cy} r={index % 3 === 0 ? 15 : 10} fill="url(#service-network-glow)" opacity=".72" />
              <circle cx={cx} cy={cy} r={index % 3 === 0 ? 3.2 : 2.2} fill={index % 3 === 0 ? '#B8EDFF' : '#3E9ACF'} />
            </g>
          ))}
        </svg>

        <motion.div
          className="service-index-glass service-index-glass-main"
          animate={reduceMotion ? undefined : { y: [0, -8, 0], rotateZ: [-7, -6, -7] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="service-index-glass-top"><i /><i /><i /></div>
          <div className="service-index-blueprint">
            <span className="blueprint-axis" />
            <span className="blueprint-block blueprint-block-a" />
            <span className="blueprint-block blueprint-block-b" />
            <span className="blueprint-block blueprint-block-c" />
            <span className="blueprint-wire blueprint-wire-a" />
            <span className="blueprint-wire blueprint-wire-b" />
            <span className="blueprint-node blueprint-node-a" />
            <span className="blueprint-node blueprint-node-b" />
            <span className="blueprint-node blueprint-node-c" />
          </div>
          <div className="service-index-glass-footer"><i /><i /><i /><i /></div>
        </motion.div>

        <motion.div
          className="service-index-glass service-index-glass-side"
          animate={reduceMotion ? undefined : { y: [0, 9, 0], rotateZ: [8, 9, 8] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        >
          <span className="glass-side-ring" />
          <span className="glass-side-core" />
          <span className="glass-side-orbit" />
        </motion.div>

        <motion.div
          className="service-index-glass service-index-glass-chip"
          animate={reduceMotion ? undefined : { y: [0, -6, 0], rotateZ: [-13, -10, -13] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
        >
          <span /><span /><span /><span />
        </motion.div>
        <div className="service-index-light-sweep" />
        <div className="service-index-specular" />
      </motion.div>
    </div>
  );
}
