'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Grid, Line, RoundedBox, Torus } from '@react-three/drei';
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
  const architectureFlows: [Point, Point][] = [
    [[-1.56, -0.72, 0.16], [-0.78, -0.34, 0.18]],
    [[0.92, 0.48, 0.3], [1.48, 0.22, 0.42]],
    [[-0.62, 1.1, -0.2], [0.22, 0.86, 0.1]],
  ];
  return <>
    <Grid position={[0, -1.38, -1.35]} rotation={[0.015, 0, -0.025]} args={[7.6, 5.5]} cellSize={0.32} sectionSize={1.28} cellColor="#1B3B4E" sectionColor={BLUE} fadeDistance={6.5} fadeStrength={1.35} infiniteGrid={false} />
    <SceneFloat animate={animate} speed={0.24} lift={0.04} tilt={0.02}>
      <group position={[-0.22, 0.08, -0.52]} rotation={[0.08, -0.14, -0.08]}>
        <RoundedBox args={[3.05, 2.18, 0.055]} position={[-0.12, 0.06, -0.16]} radius={0.12} smoothness={8}>
          <meshPhysicalMaterial color={BLUE} transparent opacity={0.13} metalness={0.42} roughness={0.12} clearcoat={1} side={2} />
        </RoundedBox>
        <RoundedBox args={[2.88, 2.02, 0.055]} position={[0.12, -0.04, -0.035]} radius={0.1} smoothness={8}>
          <meshPhysicalMaterial color={ICE} transparent opacity={0.17} metalness={0.28} roughness={0.1} clearcoat={1} side={2} />
        </RoundedBox>
      </group>
    </SceneFloat>
    <SceneFloat animate={animate} speed={0.3} lift={0.07} tilt={0.032}>
      <BrowserFrame position={[-0.22, 0.1, 0.08]} scale={0.91} tilt={-0.09} />
    </SceneFloat>
    <CodePanel position={[1.45, -0.68, 0.55]} scale={0.76} animate={animate} />
    <SceneFloat animate={animate} speed={0.42} lift={0.09} tilt={0.055}>
      <group position={[-1.45, -0.56, 0.42]} scale={0.57} rotation={[0.045, 0.22, -0.12]}>
        <RoundedBox args={[0.94, 1.88, 0.14]} radius={0.14} smoothness={8}><meshPhysicalMaterial color="#07141C" metalness={0.84} roughness={0.17} clearcoat={1} /></RoundedBox>
        <RoundedBox args={[0.84, 1.76, 0.02]} position={[0, 0, 0.078]} radius={0.1}><meshStandardMaterial color="#F0F7F9" roughness={0.34} /></RoundedBox>
        <RoundedBox args={[0.68, 0.42, 0.03]} position={[0, 0.4, 0.1]} radius={0.05}><meshStandardMaterial color="#ABD9E9" roughness={0.33} /></RoundedBox>
        <RoundedBox args={[0.52, 0.06, 0.02]} position={[-0.03, 0.03, 0.1]} radius={0.02}><meshBasicMaterial color={BLUE} /></RoundedBox>
        {[-0.28, -0.5, -0.72].map((y, index) => <RoundedBox key={y} args={[0.66, 0.15, 0.025]} position={[0, y, 0.1]} radius={0.03}><meshStandardMaterial color={index === 1 ? '#BFE4F0' : '#DFEFF4'} roughness={0.38} /></RoundedBox>)}
      </group>
    </SceneFloat>
    <Torus args={[2.04, 0.008, 8, 128]} position={[-0.12, 0.04, -0.5]} rotation={[0.92, 0.16, -0.12]}>
      <meshBasicMaterial color={ICE} transparent opacity={0.22} />
    </Torus>
    {architectureFlows.map(([from, to], index) => <group key={index}>
      <Line points={[from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + (index === 1 ? 0.1 : -0.08), (from[2] + to[2]) / 2 + 0.06], to]} color={index === 1 ? BLUE : ICE} lineWidth={1.2} transparent opacity={0.48} />
      {index !== 1 ? <DataPulse from={from} to={to} offset={index * 0.37} animate={animate} /> : null}
    </group>)}
  </>;
}

