import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { useMotionPreferences } from './MotionPreferences';
import { useGraphicsQuality } from './GraphicsQualityContext';

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function HeroStaticFallback({ reason }: { reason: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0D0B14]/75 p-6"
      data-testid="hero-3d-fallback"
      aria-label={`NEXATHON 2026 geometric portal illustration (${reason})`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(139,92,246,0.24) 0%, rgba(255,36,79,0.12) 45%, transparent 72%)',
        }}
      />
      <svg
        viewBox="0 0 420 420"
        className="relative z-10 h-full max-h-[380px] w-full max-w-[380px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="portalN2" x1="120" y1="90" x2="300" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#FF244F" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="180" fill="none" stroke="#8B5CF6" strokeOpacity="0.28" strokeDasharray="6 8" strokeWidth="1.5" />
        <ellipse cx="210" cy="210" rx="164" ry="72" transform="rotate(-24 210 210)" fill="none" stroke="#B794F6" strokeOpacity="0.52" strokeWidth="1.6" />
        <ellipse cx="210" cy="210" rx="152" ry="64" transform="rotate(28 210 210)" fill="none" stroke="#FF244F" strokeOpacity="0.48" strokeWidth="1.5" />
        <path d="M132 308V112H172L248 228V112H288V308H248L172 192V308H132Z" fill="#151226" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" />
        <path d="M172 112L248 228V308L172 192V112Z" fill="url(#portalN2)" fillOpacity="0.92" />
      </svg>
    </div>
  );
}

