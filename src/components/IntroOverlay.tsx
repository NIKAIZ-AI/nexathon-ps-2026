import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { useMotionPreferences } from './MotionPreferences';
import { NexathonMonogram } from './DomainIllustrations';

const INTRO_SEEN_KEY = 'nexathon_2026_intro_seen_v2';

const STATUS_LINES = [
  'INITIALISING SYSTEM...',
  'ESTABLISHING CONNECTION...',
  'LOADING CHALLENGES...',
  'WELCOME TO NEXATHON 2026',
] as const;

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

export function IntroOverlay() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [show, setShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.search.includes('autostart=1')) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const dismiss = () => {
    setExiting(true);
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore storage errors
    }
    window.setTimeout(() => setShow(false), 320);
  };

  useEffect(() => {
    if (!show || prefersReducedMotion) {
      setShow(false);
      return;
    }

    const loadedCount = PROBLEM_STATEMENTS.length;
    const startTime = performance.now();
    const totalDuration = 1650;

    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(loadedCount === 30 ? pct : Math.min(pct, 75));

      if (pct < 28) setStageIndex(0);
      else if (pct < 56) setStageIndex(1);
      else if (pct < 84) setStageIndex(2);
      else setStageIndex(3);

      if (elapsed >= totalDuration + 250) {
        window.clearInterval(intervalId);
        dismiss();
      }
    }, 55);

    return () => window.clearInterval(intervalId);
  }, [show, prefersReducedMotion]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!show || prefersReducedMotion || !mount) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x050507, 1);
    renderer.setSize(340, 260);

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 340 / 260, 0.1, 40);
    camera.position.set(0, 0, 6.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xb794f6, 0x0d0b14, 0.8);
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(3, 4, 5);
    const rim = new THREE.DirectionalLight(0xff244f, 2.1);
    rim.position.set(-4, -2, 3);
    scene.add(hemi, key, rim);

    const metalMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6e0ff,
      metalness: 0.92,
      roughness: 0.2,
      clearcoat: 0.6,
    });
    const violetMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      metalness: 0.8,
      roughness: 0.25,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.45,
    });

    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.36,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    };

    const leftShape = new THREE.Shape();
    leftShape.moveTo(-1.05, -1.25);
    leftShape.lineTo(-0.62, -1.25);
    leftShape.lineTo(-0.62, 1.25);
    leftShape.lineTo(-1.05, 1.25);
    leftShape.closePath();

    const rightShape = new THREE.Shape();
    rightShape.moveTo(0.62, -1.25);
    rightShape.lineTo(1.05, -1.25);
    rightShape.lineTo(1.05, 1.25);
    rightShape.lineTo(0.62, 1.25);
    rightShape.closePath();

    const diagShape = new THREE.Shape();
    diagShape.moveTo(-1.05, 1.25);
    diagShape.lineTo(-0.56, 1.25);
    diagShape.lineTo(1.05, -1.25);
    diagShape.lineTo(0.56, -1.25);
    diagShape.closePath();

    const leftGeo = new THREE.ExtrudeGeometry(leftShape, extrudeOpts);
    const rightGeo = new THREE.ExtrudeGeometry(rightShape, extrudeOpts);
    const diagGeo = new THREE.ExtrudeGeometry(diagShape, extrudeOpts);

    const emblem = new THREE.Group();
    const leftMesh = new THREE.Mesh(leftGeo, metalMat);
    const rightMesh = new THREE.Mesh(rightGeo, metalMat);
    const diagMesh = new THREE.Mesh(diagGeo, violetMat);
    const ringGeo = new THREE.TorusGeometry(1.75, 0.03, 12, 60);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff244f,
      metalness: 0.7,
      roughness: 0.25,
      emissive: 0x881337,
      emissiveIntensity: 0.4,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);

    emblem.add(leftMesh, rightMesh, diagMesh, ringMesh);
    scene.add(emblem);

    // Floating purple & red particles
    const count = 90;
    const pPositions = new Float32Array(count * 3);
    const pColors = new Float32Array(count * 3);
    const cViolet = new THREE.Color(0x8b5cf6);
    const cCrimson = new THREE.Color(0xff244f);
    for (let i = 0; i < count; i++) {
      pPositions[i * 3] = ((i * 37) % 100 - 50) * 0.08;
      pPositions[i * 3 + 1] = ((i * 53) % 100 - 50) * 0.06;
      pPositions[i * 3 + 2] = ((i * 19) % 40 - 20) * 0.1;
      const col = i % 3 === 0 ? cCrimson : cViolet;
      pColors[i * 3] = col.r;
      pColors[i * 3 + 1] = col.g;
      pColors[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let frameId = 0;
    let disposed = false;
    const t0 = performance.now();

    function renderLoop() {
      if (disposed) return;
      const elapsed = Math.max(0, (performance.now() - t0) / 1000);
      const assemble = Math.min(1, elapsed / 1.05);
      const easeOut = 1 - Math.pow(1 - assemble, 3);
      const spread = (1 - easeOut) * 1.9;

      leftMesh.position.set(-spread, spread * 0.4, spread * 0.5);
      rightMesh.position.set(spread, -spread * 0.4, spread * 0.5);
      diagMesh.position.set(0, spread * 0.8, -spread);
      ringMesh.scale.setScalar(0.55 + easeOut * 0.45);
      ringMesh.rotation.z = elapsed * 0.9;

      emblem.rotation.y = elapsed * 0.85;
      emblem.rotation.x = Math.sin(elapsed * 1.4) * 0.14;
      particles.rotation.y = -elapsed * 0.25;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        frameId = window.setTimeout(renderLoop, 85);
      } else {
        frameId = requestAnimationFrame(renderLoop);
      }
    }

    renderLoop();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      leftGeo.dispose();
      rightGeo.dispose();
      diagGeo.dispose();
      ringGeo.dispose();
      pGeo.dispose();
      metalMat.dispose();
      violetMat.dispose();
      ringMat.dispose();
      pMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [show, prefersReducedMotion]);

  if (!show || prefersReducedMotion) return null;

  return (
    <div
      role="dialog"
      aria-label="NEXATHON 2026 system initialisation"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] px-4 transition-opacity duration-300 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.16) 0%, rgba(255,36,79,0.08) 42%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <div
          ref={mountRef}
          className="flex h-[260px] w-[340px] items-center justify-center"
        >
          <NexathonMonogram className="h-24 w-24" />
        </div>

        <p
          aria-live="polite"
          className="mt-2 font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#B794F6] uppercase"
        >
          {STATUS_LINES[stageIndex]}
        </p>

        {/* Progress Track */}
        <div className="mt-4 h-1.5 w-64 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #8B5CF6 0%, #FF244F 100%)',
            }}
          />
        </div>
        <p className="mt-2 font-mono-tech text-[11px] text-[#A1A1AA]">
          {progress}% · 30 CHALLENGES READY
        </p>

        <button
          type="button"
          onClick={dismiss}
          className="mt-5 min-h-[40px] rounded-xl border border-white/15 bg-[#0D0B14] px-5 py-2 text-xs font-semibold text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/60 hover:text-[#FFFFFF]"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
