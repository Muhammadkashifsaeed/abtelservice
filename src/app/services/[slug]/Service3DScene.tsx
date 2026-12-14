'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Grid, Line, RoundedBox, Sparkles, Torus } from '@react-three/drei';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { Group, Mesh } from 'three';
import { MathUtils, Vector3 } from 'three';
import { useReducedMotion } from 'motion/react';

const BLUE = '#3E9ACF';
const ICE = '#B8E8FC';
const PALE = '#EAF8FF';
const DEEP = '#0B1720';
const MID = '#153244';
type Point = [number, number, number];

function SceneFloat({ children, animate, speed = 0.55, lift = 0.12, tilt = 0.08 }: { children: ReactNode; animate: boolean; speed?: number; lift?: number; tilt?: number }) {
  return <Float speed={animate ? speed : 0} floatIntensity={animate ? lift : 0} rotationIntensity={animate ? tilt : 0}>{children}</Float>;
}

function OrbitRig({ children, animate, speed = 0.08 }: { children: ReactNode; animate: boolean; speed?: number }) {
  const ref = useRef<Group | null>(null);
  useFrame((_, delta) => { if (animate && ref.current) ref.current.rotation.z += delta * speed; });
  return <group ref={ref}>{children}</group>;
}

function BrowserFrame({ position, scale = 1, tilt = 0 }: { position: Point; scale?: number; tilt?: number }) {
  return <group position={position} scale={scale} rotation={[0.075, tilt, -0.045]}>
    <RoundedBox args={[2.82, 2.02, 0.16]} radius={0.1} smoothness={8}>
      <meshPhysicalMaterial color="#0A1720" metalness={0.82} roughness={0.2} clearcoat={1} clearcoatRoughness={0.13} />
    </RoundedBox>
    <RoundedBox args={[2.69, 1.88, 0.025]} position={[0, 0, 0.085]} radius={0.065} smoothness={6}>
      <meshStandardMaterial color="#F3F8FA" roughness={0.4} />
    </RoundedBox>
    <RoundedBox args={[2.69, 0.3, 0.025]} position={[0, 0.79, 0.105]} radius={0.055}>
      <meshStandardMaterial color="#FFFFFF" roughness={0.32} />
    </RoundedBox>
    {[-1.12, -0.98, -0.84].map((x, index) => <mesh key={x} position={[x, 0.79, 0.125]}>
      <circleGeometry args={[0.033, 20]} /><meshBasicMaterial color={index === 0 ? BLUE : '#B7C5CB'} />
    </mesh>)}
    <RoundedBox args={[0.16, 0.16, 0.025]} position={[-0.53, 0.79, 0.13]} radius={0.035}>
      <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.12} />
    </RoundedBox>
    <RoundedBox args={[0.44, 0.045, 0.02]} position={[-0.16, 0.79, 0.13]} radius={0.02}><meshBasicMaterial color="#243E4B" /></RoundedBox>
    <RoundedBox args={[0.32, 0.04, 0.02]} position={[0.78, 0.79, 0.13]} radius={0.02}><meshBasicMaterial color="#A7B9C1" /></RoundedBox>
    <RoundedBox args={[0.34, 0.11, 0.025]} position={[1.02, 0.79, 0.13]} radius={0.035}><meshBasicMaterial color={BLUE} /></RoundedBox>
    <RoundedBox args={[1.12, 0.12, 0.025]} position={[-0.67, 0.45, 0.115]} radius={0.045}>
      <meshBasicMaterial color="#173242" />
    </RoundedBox>
    <RoundedBox args={[0.9, 0.065, 0.025]} position={[-0.78, 0.25, 0.115]} radius={0.025}><meshBasicMaterial color="#6A828D" /></RoundedBox>
    <RoundedBox args={[0.72, 0.055, 0.025]} position={[-0.87, 0.12, 0.115]} radius={0.025}><meshBasicMaterial color="#A3B4BB" /></RoundedBox>
    <RoundedBox args={[0.42, 0.12, 0.025]} position={[-0.98, -0.12, 0.115]} radius={0.035}><meshBasicMaterial color={BLUE} /></RoundedBox>
    <RoundedBox args={[0.78, 0.6, 0.04]} position={[0.62, 0.24, 0.12]} radius={0.07}>
      <meshPhysicalMaterial color="#CDEAF5" metalness={0.16} roughness={0.36} clearcoat={0.7} />
    </RoundedBox>
    <RoundedBox args={[0.55, 0.17, 0.025]} position={[0.62, 0.23, 0.15]} radius={0.05}>
      <meshStandardMaterial color="#8AC9E5" roughness={0.38} />
    </RoundedBox>
    <mesh position={[0.62, 0.23, 0.17]} rotation={[0, 0, Math.PI / 4]}>
      <torusGeometry args={[0.15, 0.018, 8, 40]} /><meshBasicMaterial color="#F0FBFF" />
    </mesh>
    {[-0.55, 0.14, 0.83].map((x, index) => <group key={x} position={[x, -0.48, 0.12]}>
      <RoundedBox args={[0.58, 0.28, 0.035]} radius={0.04}>
        <meshStandardMaterial color={index === 1 ? '#E0F1F7' : '#FFFFFF'} roughness={0.44} />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.035, 0.02]} position={[-0.09, 0.055, 0.03]} radius={0.015}><meshBasicMaterial color={index === 1 ? BLUE : '#8BA5B0'} /></RoundedBox>
      <RoundedBox args={[0.38, 0.026, 0.02]} position={[-0.05, -0.035, 0.03]} radius={0.012}><meshBasicMaterial color="#B4C4CA" /></RoundedBox>
    </group>)}
  </group>;
}