function Phone({ position, scale, angle = 0, animate, variant = 'product' }: { position: Point; scale: number; angle?: number; animate: boolean; variant?: 'product' | 'sync' }) {
  const isSync = variant === 'sync';
  return <SceneFloat animate={animate} speed={isSync ? 0.39 : 0.48} lift={isSync ? 0.1 : 0.13} tilt={0.055}>
    <group position={position} scale={scale} rotation={[0.04, angle, -0.09]}>
      <RoundedBox args={[0.94, 1.94, 0.14]} radius={0.15} smoothness={8}>
        <meshPhysicalMaterial color="#07121A" metalness={0.9} roughness={0.16} clearcoat={1} clearcoatRoughness={0.1} />
      </RoundedBox>
      <RoundedBox args={[0.85, 1.79, 0.018]} position={[0, 0, 0.078]} radius={0.115} smoothness={6}>
        <meshStandardMaterial color="#F2F8FA" roughness={0.32} />
      </RoundedBox>
      <RoundedBox args={[0.27, 0.045, 0.018]} position={[0, 0.79, 0.093]} radius={0.02}><meshBasicMaterial color="#07121A" /></RoundedBox>
      <RoundedBox args={[0.44, 0.035, 0.018]} position={[-0.17, 0.62, 0.094]} radius={0.015}><meshBasicMaterial color="#728A94" /></RoundedBox>
      {isSync ? <>
        <RoundedBox args={[0.62, 0.41, 0.025]} position={[0, 0.29, 0.094]} radius={0.065}><meshPhysicalMaterial color="#CFEAF4" roughness={0.3} clearcoat={0.65} /></RoundedBox>
        <mesh position={[0, 0.3, 0.112]}><torusGeometry args={[0.105, 0.025, 10, 40]} /><meshBasicMaterial color={BLUE} /></mesh>
        <mesh position={[0, 0.3, 0.114]}><circleGeometry args={[0.045, 32]} /><meshBasicMaterial color="#F5FBFD" /></mesh>
        <RoundedBox args={[0.39, 0.035, 0.02]} position={[0, -0.03, 0.095]} radius={0.015}><meshBasicMaterial color="#234A5B" /></RoundedBox>
        {[-0.22, 0, 0.22].map((x, index) => <group key={x} position={[x, -0.32, 0.1]}>
          <RoundedBox args={[0.16, 0.23, 0.025]} position={[0, 0.015, 0]} radius={0.025}><meshStandardMaterial color={index === 1 ? '#A9D9ED' : '#DFEFF4'} /></RoundedBox>
          <RoundedBox args={[0.1, 0.018, 0.012]} position={[0, -0.145, 0.01]} radius={0.008}><meshBasicMaterial color={index === 1 ? BLUE : '#8BA5AF'} /></RoundedBox>
        </group>)}
        <RoundedBox args={[0.57, 0.12, 0.025]} position={[0, -0.65, 0.095]} radius={0.035}><meshStandardMaterial color="#DCEEF4" /></RoundedBox>
        <mesh position={[0.21, -0.65, 0.12]}><sphereGeometry args={[0.035, 16, 16]} /><meshBasicMaterial color="#45A786" emissive="#45A786" emissiveIntensity={0.22} /></mesh>
      </> : <>
        <RoundedBox args={[0.62, 0.4, 0.025]} position={[0, 0.32, 0.094]} radius={0.075}>
          <meshPhysicalMaterial color="#BFE5F2" metalness={0.12} roughness={0.28} clearcoat={0.75} />
        </RoundedBox>
        <mesh position={[0.21, 0.42, 0.112]}><torusGeometry args={[0.12, 0.03, 10, 40]} /><meshBasicMaterial color={BLUE} /></mesh>
        <mesh position={[0.21, 0.42, 0.114]}><circleGeometry args={[0.055, 32]} /><meshBasicMaterial color="#EAF8FC" /></mesh>
        <RoundedBox args={[0.39, 0.045, 0.02]} position={[-0.08, 0.35, 0.112]} radius={0.018}><meshBasicMaterial color="#255367" /></RoundedBox>
        <RoundedBox args={[0.27, 0.035, 0.018]} position={[-0.14, 0.23, 0.112]} radius={0.014}><meshBasicMaterial color="#6B8A96" /></RoundedBox>
        <RoundedBox args={[0.34, 0.075, 0.025]} position={[-0.1, 0.02, 0.094]} radius={0.028}><meshBasicMaterial color={BLUE} /></RoundedBox>
        <RoundedBox args={[0.62, 0.25, 0.025]} position={[0, -0.34, 0.094]} radius={0.055}><meshStandardMaterial color="#E0F0F5" roughness={0.4} /></RoundedBox>
        <RoundedBox args={[0.18, 0.16, 0.03]} position={[-0.18, -0.34, 0.112]} radius={0.03}><meshStandardMaterial color="#9ACFE2" /></RoundedBox>
        <RoundedBox args={[0.26, 0.035, 0.018]} position={[0.13, -0.29, 0.112]} radius={0.014}><meshBasicMaterial color="#395E6A" /></RoundedBox>
        <RoundedBox args={[0.22, 0.025, 0.016]} position={[0.11, -0.38, 0.112]} radius={0.012}><meshBasicMaterial color="#89A2AB" /></RoundedBox>
        <RoundedBox args={[0.62, 0.16, 0.025]} position={[0, -0.62, 0.094]} radius={0.045}><meshStandardMaterial color="#E8F3F6" roughness={0.45} /></RoundedBox>
        <mesh position={[0.22, -0.62, 0.113]}><circleGeometry args={[0.035, 20]} /><meshBasicMaterial color="#45A786" /></mesh>
        <RoundedBox args={[0.21, 0.025, 0.015]} position={[-0.15, -0.59, 0.113]} radius={0.012}><meshBasicMaterial color="#829AA3" /></RoundedBox>
      </>}
      <mesh position={[0, -0.83, 0.094]}><circleGeometry args={[0.022, 18]} /><meshBasicMaterial color="#718A94" /></mesh>
      <RoundedBox args={[0.035, 0.23, 0.04]} position={[0.481, 0.36, 0]} radius={0.014}><meshPhysicalMaterial color="#3D5966" metalness={0.8} roughness={0.18} /></RoundedBox>
      <RoundedBox args={[0.035, 0.15, 0.04]} position={[-0.481, 0.48, 0]} radius={0.014}><meshPhysicalMaterial color="#3D5966" metalness={0.8} roughness={0.18} /></RoundedBox>
    </group>
  </SceneFloat>;
}