export default function HeroScene() {
  const { prefersReducedMotion } = useMotionPreferences();
  const { particleScale, maxPixelRatio, effectiveQuality } = useGraphicsQuality();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    typeof window !== 'undefined' ? canCreateWebGL() : false,
  );
  const [isPaused, setIsPaused] = useState(false);

  const controlsStateRef = useRef({
    targetYaw: 0.24,
    targetPitch: 0.08,
    currentYaw: 0.24,
    currentPitch: 0.08,
    pointerX: 0,
    pointerY: 0,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    paused: false,
    reducedMotion: prefersReducedMotion,
    visible: true,
  });

  useEffect(() => {
    controlsStateRef.current.paused = isPaused;
  }, [isPaused]);

  useEffect(() => {
    controlsStateRef.current.reducedMotion = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    const mount = mountRef.current;
    const container = containerRef.current;
    if (!mount || !container || !webglReady || prefersReducedMotion) {
      return;
    }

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

    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 280);
    renderer.setSize(width, height);

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 7.6);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xb794f6, 0x0d0b14, 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6f0, 2.0);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const violetRim = new THREE.DirectionalLight(0x8b5cf6, 2.5);
    violetRim.position.set(-5.0, 2.5, -3.5);
    scene.add(violetRim);

    const crimsonRim = new THREE.DirectionalLight(0xff244f, 2.2);
    crimsonRim.position.set(4.5, -3.0, -3.0);
    scene.add(crimsonRim);

    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
    } = { geometries: [], materials: [] };

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposables.materials.push(m);
      return m;
    };

    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe2dcf8,
        metalness: 0.94,
        roughness: 0.2,
        clearcoat: 0.65,
        clearcoatRoughness: 0.16,
      }),
    );

    const darkCoreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x171429,
        metalness: 0.85,
        roughness: 0.34,
      }),
    );

    const violetMetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        metalness: 0.78,
        roughness: 0.22,
        emissive: 0x4c1d95,
        emissiveIntensity: 0.4,
      }),
    );

    const crimsonAccentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xff244f,
        metalness: 0.68,
        roughness: 0.26,
        emissive: 0x991130,
        emissiveIntensity: 0.45,
      }),
    );

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Extruded metallic N monogram
    const monogramGroup = new THREE.Group();
    rootGroup.add(monogramGroup);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.44,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.045,
    };

    const leftPillarShape = new THREE.Shape();
    leftPillarShape.moveTo(-1.15, -1.35);
    leftPillarShape.lineTo(-0.68, -1.35);
    leftPillarShape.lineTo(-0.68, 1.35);
    leftPillarShape.lineTo(-1.15, 1.35);
    leftPillarShape.closePath();

    const leftGeo = trackGeo(new THREE.ExtrudeGeometry(leftPillarShape, extrudeSettings));
    leftGeo.translate(0, 0, -0.22);
    monogramGroup.add(new THREE.Mesh(leftGeo, titaniumMat));

    const rightPillarShape = new THREE.Shape();
    rightPillarShape.moveTo(0.68, -1.35);
    rightPillarShape.lineTo(1.15, -1.35);
    rightPillarShape.lineTo(1.15, 1.35);
    rightPillarShape.lineTo(0.68, 1.35);
    rightPillarShape.closePath();

    const rightGeo = trackGeo(new THREE.ExtrudeGeometry(rightPillarShape, extrudeSettings));
    rightGeo.translate(0, 0, -0.22);
    monogramGroup.add(new THREE.Mesh(rightGeo, titaniumMat));

    const diagShape = new THREE.Shape();
    diagShape.moveTo(-1.15, 1.35);
    diagShape.lineTo(-0.62, 1.35);
    diagShape.lineTo(1.15, -1.35);
    diagShape.lineTo(0.62, -1.35);
    diagShape.closePath();

    const diagGeo = trackGeo(
      new THREE.ExtrudeGeometry(diagShape, { ...extrudeSettings, depth: 0.5 }),
    );
    diagGeo.translate(0, 0, -0.25);
    monogramGroup.add(new THREE.Mesh(diagGeo, violetMetalMat));

    const frameGeo = trackGeo(new THREE.TorusGeometry(1.75, 0.036, 12, 48));
    monogramGroup.add(new THREE.Mesh(frameGeo, darkCoreMat));

    // 2. Orbital rings
    const outerRingGeo = trackGeo(new THREE.TorusGeometry(2.38, 0.03, 14, 72));
    const outerRing = new THREE.Mesh(outerRingGeo, violetMetalMat);
    outerRing.rotation.set(Math.PI / 3.1, 0.35, 0);
    rootGroup.add(outerRing);

    const crimsonRingGeo = trackGeo(new THREE.TorusGeometry(2.05, 0.024, 12, 64));
    const crimsonRing = new THREE.Mesh(crimsonRingGeo, crimsonAccentMat);
    crimsonRing.rotation.set(-Math.PI / 3.6, -0.42, 0.2);
    rootGroup.add(crimsonRing);

    // 3. Holographic circuit arcs
    const circuitCurveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.45, -0.55, 0.45),
      new THREE.Vector3(-1.8, 1.45, 0.85),
      new THREE.Vector3(0.4, 2.15, -0.3),
      new THREE.Vector3(2.35, 0.95, 0.4),
    ]);
    const circuitGeoA = trackGeo(new THREE.TubeGeometry(circuitCurveA, 32, 0.015, 6, false));
    const circuitLineMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xb794f6,
        transparent: true,
        opacity: 0.72,
      }),
    );
    rootGroup.add(new THREE.Mesh(circuitGeoA, circuitLineMat));

    // 4. Floating wireframe polyhedron fragments
    const fragBaseGeo = trackGeo(new THREE.OctahedronGeometry(0.18, 0));
    const fragWireGeo = trackGeo(new THREE.EdgesGeometry(fragBaseGeo));
    const fragWireMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0xff244f, transparent: true, opacity: 0.85 }),
    );
    const fragVioletMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.85 }),
    );

    const fragments: { mesh: THREE.LineSegments; basePos: THREE.Vector3; phase: number }[] = [];
    const fragPositions = [
      new THREE.Vector3(-2.35, 1.25, 0.75),
      new THREE.Vector3(2.45, -1.15, 0.65),
      new THREE.Vector3(2.1, 1.45, -0.65),
      new THREE.Vector3(-2.1, -1.4, -0.55),
      new THREE.Vector3(0.0, 2.55, 0.25),
    ];
    fragPositions.forEach((pos, idx) => {
      const seg = new THREE.LineSegments(
        fragWireGeo,
        idx % 2 === 0 ? fragVioletMat : fragWireMat,
      );
      seg.position.copy(pos);
      seg.scale.setScalar(0.75 + (idx % 3) * 0.25);
      rootGroup.add(seg);
      fragments.push({ mesh: seg, basePos: pos.clone(), phase: idx * 1.3 });
    });

    // 5. Perspective digital floor grid below emblem
    const gridHelper = new THREE.GridHelper(14, 22, 0x8b5cf6, 0x1f1938);
    gridHelper.position.y = -2.45;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.28;
    disposables.geometries.push(gridHelper.geometry);
    disposables.materials.push(gridHelper.material as THREE.Material);
    scene.add(gridHelper);

    // 6. Interactive particle field scaled by quality setting
    const starCount = Math.round(180 * particleScale);
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const colA = new THREE.Color(0xb794f6);
    const colB = new THREE.Color(0xff244f);
    for (let i = 0; i < starCount; i++) {
      const radius = 3.2 + ((i * 73) % 100) * 0.045;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);
      const col = i % 4 === 0 ? colB : colA;
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    const starGeo = trackGeo(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        sizeAttenuation: true,
      }),
    );
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        controlsStateRef.current.visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const onVisibilityChange = () => {
      controlsStateRef.current.visible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onPointerDown = (e: PointerEvent) => {
      controlsStateRef.current.isDragging = true;
      controlsStateRef.current.lastPointerX = e.clientX;
      controlsStateRef.current.lastPointerY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        controlsStateRef.current.pointerX =
          ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        controlsStateRef.current.pointerY =
          ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (controlsStateRef.current.isDragging) {
        const dx = e.clientX - controlsStateRef.current.lastPointerX;
        const dy = e.clientY - controlsStateRef.current.lastPointerY;
        controlsStateRef.current.targetYaw += dx * 0.008;
        controlsStateRef.current.targetPitch = THREE.MathUtils.clamp(
          controlsStateRef.current.targetPitch + dy * 0.006,
          -0.65,
          0.65,
        );
        controlsStateRef.current.lastPointerX = e.clientX;
        controlsStateRef.current.lastPointerY = e.clientY;
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      controlsStateRef.current.isDragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const nowMs = performance.now();
      const dt = Math.min((nowMs - prevMs) / 1000, 0.05);
      prevMs = nowMs;
      const elapsed = Math.max(0, (nowMs - startMs) / 1000);
      const st = controlsStateRef.current;

      if (st.visible && !st.paused) {
        if (!st.isDragging) {
          st.targetYaw += dt * 0.16;
        }
        const dampFactor = 1 - Math.exp(-6 * dt);
        const parallaxYaw = st.pointerX * 0.16;
        const parallaxPitch = -st.pointerY * 0.1;

        st.currentYaw = THREE.MathUtils.lerp(
          st.currentYaw,
          st.targetYaw + parallaxYaw,
          dampFactor,
        );
        st.currentPitch = THREE.MathUtils.lerp(
          st.currentPitch,
          st.targetPitch + parallaxPitch,
          dampFactor,
        );

        rootGroup.rotation.y = st.currentYaw;
        rootGroup.rotation.x = st.currentPitch;

        // Subtle reactive camera parallax
        camera.position.x = THREE.MathUtils.lerp(
          camera.position.x,
          st.pointerX * 0.35,
          dampFactor,
        );
        camera.position.y = THREE.MathUtils.lerp(
          camera.position.y,
          0.15 - st.pointerY * 0.2,
          dampFactor,
        );
        camera.lookAt(0, 0, 0);

        outerRing.rotation.z += dt * 0.24;
        crimsonRing.rotation.z -= dt * 0.19;
        stars.rotation.y = elapsed * 0.035;

        for (const frag of fragments) {
          frag.mesh.position.y =
            frag.basePos.y + Math.sin(elapsed * 1.15 + frag.phase) * 0.09;
          frag.mesh.rotation.x += dt * 0.35;
          frag.mesh.rotation.y += dt * 0.45;
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      for (const g of disposables.geometries) g.dispose();
      for (const m of disposables.materials) m.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [webglReady, prefersReducedMotion, particleScale, maxPixelRatio, effectiveQuality]);

  const showFallback = !webglReady || prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative flex h-[340px] w-full flex-col justify-between sm:h-[420px] lg:h-[520px]"
    >
      {showFallback ? (
        <HeroStaticFallback
          reason={prefersReducedMotion ? 'reduced motion active' : 'WebGL unavailable'}
        />
      ) : (
        <div
          ref={mountRef}
          data-testid="hero-3d-canvas"
          aria-hidden="true"
          className="h-full w-full cursor-grab active:cursor-grabbing"
        />
      )}

      {!showFallback && (
        <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              controlsStateRef.current.targetYaw -= 0.55;
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D0B14]/90 px-2.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/55 hover:text-[#FFFFFF]"
            aria-label="Rotate 3D portal left"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Left</span>
          </button>
          <button
            type="button"
            onClick={() => {
              controlsStateRef.current.targetYaw += 0.55;
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D0B14]/90 px-2.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/55 hover:text-[#FFFFFF]"
            aria-label="Rotate 3D portal right"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Right</span>
          </button>
          <button
            type="button"
            onClick={() => {
              controlsStateRef.current.targetYaw = 0.24;
              controlsStateRef.current.targetPitch = 0.08;
            }}
            className="inline-flex min-h-[36px] items-center rounded-lg border border-white/10 bg-[#0D0B14]/90 px-2.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/55 hover:text-[#FFFFFF]"
          >
            Reset view
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-pressed={isPaused}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D0B14]/90 px-2.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/55 hover:text-[#FFFFFF]"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