function CodePanel({ position, scale, animate }: { position: Point; scale: number; animate: boolean }) {
  const codeRows = [
    { y: 0.3, width: 0.64, x: -0.2, color: ICE }, { y: 0.13, width: 0.82, x: -0.08, color: '#8DBFD6' },
    { y: -0.04, width: 0.57, x: 0.04, color: '#E1F1F7' }, { y: -0.21, width: 0.72, x: -0.02, color: BLUE },
    { y: -0.38, width: 0.48, x: 0.13, color: '#A8D8EB' },
  ];
  return <SceneFloat animate={animate} speed={0.56} lift={0.14} tilt={0.07}>
    <group position={position} scale={scale} rotation={[0.035, 0.16, -0.075]}>
      <RoundedBox args={[1.54, 1.34, 0.12]} radius={0.09} smoothness={7}>
        <meshPhysicalMaterial color="#07141D" metalness={0.72} roughness={0.23} clearcoat={0.9} />
      </RoundedBox>
      <RoundedBox args={[1.43, 1.22, 0.018]} position={[0, 0, 0.065]} radius={0.06}>
        <meshStandardMaterial color="#102632" roughness={0.43} />
      </RoundedBox>
      <RoundedBox args={[1.42, 0.22, 0.02]} position={[0, 0.49, 0.082]} radius={0.05}>
        <meshStandardMaterial color="#172F3D" />
      </RoundedBox>
      {[-0.54, -0.42, -0.3].map((x, index) => <mesh key={x} position={[x, 0.49, 0.1]}>
        <circleGeometry args={[0.025, 16]} /><meshBasicMaterial color={index === 0 ? BLUE : '#75909C'} />
      </mesh>)}
      <RoundedBox args={[0.4, 0.035, 0.018]} position={[-0.27, 0.49, 0.105]} radius={0.015}><meshBasicMaterial color="#B1C8D2" /></RoundedBox>
      {codeRows.map((row, index) => <RoundedBox key={index} args={[row.width, 0.035, 0.018]} position={[row.x, row.y - 0.1, 0.09]} radius={0.015}>
        <meshBasicMaterial color={row.color} transparent opacity={index === 2 ? 0.9 : 0.7} />
      </RoundedBox>)}
      <mesh position={[0.51, -0.46, 0.12]}><sphereGeometry args={[0.035, 16, 16]} /><meshBasicMaterial color="#83D0B1" toneMapped={false} /></mesh>
    </group>
  </SceneFloat>;
}