function MobileSyncCore({ animate }: { animate: boolean }) {
  const core = useRef<Group | null>(null);
  useFrame((_, delta) => {
    if (animate && core.current) {
      core.current.rotation.z += delta * 0.34;
      core.current.rotation.x = MathUtils.damp(core.current.rotation.x, 0.18, 2.2, delta);
    }
  });
  return <group ref={core}>
    <Torus args={[0.16, 0.025, 10, 48]}><meshPhysicalMaterial color={ICE} metalness={0.58} roughness={0.18} emissive={BLUE} emissiveIntensity={0.26} /></Torus>
    <Torus args={[0.105, 0.012, 8, 40]} rotation={[Math.PI / 2, 0, 0]}><meshBasicMaterial color={PALE} transparent opacity={0.82} /></Torus>
    <mesh><icosahedronGeometry args={[0.055, 1]} /><meshBasicMaterial color={PALE} toneMapped={false} /></mesh>
  </group>;
}

function MobileScene({ animate }: { animate: boolean }) {
  const appFlow: [Point, Point][] = [
    [[-0.02, 0.16, 0.22], [0.48, 0.27, 0.16]],
    [[0.03, -0.03, 0.2], [0.57, 0.02, 0.12]],
    [[0.08, -0.21, 0.18], [0.62, -0.23, 0.1]],
  ];
  return <>
    <Grid position={[0, -1.2, -1.14]} rotation={[0.02, 0, -0.035]} args={[7, 5]} cellSize={0.35} sectionSize={1.4} cellColor="#1D4355" sectionColor="#397B9B" fadeDistance={6} fadeStrength={1.35} infiniteGrid={false} />
    <SceneFloat animate={animate} speed={0.2} lift={0.035} tilt={0.018}>
      <group position={[0.22, 0.02, -0.96]} rotation={[0.15, -0.21, -0.08]}>
        <RoundedBox args={[1.34, 1.76, 0.08]} radius={0.1} smoothness={8}><meshPhysicalMaterial color="#122C39" metalness={0.72} roughness={0.2} clearcoat={1} transparent opacity={0.7} /></RoundedBox>
        <RoundedBox args={[1.19, 1.61, 0.025]} position={[0, 0, 0.052]} radius={0.065}><meshStandardMaterial color="#163644" roughness={0.34} /></RoundedBox>
        {[-0.34, -0.08, 0.18, 0.44].map((y, index) => <group key={y} position={[0, y, 0.075]}>
          <RoundedBox args={[0.92, 0.15, 0.025]} radius={0.035}><meshStandardMaterial color={index === 1 ? '#23556B' : '#1D4658'} roughness={0.32} /></RoundedBox>
          <RoundedBox args={[0.13, 0.1, 0.025]} position={[-0.34, 0, 0.02]} radius={0.025}><meshBasicMaterial color={index === 1 ? BLUE : '#7BB8D0'} /></RoundedBox>
          <RoundedBox args={[0.38, 0.025, 0.018]} position={[0.12, 0.025, 0.02]} radius={0.012}><meshBasicMaterial color="#D1EAF3" transparent opacity={0.8} /></RoundedBox>
          <RoundedBox args={[0.24, 0.018, 0.018]} position={[0.05, -0.027, 0.02]} radius={0.01}><meshBasicMaterial color="#89AAB6" transparent opacity={0.68} /></RoundedBox>
        </group>)}
      </group>
    </SceneFloat>
    <Phone position={[-0.58, 0.01, 0.22]} scale={1.11} angle={-0.2} animate={animate} variant="product" />
    <Phone position={[0.82, -0.06, -0.28]} scale={0.84} angle={0.22} animate={animate} variant="sync" />
    {appFlow.map(([from, to], index) => <group key={index}>
      <Line points={[from, [from[0] + 0.22, from[1] + (index - 1) * 0.035, from[2] - 0.04], to]} color={index === 0 ? BLUE : ICE} lineWidth={1.1} transparent opacity={0.5} />
      {index === 0 ? <DataPulse from={from} to={to} offset={0.24} animate={animate} /> : null}
    </group>)}
    <SceneFloat animate={animate} speed={0.34} lift={0.07} tilt={0.04}>
      <group position={[1.47, 0.82, 0.12]} rotation={[0.08, -0.18, 0.12]}>
        <RoundedBox args={[0.52, 0.52, 0.12]} radius={0.11} smoothness={8}><meshPhysicalMaterial color="#102833" metalness={0.76} roughness={0.18} clearcoat={1} /></RoundedBox>
        <MobileSyncCore animate={animate} />
      </group>
    </SceneFloat>
    <pointLight position={[0.2, 1.45, 1.1]} intensity={4.2} distance={4.5} color={ICE} />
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
  const flow: [Point, Point][] = [
    [[-1.22, 0.38, 0.22], [-0.12, 0.1, 0.34]],
    [[-0.12, 0.1, 0.34], [1.28, -0.43, 0.2]],
    [[1.28, -0.43, 0.2], [1.14, 0.94, 0.08]],
  ];
  return <>
    <Grid position={[0, -1.15, -1.12]} rotation={[0.02, 0, -0.035]} args={[7, 5]} cellSize={0.34} sectionSize={1.36} cellColor="#204457" sectionColor="#397B9B" fadeDistance={6.2} fadeStrength={1.35} infiniteGrid={false} />
    <SceneFloat animate={animate} speed={0.28} lift={0.055} tilt={0.025}>
      <group position={[-0.12, -0.02, -0.28]} rotation={[0.1, -0.32, -0.025]}>
        <RoundedBox args={[1.62, 1.42, 0.48]} position={[0, -0.02, 0]} radius={0.09} smoothness={8}>
          <meshPhysicalMaterial color="#102531" metalness={0.7} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
        </RoundedBox>
        <RoundedBox args={[1.48, 0.16, 0.58]} position={[0, 0.76, 0.015]} radius={0.045} smoothness={7}>
          <meshPhysicalMaterial color="#D9F1FA" metalness={0.35} roughness={0.19} clearcoat={0.9} />
        </RoundedBox>
        {[-0.48, 0, 0.48].map((x, index) => <RoundedBox key={x} args={[0.47, 0.13, 0.6]} position={[x, 0.61, 0.02]} radius={0.025}>
          <meshStandardMaterial color={index === 1 ? '#84C8E3' : '#EAF8FC'} roughness={0.26} />
        </RoundedBox>)}
        <RoundedBox args={[1.38, 0.12, 0.035]} position={[0, 0.39, 0.26]} radius={0.035}><meshBasicMaterial color={BLUE} /></RoundedBox>
        <RoundedBox args={[0.62, 0.56, 0.045]} position={[-0.39, -0.02, 0.257]} radius={0.035}>
          <meshPhysicalMaterial color="#BEE7F4" metalness={0.12} roughness={0.28} clearcoat={0.72} />
        </RoundedBox>
        <RoundedBox args={[0.27, 0.35, 0.05]} position={[-0.48, -0.11, 0.3]} radius={0.035}>
          <meshStandardMaterial color="#4789A5" metalness={0.2} roughness={0.32} />
        </RoundedBox>
        <RoundedBox args={[0.17, 0.25, 0.05]} position={[-0.15, -0.16, 0.3]} radius={0.03}>
          <meshStandardMaterial color="#EAF7FB" roughness={0.36} />
        </RoundedBox>
        <RoundedBox args={[0.57, 0.56, 0.045]} position={[0.39, -0.02, 0.257]} radius={0.035}>
          <meshPhysicalMaterial color="#E6F3F7" metalness={0.12} roughness={0.28} clearcoat={0.72} />
        </RoundedBox>
        <RoundedBox args={[0.35, 0.32, 0.055]} position={[0.39, -0.05, 0.3]} radius={0.035}>
          <meshStandardMaterial color="#86C4DC" roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.48, 0.06, 0.03]} position={[0, -0.43, 0.26]} radius={0.02}><meshBasicMaterial color="#A9C1CA" /></RoundedBox>
      </group>
    </SceneFloat>
    <SceneFloat animate={animate} speed={0.42} lift={0.09} tilt={0.06}>
      <group position={[-1.43, 0.25, 0.42]} rotation={[0.12, 0.34, -0.14]}>
        <RoundedBox args={[0.82, 0.55, 0.09]} radius={0.06} smoothness={7}>
          <meshPhysicalMaterial color="#0A1A23" metalness={0.78} roughness={0.17} clearcoat={1} />
        </RoundedBox>
        <RoundedBox args={[0.66, 0.39, 0.02]} position={[0, 0, 0.055]} radius={0.04}><meshStandardMaterial color="#173846" roughness={0.32} /></RoundedBox>
        <RoundedBox args={[0.18, 0.11, 0.025]} position={[-0.2, 0.04, 0.075]} radius={0.02}><meshBasicMaterial color="#A8D8E9" /></RoundedBox>
        <RoundedBox args={[0.19, 0.035, 0.02]} position={[0.18, 0.09, 0.075]} radius={0.016}><meshBasicMaterial color="#92ABB5" /></RoundedBox>
        <RoundedBox args={[0.3, 0.035, 0.02]} position={[0.12, -0.015, 0.075]} radius={0.016}><meshBasicMaterial color="#D8EDF5" /></RoundedBox>
        <RoundedBox args={[0.25, 0.08, 0.02]} position={[0.14, -0.12, 0.075]} radius={0.025}><meshBasicMaterial color={BLUE} /></RoundedBox>
      </group>
    </SceneFloat>
    <Parcel position={[1.2, 0.98, -0.1]} scale={0.58} animate={animate} />
    <Parcel position={[-1.2, -0.92, -0.35]} scale={0.48} animate={animate} />
    {flow.map(([from, to], index) => <group key={index}>
      <Line points={[from, to]} color={index === 1 ? BLUE : ICE} lineWidth={1.1} transparent opacity={0.42} />
      {index !== 1 ? <DataPulse from={from} to={to} offset={index * 0.37} animate={animate} /> : null}
    </group>)}
  </>;
}

