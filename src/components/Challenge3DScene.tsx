import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { getIllustrationForDomain } from '../data/problemStatements';
import { DomainIllustration } from './DomainIllustrations';
import { useMotionPreferences } from './MotionPreferences';
import { useGraphicsQuality } from './GraphicsQualityContext';

export type SceneThemeKey =
  | 'PS-01'
  | 'PS-02'
  | 'PS-03'
  | 'PS-04'
  | 'PS-05'
  | 'PS-06'
  | 'PS-07'
  | 'PS-08'
  | 'PS-09'
  | 'PS-10'
  | 'calendar'
  | 'network'
  | 'hardware'
  | 'software'
  | 'disaster'
  | 'agriculture'
  | 'geospatial'
  | 'healthcare'
  | 'smartcity'
  | 'cybersecurity'
  | 'energy'
  | 'emerging'
  | 'gov'
  | 'default';

export function resolveThemeKey(
  psId?: string,
  domain?: string,
  variant?: SceneThemeKey,
): SceneThemeKey {
  if (variant) return variant;
  if (psId && /^PS-(0[1-9]|10)$/.test(psId)) {
    return psId as SceneThemeKey;
  }
  const d = (domain ?? '').toLowerCase();
  if (d.includes('thermal')) return 'PS-01';
  if (d.includes('space')) return 'PS-02';
  if (d.includes('renewable')) return 'PS-03';
  if (d.includes('material')) return 'PS-04';
  if (d.includes('operating')) return 'PS-05';
  if (d.includes('high-performance')) return 'PS-06';
  if (d.includes('clean energy')) return 'PS-07';
  if (d.includes('circular economy')) return 'PS-08';
  if (d.includes('autonomous')) return 'PS-09';
  if (d.includes('cloud')) return 'PS-10';
  if (d.includes('disaster')) return 'disaster';
  if (d.includes('agriculture')) return 'agriculture';
  if (d.includes('land') || d.includes('geospatial')) return 'geospatial';
  if (d.includes('health')) return 'healthcare';
  if (d.includes('smart cities')) return 'smartcity';
  if (d.includes('cyber') || d.includes('blockchain')) return 'cybersecurity';
  if (d.includes('energy')) return 'energy';
  if (d.includes('student') || d.includes('emerging')) return 'emerging';
  if (d.includes('government')) return 'gov';
  return 'default';
}