function WebScene({ animate }: { animate: boolean }) {
  return <>
    <Grid position={[0, -1.42, -1.35]} rotation={[0, 0, 0]} args={[7.4, 5.2]} cellSize={0.38} sectionSize={1.52} cellColor="#1B3B4E" sectionColor={BLUE} fadeDistance={6} fadeStrength={1.3} infiniteGrid={false} />
    <SceneFloat animate={animate} speed={0.34} lift={0.075} tilt={0.035}>
      <BrowserFrame position={[-0.24, 0.12, 0.08]} scale={0.98} tilt={-0.085} />
    </SceneFloat>
    <CodePanel position={[1.42, -0.72, 0.48]} scale={0.83} animate={animate} />
    <OrbitRig animate={animate} speed={0.035}>
      <Torus args={[1.94, 0.008, 8, 120]} position={[-0.18, 0.08, -0.5]} rotation={[0.88, 0.16, -0.12]}>
        <meshBasicMaterial color={ICE} transparent opacity={0.34} />
      </Torus>
      <mesh position={[-1.68, -0.95, 0.1]}><sphereGeometry args={[0.052, 20, 20]} /><meshStandardMaterial color={ICE} emissive={BLUE} emissiveIntensity={0.75} toneMapped={false} /></mesh>
      <mesh position={[0.92, 1.25, -0.1]}><sphereGeometry args={[0.045, 20, 20]} /><meshStandardMaterial color={PALE} emissive={BLUE} emissiveIntensity={0.6} toneMapped={false} /></mesh>
    </OrbitRig>
    <Line points={[[-1.78, -1.02, 0], [-1.35, -1.34, 0], [0.38, -1.34, 0], [1.02, -1.03, 0]]} color={BLUE} lineWidth={1.1} transparent opacity={0.5} />
    <Sparkles count={14} scale={[3.6, 2.7, 1.6]} size={0.9} speed={animate ? 0.12 : 0} color={ICE} opacity={0.45} />
  </>;
}

function Phone({ position, scale, angle = 0, animate }: { position: Point; scale: number; angle?: number; animate: boolean }) {
  return <SceneFloat animate={animate} speed={0.48} lift={0.13} tilt={0.055}>
    <group position={position} scale={scale} rotation={[0.04, angle, -0.09]}>
      <RoundedBox args={[0.94, 1.94, 0.14]} radius={0.15} smoothness={8}>
        <meshPhysicalMaterial color="#07121A" metalness={0.86} roughness={0.18} clearcoat={1} clearcoatRoughness={0.14} />
      </RoundedBox>
      <RoundedBox args={[0.85, 1.79, 0.018]} position={[0, 0, 0.078]} radius={0.115} smoothness={6}>
        <meshStandardMaterial color="#EAF7FC" roughness={0.38} />
      </RoundedBox>
      <RoundedBox args={[0.27, 0.045, 0.018]} position={[0, 0.79, 0.093]} radius={0.02}><meshBasicMaterial color="#07121A" /></RoundedBox>
      <RoundedBox args={[0.55, 0.28, 0.025]} position={[0, 0.39, 0.094]} radius={0.075}><meshStandardMaterial color="#CBEAF6" roughness={0.5} /></RoundedBox>
      <RoundedBox args={[0.59, 0.075, 0.025]} position={[-0.03, 0.02, 0.094]} radius={0.03}><meshBasicMaterial color={BLUE} /></RoundedBox>
      <RoundedBox args={[0.42, 0.055, 0.025]} position={[-0.11, -0.16, 0.094]} radius={0.025}><meshBasicMaterial color="#91A9B6" /></RoundedBox>
      <RoundedBox args={[0.58, 0.22, 0.025]} position={[0, -0.49, 0.094]} radius={0.06}><meshStandardMaterial color="#D7EEF7" roughness={0.48} /></RoundedBox>
      <RoundedBox args={[0.58, 0.16, 0.025]} position={[0, -0.71, 0.094]} radius={0.06}><meshStandardMaterial color="#A9D9ED" roughness={0.48} /></RoundedBox>
      <mesh position={[0, -0.84, 0.094]}><circleGeometry args={[0.025, 20]} /><meshBasicMaterial color="#708794" /></mesh>
    </group>
  </SceneFloat>;
}

function MobileScene({ animate }: { animate: boolean }) {
  return <>
    <Phone position={[-0.58, 0.02, -0.15]} scale={1.03} angle={-0.14} animate={animate} />
    <Phone position={[0.76, -0.04, -0.62]} scale={0.81} angle={0.2} animate={animate} />
    <OrbitRig animate={animate} speed={0.045}>
      <Torus args={[1.72, 0.012, 10, 120]} rotation={[1.08, 0.16, 0.14]}><meshStandardMaterial color={ICE} metalness={0.72} roughness={0.24} emissive={BLUE} emissiveIntensity={0.18} /></Torus>
      <mesh position={[1.48, 0.82, 0.05]}><sphereGeometry args={[0.075, 20, 20]} /><meshStandardMaterial color={PALE} emissive={BLUE} emissiveIntensity={0.8} /></mesh>
    </OrbitRig>
    <pointLight position={[0.2, 1.45, 1.1]} intensity={3.5} distance={4} color={ICE} />
  </>;
}