function DesignScene({ animate }: { animate: boolean }) {
  return <>
    <Grid position={[0, -1.16, -1.05]} rotation={[0.02, 0, -0.035]} args={[7.2, 5.2]} cellSize={0.32} sectionSize={1.28} cellColor="#1D4558" sectionColor="#397B9B" fadeDistance={6.4} fadeStrength={1.4} infiniteGrid={false} />
    <SceneFloat animate={animate} speed={0.22} lift={0.04} tilt={0.018}>
      <group position={[0.02, 0.08, -0.4]} rotation={[0.15, -0.18, -0.09]}>
        <RoundedBox args={[2.58, 1.96, 0.06]} position={[-0.13, 0.12, -0.17]} radius={0.12} smoothness={8}>
          <meshPhysicalMaterial color={BLUE} transparent opacity={0.14} metalness={0.46} roughness={0.12} clearcoat={1} side={2} />
        </RoundedBox>
        <RoundedBox args={[2.42, 1.82, 0.06]} position={[0.12, -0.02, -0.04]} radius={0.11} smoothness={8}>
          <meshPhysicalMaterial color="#B8E8FC" transparent opacity={0.18} metalness={0.28} roughness={0.1} clearcoat={1} side={2} />
        </RoundedBox>
        <RoundedBox args={[2.12, 1.58, 0.14]} position={[0, 0.02, 0.16]} radius={0.09} smoothness={8}>
          <meshPhysicalMaterial color="#07141C" metalness={0.72} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
        </RoundedBox>
        <RoundedBox args={[1.99, 1.45, 0.025]} position={[0, 0.02, 0.244]} radius={0.055} smoothness={6}>
          <meshStandardMaterial color="#F3F8FA" roughness={0.35} />
        </RoundedBox>
        <RoundedBox args={[1.99, 0.22, 0.025]} position={[0, 0.635, 0.26]} radius={0.045}>
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </RoundedBox>
        {[-0.82, -0.72, -0.62].map((x, index) => <mesh key={x} position={[x, 0.635, 0.28]}><circleGeometry args={[0.025, 16]} /><meshBasicMaterial color={index === 0 ? BLUE : '#B9C7CD'} /></mesh>)}
        <RoundedBox args={[0.35, 0.035, 0.018]} position={[-0.13, 0.635, 0.28]} radius={0.015}><meshBasicMaterial color="#718995" /></RoundedBox>
        <RoundedBox args={[0.42, 0.035, 0.018]} position={[0.69, 0.635, 0.28]} radius={0.015}><meshBasicMaterial color="#9AAEB6" /></RoundedBox>
        <RoundedBox args={[0.43, 0.13, 0.025]} position={[0.75, 0.635, 0.29]} radius={0.035}><meshBasicMaterial color={BLUE} /></RoundedBox>
        <RoundedBox args={[0.83, 0.64, 0.035]} position={[-0.51, 0.18, 0.28]} radius={0.055}>
          <meshPhysicalMaterial color="#C6EAF7" metalness={0.16} roughness={0.25} clearcoat={0.85} />
        </RoundedBox>
        <RoundedBox args={[0.63, 0.07, 0.025]} position={[-0.58, 0.31, 0.31]} radius={0.025}><meshBasicMaterial color="#1D4A60" /></RoundedBox>
        <RoundedBox args={[0.52, 0.04, 0.02]} position={[-0.63, 0.19, 0.31]} radius={0.018}><meshBasicMaterial color="#6B929F" /></RoundedBox>
        <RoundedBox args={[0.3, 0.11, 0.025]} position={[-0.73, -0.01, 0.31]} radius={0.035}><meshBasicMaterial color={BLUE} /></RoundedBox>
        <RoundedBox args={[0.76, 0.64, 0.035]} position={[0.45, 0.18, 0.28]} radius={0.055}>
          <meshPhysicalMaterial color="#E2F2F7" metalness={0.1} roughness={0.32} clearcoat={0.6} />
        </RoundedBox>
        <mesh position={[0.45, 0.2, 0.31]}>
          <torusGeometry args={[0.18, 0.048, 12, 64]} />
          <meshPhysicalMaterial color={BLUE} metalness={0.22} roughness={0.24} clearcoat={1} />
        </mesh>
        <mesh position={[0.45, 0.2, 0.32]}><circleGeometry args={[0.105, 48]} /><meshBasicMaterial color="#B5E2F2" /></mesh>
        <RoundedBox args={[0.4, 0.035, 0.018]} position={[-0.55, -0.3, 0.31]} radius={0.016}><meshBasicMaterial color="#7D969F" /></RoundedBox>
        <RoundedBox args={[0.72, 0.035, 0.018]} position={[0.28, -0.3, 0.31]} radius={0.016}><meshBasicMaterial color="#B6C7CD" /></RoundedBox>
      </group>
    </SceneFloat>
    <SceneFloat animate={animate} speed={0.38} lift={0.09} tilt={0.045}>
      <group position={[-1.43, -0.15, 0.38]} rotation={[0.08, 0.22, -0.14]}>
        <RoundedBox args={[0.72, 0.98, 0.1]} radius={0.08} smoothness={7}><meshPhysicalMaterial color="#0C1C25" metalness={0.68} roughness={0.2} clearcoat={1} /></RoundedBox>
        <RoundedBox args={[0.59, 0.84, 0.02]} position={[0, 0, 0.062]} radius={0.05}><meshStandardMaterial color="#F4F8F9" roughness={0.34} /></RoundedBox>
        <RoundedBox args={[0.34, 0.055, 0.018]} position={[-0.06, 0.27, 0.08]} radius={0.02}><meshBasicMaterial color={BLUE} /></RoundedBox>
        <RoundedBox args={[0.38, 0.3, 0.025]} position={[0, -0.02, 0.08]} radius={0.045}><meshStandardMaterial color="#C8EAF7" roughness={0.32} /></RoundedBox>
        <RoundedBox args={[0.37, 0.035, 0.018]} position={[-0.01, -0.27, 0.08]} radius={0.015}><meshBasicMaterial color="#8199A2" /></RoundedBox>
      </group>
    </SceneFloat>
    <SceneFloat animate={animate} speed={0.31} lift={0.075} tilt={0.035}>
      <group position={[1.42, 0.62, 0.3]} rotation={[0.12, -0.2, 0.13]}>
        <RoundedBox args={[0.72, 0.68, 0.08]} radius={0.08} smoothness={7}><meshPhysicalMaterial color="#102530" metalness={0.62} roughness={0.2} clearcoat={0.85} /></RoundedBox>
        {[-0.19, 0, 0.19].map((x, index) => <mesh key={x} position={[x, 0.13, 0.055]}><circleGeometry args={[0.07, 20]} /><meshStandardMaterial color={index === 1 ? BLUE : '#A6D7EA'} emissive={BLUE} emissiveIntensity={0.18} /></mesh>)}
        {[[-0.19, '#AED1DD'], [0, BLUE], [0.19, '#AED1DD']].map(([x, color]) => <RoundedBox key={String(x)} args={[0.12, 0.16, 0.025]} position={[Number(x), -0.16, 0.05]} radius={0.025}><meshBasicMaterial color={String(color)} /></RoundedBox>)}
      </group>
    </SceneFloat>
  </>;
}