function detectSoftwareGl(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function canCreateWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

interface Challenge3DSceneProps {
  psId?: string;
  domain?: string;
  variant?: SceneThemeKey;
  accent?: 'violet' | 'crimson';
  heightClass?: string;
  caption?: string;
}

export default function Challenge3DScene({
  psId,
  domain,
  variant,
  accent = 'violet',
  heightClass = 'h-[260px] sm:h-[320px]',
  caption,
}: Challenge3DSceneProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const { maxPixelRatio, particleScale, effectiveQuality } = useGraphicsQuality();
  const themeKey = resolveThemeKey(psId, domain, variant);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(() =>
    typeof window !== 'undefined' ? canCreateWebGL() : false,
  );
  const [paused, setPaused] = useState(false);

  const stateRef = useRef({
    yaw: 0.35,
    pitch: 0.18,
    targetYaw: 0.35,
    targetPitch: 0.18,
    dragging: false,
    lastX: 0,
    lastY: 0,
    paused: false,
    visible: true,
  });

  useEffect(() => {
    stateRef.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount || !webglReady || prefersReducedMotion) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && effectiveQuality !== 'performance',
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxPixelRatio),
    );
    renderer.setClearColor(0x050507, 0);

    const w = Math.max(container.clientWidth, 260);
    const h = Math.max(container.clientHeight, 220);
    renderer.setSize(w, h);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 0.35, 5.4);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const primaryColor = accent === 'crimson' ? 0xff244f : 0x8b5cf6;
    const secondaryColor = accent === 'crimson' ? 0x8b5cf6 : 0xff244f;

    scene.add(new THREE.HemisphereLight(0xb794f6, 0x0d0b14, 0.85));
    const key = new THREE.DirectionalLight(0xfff5ec, 2.0);
    key.position.set(4, 5, 5);
    const rimA = new THREE.DirectionalLight(primaryColor, 2.4);
    rimA.position.set(-4, 2, -3);
    const rimB = new THREE.DirectionalLight(secondaryColor, 1.9);
    rimB.position.set(3, -3, -3);
    scene.add(key, rimA, rimB);

    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];
    const trackG = <T extends THREE.BufferGeometry>(g: T): T => {
      geos.push(g);
      return g;
    };
    const trackM = <T extends THREE.Material>(m: T): T => {
      mats.push(m);
      return m;
    };

    const metalDark = trackM(
      new THREE.MeshStandardMaterial({
        color: 0x1a1730,
        metalness: 0.85,
        roughness: 0.42,
      }),
    );
    const metalLight = trackM(
      new THREE.MeshPhysicalMaterial({
        color: 0xe4e0f8,
        metalness: 0.9,
        roughness: 0.2,
        clearcoat: 0.55,
      }),
    );
    const violetMat = trackM(
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        metalness: 0.65,
        roughness: 0.25,
        emissive: 0x4c1d95,
        emissiveIntensity: 0.4,
      }),
    );
    const crimsonMat = trackM(
      new THREE.MeshStandardMaterial({
        color: 0xff244f,
        metalness: 0.55,
        roughness: 0.28,
        emissive: 0x881337,
        emissiveIntensity: 0.45,
      }),
    );
    const glassMat = trackM(
      new THREE.MeshPhysicalMaterial({
        color: 0xb794f6,
        metalness: 0.15,
        roughness: 0.12,
        transparent: true,
        opacity: 0.48,
      }),
    );

    const subject = new THREE.Group();
    const spinParts: THREE.Object3D[] = [];
    const pulseParts: { obj: THREE.Object3D; baseY: number; phase: number }[] = [];
    scene.add(subject);

    // Build bespoke composite 3–12 part 3D models per themeKey
    switch (themeKey) {
      case 'PS-01': {
        // AquaZero: Server rack + cooling heatpipes + fin stack + twin fans
        const chassis = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.7, 1.8, 0.9)), metalDark);
        subject.add(chassis);
        for (let i = -2; i <= 2; i++) {
          const fin = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.45, 0.08, 1.05)), metalLight);
          fin.position.set(0, i * 0.28, 0.04);
          subject.add(fin);
        }
        const pipeCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.7, -0.75, 0.56),
          new THREE.Vector3(-0.7, 0.75, 0.56),
          new THREE.Vector3(0.7, 0.75, 0.56),
          new THREE.Vector3(0.7, -0.75, 0.56),
        ]);
        const pipe = new THREE.Mesh(trackG(new THREE.TubeGeometry(pipeCurve, 24, 0.06, 8, false)), violetMat);
        subject.add(pipe);
        const fanRing = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.42, 0.045, 10, 32)), crimsonMat);
        fanRing.position.set(0, 0, -0.52);
        const rotor = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.7, 0.12, 0.06)), metalLight);
        rotor.position.set(0, 0, -0.52);
        subject.add(fanRing, rotor);
        spinParts.push(rotor);
        break;
      }
      case 'PS-02': {
        // Orbital Sentinel: Earth + satellite + tilted debris orbits + debris shards
        const planet = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.85, 24, 24)), metalDark);
        const atmo = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.96, 24, 24)), glassMat);
        const orbitA = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.55, 0.025, 10, 64)), violetMat);
        orbitA.rotation.x = Math.PI / 2.6;
        const orbitB = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.85, 0.02, 10, 64)), crimsonMat);
        orbitB.rotation.set(-Math.PI / 3.2, 0.4, 0);
        const satGroup = new THREE.Group();
        const satBody = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.24, 0.24, 0.34)), metalLight);
        const wingL = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.55, 0.03, 0.22)), violetMat);
        wingL.position.x = -0.45;
        const wingR = wingL.clone();
        wingR.position.x = 0.45;
        satGroup.add(satBody, wingL, wingR);
        satGroup.position.set(1.55, 0.35, 0);
        subject.add(planet, atmo, orbitA, orbitB, satGroup);
        spinParts.push(orbitA, orbitB);
        pulseParts.push({ obj: satGroup, baseY: 0.35, phase: 0 });
        break;
      }
      case 'PS-03': {
        // SolarLink: Tilted solar collector + induction coils + wireless wave rings
        const panel = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.4, 0.08, 1.0)), metalDark);
        panel.position.set(-0.9, 0.25, 0);
        panel.rotation.z = 0.35;
        const grid = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.3, 0.09, 0.9)), violetMat);
        grid.position.copy(panel.position);
        grid.rotation.copy(panel.rotation);
        const txCoil = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.45, 0.06, 12, 32)), metalLight);
        txCoil.position.set(-0.3, -0.35, 0);
        txCoil.rotation.y = Math.PI / 2;
        const rxCoil = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.45, 0.06, 12, 32)), crimsonMat);
        rxCoil.position.set(1.05, -0.35, 0);
        rxCoil.rotation.y = Math.PI / 2;
        const waveRing = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.32, 0.025, 10, 32)), glassMat);
        waveRing.position.set(0.38, -0.35, 0);
        waveRing.rotation.y = Math.PI / 2;
        subject.add(panel, grid, txCoil, rxCoil, waveRing);
        spinParts.push(waveRing);
        break;
      }
      case 'PS-04': {
        // ThermoShield: Multi-layer composite insulation block + sensor core
        const outerA = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.8, 0.32, 1.4)), metalLight);
        outerA.position.y = 0.55;
        const pcmCore = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.68, 0.52, 1.28)), violetMat);
        const barrier = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.74, 0.16, 1.34)), crimsonMat);
        barrier.position.y = -0.38;
        const baseShell = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.8, 0.32, 1.4)), metalDark);
        baseShell.position.y = -0.68;
        const probe = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.08, 0.08, 1.75, 16)), metalLight);
        probe.position.set(0.55, 0.1, 0);
        subject.add(outerA, pcmCore, barrier, baseShell, probe);
        pulseParts.push({ obj: outerA, baseY: 0.55, phase: 0 });
        break;
      }
      case 'PS-05': {
        // KernelForge: Kernel security rings & core scheduler icosahedron
        const core = new THREE.Mesh(trackG(new THREE.IcosahedronGeometry(0.62, 0)), violetMat);
        const ring1 = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.05, 0.06, 12, 42)), metalLight);
        const ring2 = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.42, 0.045, 12, 48)), crimsonMat);
        ring2.rotation.x = Math.PI / 2.5;
        const shield = new THREE.Mesh(trackG(new THREE.OctahedronGeometry(1.65, 0)), glassMat);
        subject.add(core, ring1, ring2, shield);
        spinParts.push(core, ring1, ring2);
        break;
      }
      case 'PS-06': {
        // ComputeMesh: Heterogeneous CPU + GPU + NPU substrate board
        const board = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.3, 0.14, 1.6)), metalDark);
        const cpu = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.56, 0.22, 0.56)), metalLight);
        cpu.position.set(-0.68, 0.18, -0.2);
        const gpu = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.76, 0.24, 0.72)), violetMat);
        gpu.position.set(0.52, 0.2, 0.12);
        const npu = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.5, 0.2, 0.5)), crimsonMat);
        npu.position.set(-0.52, 0.17, 0.45);
        const bus = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.45, 0.03, 10, 32)), glassMat);
        bus.position.set(0, 0.42, 0);
        bus.rotation.x = Math.PI / 2;
        subject.add(board, cpu, gpu, npu, bus);
        spinParts.push(bus);
        break;
      }
      case 'PS-07': {
        // HydroGenesis: Condenser sphere + twin electrolysis electrode towers
        const vessel = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.78, 0.78, 1.35, 24)), glassMat);
        const cap = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.84, 0.84, 0.16, 24)), metalLight);
        cap.position.y = 0.72;
        const base = cap.clone();
        base.position.y = -0.72;
        const anode = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.11, 0.11, 1.05, 16)), violetMat);
        anode.position.x = -0.32;
        const cathode = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.11, 0.11, 1.05, 16)), crimsonMat);
        cathode.position.x = 0.32;
        const droplet = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.24, 16, 16)), metalLight);
        droplet.position.y = 1.15;
        subject.add(vessel, cap, base, anode, cathode, droplet);
        pulseParts.push({ obj: droplet, baseY: 1.15, phase: 0.5 });
        break;
      }
      case 'PS-08': {
        // CarbonInk: Cyclone capture cone + filter stack + dispersion rotor
        const cone = new THREE.Mesh(trackG(new THREE.ConeGeometry(0.85, 1.5, 24, 1, true)), metalDark);
        cone.rotation.x = Math.PI;
        const disc = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.88, 0.88, 0.14, 24)), violetMat);
        disc.position.y = 0.78;
        const reservoir = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.45, 0.45, 0.42, 20)), crimsonMat);
        reservoir.position.y = -0.95;
        const ring = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.12, 0.035, 10, 48)), metalLight);
        ring.rotation.x = Math.PI / 2;
        subject.add(cone, disc, reservoir, ring);
        spinParts.push(ring);
        break;
      }
      case 'PS-09': {
        // AutoPilot X: Autonomous rover chassis + 4 wheels + LiDAR turret + sensor cone
        const body = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.4, 0.36, 2.0)), metalDark);
        const canopy = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.05, 0.28, 1.1)), glassMat);
        canopy.position.set(0, 0.3, -0.1);
        const lidarBase = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.22, 0.26, 0.2, 20)), violetMat);
        lidarBase.position.set(0, 0.54, -0.1);
        const lidarSweep = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.45, 0.08, 0.12)), crimsonMat);
        lidarSweep.position.set(0, 0.66, -0.1);
        subject.add(body, canopy, lidarBase, lidarSweep);
        const wheelGeo = trackG(new THREE.CylinderGeometry(0.28, 0.28, 0.22, 18));
        wheelGeo.rotateZ(Math.PI / 2);
        [
          [-0.82, -0.15, -0.68],
          [0.82, -0.15, -0.68],
          [-0.82, -0.15, 0.68],
          [0.82, -0.15, 0.68],
        ].forEach(([wx, wy, wz]) => {
          const wMesh = new THREE.Mesh(wheelGeo, metalLight);
          wMesh.position.set(wx, wy, wz);
          subject.add(wMesh);
        });
        spinParts.push(lidarSweep);
        break;
      }
      case 'PS-10': {
        // MemCloud: Stacked in-memory cluster nodes + central bus pillar
        const pillar = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.16, 0.16, 1.9, 16)), crimsonMat);
        subject.add(pillar);
        for (let i = -1; i <= 1; i++) {
          const slab = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.55, 0.22, 1.15)), i === 0 ? violetMat : metalLight);
          slab.position.y = i * 0.55;
          subject.add(slab);
        }
        const ring = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.45, 0.03, 12, 48)), glassMat);
        ring.rotation.x = Math.PI / 2.4;
        subject.add(ring);
        spinParts.push(ring);
        break;
      }
      case 'calendar': {
        // Event 3D Calendar/Clock orbital emblem
        const dial = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.15, 0.09, 16, 48)), metalLight);
        const face = new THREE.Mesh(trackG(new THREE.CylinderGeometry(1.06, 1.06, 0.08, 32)), metalDark);
        face.rotation.x = Math.PI / 2;
        const handA = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.08, 0.72, 0.12)), violetMat);
        handA.position.set(0, 0.28, 0.08);
        const handB = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.55, 0.08, 0.12)), crimsonMat);
        handB.position.set(0.24, 0, 0.1);
        const outerOrbit = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.62, 0.03, 12, 56)), violetMat);
        outerOrbit.rotation.set(0.6, 0.4, 0);
        subject.add(dial, face, handA, handB, outerOrbit);
        spinParts.push(outerOrbit);
        break;
      }
      case 'network':
      case 'emerging':
      case 'software': {
        // Techverse interconnected node mesh
        const hub = new THREE.Mesh(trackG(new THREE.OctahedronGeometry(0.55, 0)), violetMat);
        subject.add(hub);
        const nodeGeo = trackG(new THREE.SphereGeometry(0.18, 16, 16));
        const offsets = [
          [1.2, 0.5, 0.2],
          [-1.2, -0.4, 0.4],
          [0.3, 1.15, -0.5],
          [-0.4, -1.1, -0.4],
          [0.7, -0.7, 0.85],
        ];
        offsets.forEach(([x, y, z], idx) => {
          const node = new THREE.Mesh(nodeGeo, idx % 2 === 0 ? metalLight : crimsonMat);
          node.position.set(x, y, z);
          subject.add(node);
          const linkCurve = new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z));
          const link = new THREE.Mesh(trackG(new THREE.TubeGeometry(linkCurve, 4, 0.02, 6, false)), glassMat);
          subject.add(link);
        });
        spinParts.push(hub);
        break;
      }
      case 'hardware': {
        // Exploded electromechanical precision stack
        const pcb = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.75, 0.16, 1.35)), metalDark);
        const heatsink = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.95, 0.42, 0.95)), metalLight);
        heatsink.position.y = 0.55;
        const coil = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.62, 0.07, 12, 36)), crimsonMat);
        coil.rotation.x = Math.PI / 2;
        coil.position.y = -0.45;
        const frame = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.55, 0.03, 12, 48)), violetMat);
        frame.rotation.y = 0.5;
        subject.add(pcb, heatsink, coil, frame);
        pulseParts.push({ obj: heatsink, baseY: 0.55, phase: 0 });
        spinParts.push(frame);
        break;
      }
      case 'cybersecurity':
      case 'gov': {
        // Shield / cryptographic vault prism
        const prism = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.9, 0.9, 1.25, 6)), metalDark);
        const core = new THREE.Mesh(trackG(new THREE.OctahedronGeometry(0.48, 0)), crimsonMat);
        const ringA = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.38, 0.04, 12, 48)), violetMat);
        const ringB = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.58, 0.028, 12, 48)), metalLight);
        ringB.rotation.x = Math.PI / 2;
        subject.add(prism, core, ringA, ringB);
        prism.material = glassMat;
        spinParts.push(core, ringA, ringB);
        break;
      }
      default: {
        // Sleek domain crystal + precision rings
        const gem = new THREE.Mesh(trackG(new THREE.OctahedronGeometry(0.85, 0)), violetMat);
        const collar = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.35, 0.045, 12, 48)), metalLight);
        collar.rotation.x = Math.PI / 3;
        const orbit = new THREE.Mesh(trackG(new THREE.TorusGeometry(1.62, 0.03, 12, 48)), crimsonMat);
        orbit.rotation.y = Math.PI / 3;
        subject.add(gem, collar, orbit);
        spinParts.push(gem, collar, orbit);
        break;
      }
    }

    // Orbiting particles
    const pCount = Math.round(70 * particleScale);
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 2.1 + ((i * 31) % 40) * 0.04;
      const a = i * 2.39996;
      pPos[i * 3] = Math.cos(a) * r;
      pPos[i * 3 + 1] = Math.sin(i * 0.9) * 1.1;
      pPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = trackG(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = trackM(
      new THREE.PointsMaterial({
        color: primaryColor,
        size: 0.045,
        transparent: true,
        opacity: 0.72,
      }),
    );
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const onResize = () => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 260);
      const nh = Math.max(container.clientHeight, 220);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const onDown = (e: PointerEvent) => {
      stateRef.current.dragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!stateRef.current.dragging) return;
      const dx = e.clientX - stateRef.current.lastX;
      const dy = e.clientY - stateRef.current.lastY;
      stateRef.current.targetYaw += dx * 0.01;
      stateRef.current.targetPitch = THREE.MathUtils.clamp(
        stateRef.current.targetPitch + dy * 0.008,
        -0.75,
        0.75,
      );
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      stateRef.current.dragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const t0 = performance.now();
    let prev = t0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 90);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const elapsed = Math.max(0, (now - t0) / 1000);
      const st = stateRef.current;

      if (st.visible && !st.paused) {
        if (!st.dragging) {
          st.targetYaw += dt * 0.25;
        }
        const damp = 1 - Math.exp(-6 * dt);
        st.yaw = THREE.MathUtils.lerp(st.yaw, st.targetYaw, damp);
        st.pitch = THREE.MathUtils.lerp(st.pitch, st.targetPitch, damp);
        subject.rotation.y = st.yaw;
        subject.rotation.x = st.pitch;
        points.rotation.y = -elapsed * 0.08;
        for (const p of spinParts) {
          p.rotation.y += dt * 0.55;
        }
        for (const item of pulseParts) {
          item.obj.position.y = item.baseY + Math.sin(elapsed * 1.6 + item.phase) * 0.08;
        }
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, [themeKey, accent, webglReady, prefersReducedMotion, maxPixelRatio, particleScale, effectiveQuality]);

  const showFallback = !webglReady || prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#050507] ${heightClass}`}
      data-cursor="EXPLORE"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            accent === 'crimson'
              ? 'radial-gradient(circle at 50% 45%, rgba(255,36,79,0.16) 0%, rgba(139,92,246,0.08) 45%, transparent 75%)'
              : 'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.16) 0%, rgba(255,36,79,0.08) 45%, transparent 75%)',
        }}
      />

      {showFallback ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
          <DomainIllustration
            kind={getIllustrationForDomain(domain ?? '')}
            className="h-28 w-28"
          />
        </div>
      ) : (
        <div
          ref={mountRef}
          data-testid="challenge-3d-canvas"
          className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
        />
      )}

      <div className="relative z-20 flex items-center justify-between gap-3 border-t border-white/10 bg-[#0D0B14]/90 px-4 py-2">
        <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
          {caption ?? `${psId ?? domain ?? 'NEXATHON 2026'} · Drag to inspect`}
        </span>
        {!showFallback && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                stateRef.current.targetYaw = 0.35;
                stateRef.current.targetPitch = 0.18;
              }}
              aria-label="Reset 3D model view"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#050507] text-[#A1A1AA] hover:border-[#8B5CF6]/60 hover:text-[#FFFFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? 'Resume 3D rotation' : 'Pause 3D rotation'}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#050507] text-[#A1A1AA] hover:border-[#8B5CF6]/60 hover:text-[#FFFFFF]"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