function MarketingScene({ animate }: { animate: boolean }) {
  const bars: { x: number; h: number; color: string }[] = [
    { x: -1.24, h: 0.52, color: '#316D8E' }, { x: -0.76, h: 0.8, color: '#3B85AC' },
    { x: -0.28, h: 1.02, color: '#4B9CC4' }, { x: 0.2, h: 1.28, color: '#65B4D8' },
    { x: 0.68, h: 1.62, color: BLUE }, { x: 1.16, h: 1.98, color: ICE },
  ];
  const curve: Point[] = [[-1.55, -0.66, 0.12], [-1.03, -0.38, 0.18], [-0.54, -0.23, 0.2], [-0.04, 0.06, 0.24], [0.46, 0.37, 0.28], [0.96, 0.68, 0.32], [1.48, 1.02, 0.36]];
  return <>
    <Grid position={[0, -1.12, -1.05]} args={[6.5, 4.5]} cellSize={0.42} sectionSize={1.68} cellColor="#1B3B4E" sectionColor="#2B6686" fadeDistance={5.5} fadeStrength={1.4} infiniteGrid={false} />
    <RoundedBox args={[3.15, 0.08, 1.3]} position={[0, -0.76, -0.2]} radius={0.04}><meshStandardMaterial color="#122633" metalness={0.72} roughness={0.28} /></RoundedBox>
    {bars.map((bar, index) => <SceneFloat key={bar.x} animate={animate} speed={0.28 + index * 0.035} lift={0.04 + index * 0.006} tilt={0.025}>
      <GrowthBar bar={bar} index={index} animate={animate} total={bars.length} />
    </SceneFloat>)}
    <Line points={curve} color={ICE} lineWidth={2} transparent opacity={0.88} />
    <Line points={[[0.66, 0.42, 0.29], [1.48, 1.02, 0.36], [1.12, 1.0, 0.36]]} color={PALE} lineWidth={1.8} transparent opacity={0.92} />
    <OrbitRig animate={animate} speed={0.09}>
      <Torus args={[1.76, 0.013, 10, 120]} rotation={[0.9, 0.18, -0.24]}><meshStandardMaterial color={BLUE} metalness={0.68} roughness={0.2} emissive={BLUE} emissiveIntensity={0.3} /></Torus>
      <mesh position={[-1.3, 0.95, 0.15]}><sphereGeometry args={[0.065, 20, 20]} /><meshStandardMaterial color={PALE} emissive={BLUE} emissiveIntensity={0.8} /></mesh>
    </OrbitRig>
    <Sparkles count={28} scale={[3.4, 2.8, 1.5]} size={1.2} speed={animate ? 0.18 : 0} color={ICE} opacity={0.55} />
  </>;
}

function GrowthBar({ bar, index, animate, total }: { bar: { x: number; h: number; color: string }; index: number; animate: boolean; total: number }) {
  const ref = useRef<Group | null>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    ref.current.scale.y = animate ? 0.015 : 1;
    ref.current.position.y = -0.72 + (animate ? 0.015 : 1) * bar.h / 2;
  }, [animate, bar.h]);
  useFrame(({ clock }, delta) => {
    if (!animate || !ref.current) return;
    const delay = index * 0.11;
    const progress = MathUtils.clamp((clock.elapsedTime - delay) / 0.72, 0, 1);
    const target = 0.015 + (1 - 0.015) * (progress * progress * (3 - 2 * progress));
    ref.current.scale.y = MathUtils.damp(ref.current.scale.y, target, 5, delta);
    ref.current.position.y = -0.72 + ref.current.scale.y * bar.h / 2;
  });
  return <group ref={ref} position={[bar.x, -0.72 + bar.h / 2, 0.02]}>
    <RoundedBox args={[0.29, bar.h, 0.34]} radius={0.055} smoothness={5}>
      <meshPhysicalMaterial color={bar.color} metalness={0.58} roughness={0.24} clearcoat={0.5} emissive={BLUE} emissiveIntensity={index === total - 1 ? 0.18 : 0.06} />
    </RoundedBox>
    <mesh position={[0, bar.h / 2 + 0.045, 0.02]}><sphereGeometry args={[0.045, 16, 16]} /><meshBasicMaterial color={PALE} toneMapped={false} /></mesh>
  </group>;
}