const apiNodes: Point[] = [
  [-1.5, 0.72, 0], [-1.5, -0.72, 0],
  [1.5, 0.72, 0], [1.5, -0.72, 0], [0, 0, 0.08],
];
const apiLinks: [number, number][] = [[0, 4], [1, 4], [4, 2], [4, 3]];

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
      <Line points={[apiNodes[a], apiNodes[b]]} color={index % 2 === 0 ? BLUE : ICE} lineWidth={1.35} transparent opacity={0.42} />
      {index === 0 || index === 2 ? <DataPulse from={apiNodes[a]} to={apiNodes[b]} offset={index === 0 ? 0.16 : 0.68} animate={animate} /> : null}
    </group>)}
    {apiNodes.slice(0, 4).map((position, index) => <ApiEndpoint key={index} position={position} index={index} animate={animate} />)}
    <SceneFloat animate={animate} speed={0.26} lift={0.055} tilt={0.03}>
      <group position={[0, 0, -0.34]}>
        <Torus args={[0.58, 0.012, 10, 96]} rotation={[0.96, 0.18, 0.08]}><meshStandardMaterial color={BLUE} metalness={0.65} roughness={0.2} emissive={BLUE} emissiveIntensity={0.2} transparent opacity={0.72} /></Torus>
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
  </>;
}

/** A quiet, shared studio rig gives every service scene the same visual finish. */
function StudioHalo() {
  return <group position={[0, 0, -1.38]}>
    <mesh>
      <circleGeometry args={[2.12, 96]} />
      <meshBasicMaterial color="#102A3A" transparent opacity={0.24} depthWrite={false} />
    </mesh>
    <Torus args={[2.02, 0.008, 8, 144]} rotation={[0.92, 0.16, -0.12]}>
      <meshBasicMaterial color={ICE} transparent opacity={0.22} />
    </Torus>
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
  return <group ref={rig}><StudioHalo /><SceneModel scene={scene} animate={animate} /></group>;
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
  return <div ref={container} className="service-scene-canvas" data-scene={scene} aria-label={`Interactive ${scene} 3D illustration`} role="img">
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