function Parcel({ position, scale = 1, animate }: { position: Point; scale?: number; animate: boolean }) {
  return <SceneFloat animate={animate} speed={0.44} lift={0.12} tilt={0.07}>
    <group position={position} scale={scale} rotation={[0.16, 0.42, 0.08]}>
      <RoundedBox args={[0.68, 0.62, 0.62]} radius={0.07} smoothness={5}><meshPhysicalMaterial color="#B8DDED" metalness={0.35} roughness={0.32} clearcoat={0.45} /></RoundedBox>
      <RoundedBox args={[0.12, 0.64, 0.635]} position={[0, 0, 0.015]} radius={0.025}><meshStandardMaterial color={BLUE} metalness={0.46} roughness={0.28} /></RoundedBox>
      <RoundedBox args={[0.7, 0.1, 0.635]} position={[0, 0.03, 0.015]} radius={0.025}><meshStandardMaterial color="#EAF8FF" metalness={0.3} roughness={0.26} /></RoundedBox>
    </group>
  </SceneFloat>;
}

function CommerceScene({ animate }: { animate: boolean }) {
  return <>
    <SceneFloat animate={animate} speed={0.35} lift={0.08} tilt={0.045}>
      <group position={[-0.16, 0.02, -0.3]} rotation={[0.12, -0.34, 0]}>
        <RoundedBox args={[1.62, 1.25, 1.1]} position={[0, -0.1, 0]} radius={0.08} smoothness={6}><meshPhysicalMaterial color="#153244" metalness={0.56} roughness={0.26} clearcoat={0.72} /></RoundedBox>
        <RoundedBox args={[1.76, 0.2, 1.18]} position={[0, 0.62, 0]} radius={0.05} smoothness={5}><meshPhysicalMaterial color={ICE} metalness={0.52} roughness={0.2} clearcoat={0.8} /></RoundedBox>
        <RoundedBox args={[0.4, 0.72, 0.07]} position={[-0.39, -0.25, 0.58]} radius={0.045}><meshStandardMaterial color="#DFF4FC" roughness={0.38} /></RoundedBox>
        <RoundedBox args={[0.29, 0.48, 0.075]} position={[0.28, -0.37, 0.58]} radius={0.045}><meshStandardMaterial color={BLUE} metalness={0.28} roughness={0.3} /></RoundedBox>
        <RoundedBox args={[1.38, 0.09, 0.04]} position={[0, 0.36, 0.59]} radius={0.035}><meshBasicMaterial color="#B9D5E1" /></RoundedBox>
      </group>
    </SceneFloat>
    <Parcel position={[1.35, -0.78, 0.2]} scale={0.75} animate={animate} />
    <Parcel position={[-1.42, -0.7, -0.55]} scale={0.58} animate={animate} />
    <OrbitRig animate={animate} speed={0.075}>
      <Torus args={[1.84, 0.014, 10, 120]} rotation={[1.1, 0.12, 0.12]}><meshStandardMaterial color={ICE} metalness={0.74} roughness={0.2} emissive={BLUE} emissiveIntensity={0.18} /></Torus>
      <mesh position={[1.48, 1.05, 0.2]}><sphereGeometry args={[0.1, 24, 24]} /><meshStandardMaterial color={PALE} emissive={BLUE} emissiveIntensity={0.7} /></mesh>
    </OrbitRig>
    <Sparkles count={18} scale={[3.5, 2.8, 1.7]} size={1} speed={animate ? 0.1 : 0} color={ICE} opacity={0.45} />
  </>;
}

function DesignScene({ animate }: { animate: boolean }) {
  return <>
    <Grid position={[0, -1.12, -0.95]} args={[6.8, 4.8]} cellSize={0.38} sectionSize={1.52} cellColor="#214A60" sectionColor="#397B9B" fadeDistance={6} fadeStrength={1.35} infiniteGrid={false} />
    <SceneFloat animate={animate} speed={0.34} lift={0.08} tilt={0.035}>
      <group position={[-0.18, 0.12, -0.42]} rotation={[0.18, -0.2, -0.12]}>
        <RoundedBox args={[2.28, 1.72, 0.075]} position={[-0.18, 0.12, -0.16]} radius={0.11}><meshPhysicalMaterial color="#3E9ACF" transparent opacity={0.22} metalness={0.45} roughness={0.12} clearcoat={1} /></RoundedBox>
        <RoundedBox args={[2.18, 1.62, 0.075]} position={[0.16, 0, 0.04]} radius={0.11}><meshPhysicalMaterial color="#C8EAF7" transparent opacity={0.34} metalness={0.18} roughness={0.12} clearcoat={0.8} /></RoundedBox>
        <RoundedBox args={[2.04, 1.5, 0.08]} position={[0, 0.08, 0.23]} radius={0.1}><meshStandardMaterial color="#F1FAFE" roughness={0.34} /></RoundedBox>
        <RoundedBox args={[0.78, 0.1, 0.03]} position={[-0.38, 0.56, 0.28]} radius={0.035}><meshBasicMaterial color={BLUE} /></RoundedBox>
        <RoundedBox args={[1.28, 0.055, 0.03]} position={[-0.14, 0.3, 0.28]} radius={0.025}><meshBasicMaterial color="#8EAAB7" /></RoundedBox>
        <RoundedBox args={[0.58, 0.44, 0.035]} position={[-0.62, -0.12, 0.28]} radius={0.06}><meshStandardMaterial color="#BDE5F4" roughness={0.42} /></RoundedBox>
        <RoundedBox args={[0.58, 0.44, 0.035]} position={[0.08, -0.12, 0.28]} radius={0.06}><meshStandardMaterial color="#DDEFF6" roughness={0.42} /></RoundedBox>
        <RoundedBox args={[0.58, 0.44, 0.035]} position={[0.72, -0.12, 0.28]} radius={0.06}><meshStandardMaterial color="#79BBD8" roughness={0.42} /></RoundedBox>
      </group>
    </SceneFloat>
    <OrbitRig animate={animate} speed={0.04}>
      <Torus args={[1.82, 0.012, 8, 120]} rotation={[0.92, 0.3, -0.16]}><meshStandardMaterial color={ICE} metalness={0.6} roughness={0.22} transparent opacity={0.78} /></Torus>
    </OrbitRig>
    <Line points={[[-1.65, 1.15, 0.12], [-0.95, 1.15, 0.12], [-0.95, 0.88, 0.12]]} color={ICE} lineWidth={1.1} transparent opacity={0.65} />
    <Line points={[[1.63, -0.3, 0.12], [1.63, -1.08, 0.12], [0.92, -1.08, 0.12]]} color={BLUE} lineWidth={1.1} transparent opacity={0.72} />
    <mesh position={[-1.65, 1.15, 0.12]}><sphereGeometry args={[0.05, 18, 18]} /><meshBasicMaterial color={PALE} /></mesh>
    <mesh position={[1.63, -0.3, 0.12]}><sphereGeometry args={[0.05, 18, 18]} /><meshStandardMaterial color={ICE} emissive={BLUE} emissiveIntensity={0.5} /></mesh>
  </>;
}

const apiNodes: Point[] = [
  [-1.52, 0.94, 0], [-1.72, 0, 0.02], [-1.52, -0.94, 0],
  [1.52, 0.94, 0], [1.72, 0, 0.02], [1.52, -0.94, 0], [0, 0, 0.08],
];
const apiLinks: [number, number][] = [[0, 6], [1, 6], [2, 6], [6, 3], [6, 4], [6, 5]];

function DataPulse({ from, to, offset, animate }: { from: Point; to: Point; offset: number; animate: boolean }) {
  const ref = useRef<Mesh | null>(null);
  const start = new Vector3(...from);
  const end = new Vector3(...to);
  const initial = start.clone().lerp(end, offset);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const progress = animate ? (clock.elapsedTime * 0.19 + offset) % 1 : offset;
    ref.current.position.lerpVectors(start, end, progress);
    const pulse = animate ? 0.9 + Math.sin(clock.elapsedTime * 3 + offset * 6) * 0.18 : 1;
    ref.current.scale.setScalar(pulse);
  });
  return <mesh ref={ref} position={initial.toArray()}>
    <sphereGeometry args={[0.052, 18, 18]} />
    <meshBasicMaterial color={PALE} toneMapped={false} />
  </mesh>;
}

function ApiEndpoint({ position, index, animate }: { position: Point; index: number; animate: boolean }) {
  const accent = index % 3 === 0 ? BLUE : index % 3 === 1 ? ICE : '#86C7E4';
  return <SceneFloat animate={animate} speed={0.34 + index * 0.035} lift={0.065} tilt={0.025}>
    <group position={position} rotation={[0.04, index % 2 ? -0.12 : 0.12, index % 2 ? -0.055 : 0.055]}>
      <RoundedBox args={[0.72, 0.58, 0.28]} radius={0.09} smoothness={8}>
        <meshPhysicalMaterial color="#10232D" metalness={0.72} roughness={0.2} clearcoat={1} clearcoatRoughness={0.14} />
      </RoundedBox>
      <RoundedBox args={[0.59, 0.45, 0.025]} position={[0, 0, 0.151]} radius={0.055}>
        <meshStandardMaterial color="#173746" roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.105, 0.17]}>
        <octahedronGeometry args={[0.105, 0]} />
        <meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={animate ? 0.38 : 0.15} metalness={0.38} roughness={0.2} clearcoat={1} />
      </mesh>
      <RoundedBox args={[0.27, 0.025, 0.018]} position={[0, -0.08, 0.17]} radius={0.012}><meshBasicMaterial color={accent} transparent opacity={0.9} /></RoundedBox>
      <RoundedBox args={[0.18, 0.02, 0.018]} position={[0, -0.14, 0.17]} radius={0.01}><meshBasicMaterial color="#9BB6C1" transparent opacity={0.6} /></RoundedBox>
      <mesh position={[0.27, 0.2, 0.17]}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
    </group>
  </SceneFloat>;
}

function ApiScene({ animate }: { animate: boolean }) {
  return <>
    {apiLinks.map(([a, b], index) => <group key={`${a}-${b}`}>
      <Line points={[apiNodes[a], apiNodes[b]]} color={index % 2 === 0 ? BLUE : ICE} lineWidth={index % 2 === 0 ? 1.6 : 1.25} transparent opacity={0.52} />
      <DataPulse from={apiNodes[a]} to={apiNodes[b]} offset={(index * 0.13) % 1} animate={animate} />
    </group>)}
    {apiNodes.slice(0, 6).map((position, index) => <ApiEndpoint key={index} position={position} index={index} animate={animate} />)}
    <SceneFloat animate={animate} speed={0.26} lift={0.055} tilt={0.03}>
      <group position={[0, 0, -0.34]}>
        <OrbitRig animate={animate} speed={0.16}>
          <Torus args={[0.62, 0.018, 12, 96]} rotation={[0.8, 0.2, 0.1]}><meshPhysicalMaterial color={ICE} metalness={0.7} roughness={0.18} emissive={BLUE} emissiveIntensity={0.18} /></Torus>
          <Torus args={[0.48, 0.012, 10, 96]} rotation={[1.18, -0.32, 0.24]}><meshStandardMaterial color={BLUE} metalness={0.65} roughness={0.2} emissive={BLUE} emissiveIntensity={0.28} /></Torus>
        </OrbitRig>
        <RoundedBox args={[0.62, 0.62, 0.46]} radius={0.14} smoothness={10}>
          <meshPhysicalMaterial color="#0B1C25" metalness={0.82} roughness={0.16} clearcoat={1} clearcoatRoughness={0.1} />
        </RoundedBox>
        <mesh position={[0, 0, 0.245]} rotation={[0, 0, Math.PI / 4]}>
          <octahedronGeometry args={[0.25, 1]} />
          <meshPhysicalMaterial color="#8AD7F5" metalness={0.56} roughness={0.14} clearcoat={1} emissive={BLUE} emissiveIntensity={animate ? 0.55 : 0.2} wireframe />
        </mesh>
        <mesh position={[0, 0, 0.25]}>
          <icosahedronGeometry args={[0.12, 1]} />
          <meshBasicMaterial color={PALE} toneMapped={false} />
        </mesh>
      </group>
    </SceneFloat>
    <OrbitRig animate={animate} speed={-0.055}>
      <Torus args={[2.22, 0.008, 8, 144]} rotation={[1.04, 0.12, -0.08]}><meshBasicMaterial color={ICE} transparent opacity={0.34} /></Torus>
    </OrbitRig>
    <Sparkles count={36} scale={[4.5, 3.1, 2]} size={1.35} speed={animate ? 0.18 : 0} color={ICE} opacity={0.62} />
  </>;
}

/** A quiet, shared studio rig gives every service scene the same visual finish. */
function StudioHalo({ animate }: { animate: boolean }) {
  return <group position={[0, 0, -1.38]}>
    <mesh>
      <circleGeometry args={[2.12, 96]} />
      <meshBasicMaterial color="#102A3A" transparent opacity={0.24} depthWrite={false} />
    </mesh>
    <OrbitRig animate={animate} speed={0.018}>
      <Torus args={[2.02, 0.008, 8, 144]} rotation={[0.92, 0.16, -0.12]}>
        <meshBasicMaterial color={ICE} transparent opacity={0.34} />
      </Torus>
      <Torus args={[1.88, 0.006, 8, 144]} rotation={[1.08, -0.2, 0.18]}>
        <meshBasicMaterial color={BLUE} transparent opacity={0.42} />
      </Torus>
    </OrbitRig>
    <mesh position={[0, -1.64, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1.75, 64]} />
      <meshBasicMaterial color={BLUE} transparent opacity={0.07} depthWrite={false} />
    </mesh>
  </group>;
}

function SceneModel({ scene, animate }: { scene: string; animate: boolean }) {
  switch (scene) {
    case 'mobile': return <MobileScene animate={animate} />;
    case 'ux': return <DesignScene animate={animate} />;
    case 'marketing': return <MarketingScene animate={animate} />;
    case 'integrations': return <ApiScene animate={animate} />;
    case 'commerce': return <CommerceScene animate={animate} />;
    default: return <WebScene animate={animate} />;
  }
}

function InteractiveRig({ scene, animate }: { scene: string; animate: boolean }) {
  const rig = useRef<Group | null>(null);
  useFrame((state, delta) => {
    if (!rig.current || !animate) return;
    const time = state.clock.elapsedTime;
    rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, state.pointer.x * 0.19 + Math.sin(time * 0.18) * 0.012, 3.4, delta);
    rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, -state.pointer.y * 0.13 + Math.cos(time * 0.16) * 0.008, 3.4, delta);
    rig.current.position.y = MathUtils.damp(rig.current.position.y, Math.sin(time * 0.32) * 0.025, 2.2, delta);
  });
  return <group ref={rig}><StudioHalo animate={animate} /><SceneModel scene={scene} animate={animate} /></group>;
}

const sceneIdentity: Record<string, { index: string; name: string; detail: string }> = {
  web: { index: '01', name: 'Digital platforms', detail: 'Responsive architecture' },
  mobile: { index: '02', name: 'Mobile experiences', detail: 'Native interface system' },
  marketing: { index: '03', name: 'Growth intelligence', detail: 'Performance signals' },
  commerce: { index: '04', name: 'Commerce systems', detail: 'Connected checkout' },
  ux: { index: '05', name: 'Experience design', detail: 'Interface in progress' },
  integrations: { index: '06', name: 'Connected services', detail: 'Data moving securely' },
};

function SceneChrome({ scene }: { scene: string }) {
  const identity = sceneIdentity[scene] || sceneIdentity.web;
  return <div className="service-scene-ui" aria-hidden="true">
    <div className="service-scene-ui-head">
      <span className="service-scene-index">{identity.index}<i> / 06</i></span>
    </div>
    <div className="service-scene-ui-foot">
      <span><b>{identity.name}</b><i>{identity.detail}</i></span>
      <span className="service-scene-live"><i /> SYSTEM ACTIVE</span>
    </div>
    <i className="service-scene-corner service-scene-corner-a" />
    <i className="service-scene-corner service-scene-corner-b" />
  </div>;
}

export default function Service3DScene({ scene = 'web' }: { scene?: string }) {
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;
  const container = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const element = container.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const shouldAnimate = animate && inView;
  return <div ref={container} className="service-scene-canvas" aria-label={`Interactive ${scene} 3D illustration`} role="img">
    <SceneChrome scene={scene} />
    <Canvas dpr={[1, 2]} frameloop={shouldAnimate ? 'always' : 'demand'} camera={{ position: [0, 0, 5.4], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.72} color="#D5F1FF" />
      <hemisphereLight args={['#F4FBFF', '#0B1720', 1.25]} />
      <directionalLight position={[4.5, 5.5, 5]} intensity={2.8} color="#FFFFFF" />
      <directionalLight position={[-4, 1.5, -2.5]} intensity={2.1} color={BLUE} />
      <pointLight position={[-2.8, -1.4, 3]} intensity={8} distance={7} color={BLUE} />
      <pointLight position={[2.7, 2.4, -2]} intensity={5.5} distance={6.5} color={ICE} />
      <spotLight position={[0, 4.5, 4]} intensity={18} distance={9} angle={0.56} penumbra={0.85} color="#FFFFFF" />
      <InteractiveRig scene={scene} animate={shouldAnimate} />
    </Canvas>
  </div>;
}
