import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createProceduralTextures } from './proceduralTextures';

const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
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

/** Populates scene.environment via procedural RoomEnvironment so beveled metal edges catch crisp speculars */
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.86;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

/** Builds refined multi-tiered architectural monolith geometries for WxB Reaper */
function useMonolithGeometries() {
  return useMemo(() => {
    // Primary swept obsidian blade wing — sharper upper crest and tapered lower sweep
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0.22, -1.82);
    wingShape.lineTo(0.76, -1.18);
    wingShape.lineTo(1.66, 0.28);
    wingShape.lineTo(1.36, 1.48);
    wingShape.lineTo(0.56, 2.02);
    wingShape.lineTo(0.26, 1.56);
    wingShape.lineTo(0.66, 0.42);
    wingShape.lineTo(0.2, -0.78);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.065,
      bevelSegments: 3,
    });
    wingGeo.center();

    // Secondary recessed rear counterbalance fin for true layered parallax depth
    const rearFinShape = new THREE.Shape();
    rearFinShape.moveTo(0.18, -1.25);
    rearFinShape.lineTo(1.08, -0.35);
    rearFinShape.lineTo(1.14, 1.05);
    rearFinShape.lineTo(0.42, 1.42);
    rearFinShape.lineTo(0.14, 0.45);
    rearFinShape.closePath();

    const rearFinGeo = new THREE.ExtrudeGeometry(rearFinShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 2,
    });
    rearFinGeo.center();

    // Central forged spine crest
    const spineShape = new THREE.Shape();
    spineShape.moveTo(0, -2.18);
    spineShape.lineTo(0.3, -1.08);
    spineShape.lineTo(0.28, 0.92);
    spineShape.lineTo(0, 2.24);
    spineShape.lineTo(-0.28, 0.92);
    spineShape.lineTo(-0.3, -1.08);
    spineShape.closePath();

    const spineGeo = new THREE.ExtrudeGeometry(spineShape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.055,
      bevelSegments: 3,
    });
    spineGeo.center();

    // Sculpted chevron crown collar locking both wings into the spine
    const collarShape = new THREE.Shape();
    collarShape.moveTo(-1.02, -0.1);
    collarShape.lineTo(0, 0.36);
    collarShape.lineTo(1.02, -0.1);
    collarShape.lineTo(0.92, -0.28);
    collarShape.lineTo(0, 0.12);
    collarShape.lineTo(-0.92, -0.28);
    collarShape.closePath();

    const collarGeo = new THREE.ExtrudeGeometry(collarShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    collarGeo.center();

    // Structural ribs & keel
    const ribGeo = new THREE.BoxGeometry(0.095, 2.28, 0.46);
    const keelGeo = new THREE.ConeGeometry(0.38, 1.08, 4);

    // Razor-thin crimson bevel strips aligned with inner wing edge
    const stripGeo = new THREE.BoxGeometry(0.028, 1.98, 0.035);

    // Recessed inner core prism + machined trim ring
    const coreGeo = new THREE.OctahedronGeometry(0.38, 0);
    const coreRingGeo = new THREE.TorusGeometry(0.66, 0.016, 10, 48);

    // Precision orbital gimbal rings
    const innerRingGeo = new THREE.TorusGeometry(2.16, 0.02, 12, 84);
    const outerRingGeo = new THREE.TorusGeometry(2.74, 0.013, 10, 96);
    const tickGeo = new THREE.BoxGeometry(0.022, 0.14, 0.022);
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    const floorGeo = new THREE.PlaneGeometry(52, 52);
    const shadowGeo = new THREE.PlaneGeometry(7.2, 7.2);

    return {
      wingGeo,
      rearFinGeo,
      spineGeo,
      collarGeo,
      ribGeo,
      keelGeo,
      stripGeo,
      coreGeo,
      coreRingGeo,
      innerRingGeo,
      outerRingGeo,
      tickGeo,
      shardGeo,
      floorGeo,
      shadowGeo,
      dispose: () => {
        wingGeo.dispose();
        rearFinGeo.dispose();
        spineGeo.dispose();
        collarGeo.dispose();
        ribGeo.dispose();
        keelGeo.dispose();
        stripGeo.dispose();
        coreGeo.dispose();
        coreRingGeo.dispose();
        innerRingGeo.dispose();
        outerRingGeo.dispose();
        tickGeo.dispose();
        shardGeo.dispose();
        floorGeo.dispose();
        shadowGeo.dispose();
      },
    };
  }, []);
}

interface ShardDatum {
  radius: number;
  angle: number;
  height: number;
  speed: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  rotSpeed: number;
  phase: number;
  shade: number;
}

function ArenaSculpture({
  isSoftwareGl,
  onReady,
}: {
  isSoftwareGl: boolean;
  onReady?: () => void;
}) {
  const { gl, size } = useThree();
  const aspect = size.width / Math.max(1, size.height);
  const sculptureOffsetX = aspect < 1.05 ? 0 : aspect < 1.45 ? 0.65 : 1.18;
  const sculptureScale = aspect < 1.0 ? 0.72 : aspect < 1.3 ? 0.84 : 0.93;
  const rootGroupRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.InstancedMesh>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const readyNotified = useRef(false);

  const geos = useMonolithGeometries();

  const textures = useMemo(() => {
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return createProceduralTextures(maxAniso);
  }, [gl]);

  // Distinct PBR material separation (>= 0.25 roughness delta between adjacent finishes)
  const materials = useMemo(() => {
    // Satin anodized obsidian with subtle clearcoat so chamfered bevels glint crisply
    const obsidianWing = new THREE.MeshPhysicalMaterial({
      color: '#1e2028',
      map: textures.brushedAlbedo,
      roughnessMap: textures.brushedRoughness,
      metalness: 0.94,
      roughness: 0.28,
      clearcoat: 0.35,
      clearcoatRoughness: 0.42,
    });

    // Matte basalt rear planes & outer ring for silhouette contrast
    const matteBasalt = new THREE.MeshStandardMaterial({
      color: '#111218',
      metalness: 0.2,
      roughness: 0.84,
    });

    // Brushed titanium trim for collar, ribs, and gimbal ticks
    const gunmetalTrim = new THREE.MeshStandardMaterial({
      color: '#5a5f6e',
      metalness: 0.96,
      roughness: 0.2,
    });

    // Controlled crimson edge accents (crisp, not blown-out neon)
    const crimsonAccent = new THREE.MeshStandardMaterial({
      color: '#c81e2b',
      emissive: '#a81320',
      emissiveIntensity: 1.65,
      metalness: 0.45,
      roughness: 0.22,
    });

    // Deeper core prism with tighter highlight
    const crimsonCore = new THREE.MeshPhysicalMaterial({
      color: '#b91c28',
      emissive: '#d61f2e',
      emissiveIntensity: 2.25,
      metalness: 0.35,
      roughness: 0.14,
      clearcoat: 0.75,
      clearcoatRoughness: 0.15,
    });

    // Slightly smoother slate deck to catch subtle rim & key reflections
    const slateFloor = new THREE.MeshStandardMaterial({
      color: '#0e0f15',
      map: textures.floorGrid,
      metalness: 0.42,
      roughness: 0.48,
    });

    const contactShadow = new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });

    return {
      obsidianWing,
      matteBasalt,
      gunmetalTrim,
      crimsonAccent,
      crimsonCore,
      slateFloor,
      contactShadow,
      dispose: () => {
        obsidianWing.dispose();
        matteBasalt.dispose();
        gunmetalTrim.dispose();
        crimsonAccent.dispose();
        crimsonCore.dispose();
        slateFloor.dispose();
        contactShadow.dispose();
      },
    };
  }, [textures]);

  const shardData = useMemo<ShardDatum[]>(() => {
    const count = 44;
    const list: ShardDatum[] = [];
    for (let i = 0; i < count; i++) {
      const s = 0.42 + ((i * 37) % 100) / 150;
      list.push({
        radius: 3.25 + ((i * 53) % 100) * 0.036,
        angle: (i / count) * Math.PI * 2 + (i % 5) * 0.18,
        height: -1.55 + ((i * 29) % 100) * 0.035,
        speed: 0.045 + ((i * 19) % 100) * 0.001,
        scaleX: s * 0.52,
        scaleY: s * (1.25 + (i % 4) * 0.32),
        scaleZ: s * 0.44,
        rotSpeed: 0.14 + ((i * 11) % 100) * 0.0035,
        phase: i * 0.7,
        shade: 0.85 + ((i * 43) % 40) * 0.012,
      });
    }
    return list;
  }, []);

  // Initialize static tick marks on the inner orbital ring
  useEffect(() => {
    const mesh = ticksRef.current;
    if (!mesh) return;
    const count = 24;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 2.16, Math.sin(a) * 2.16, 0);
      _dummy.rotation.set(0, 0, a - Math.PI / 2);
      const isCardinal = i % 6 === 0;
      _dummy.scale.set(isCardinal ? 1.55 : 0.8, isCardinal ? 1.55 : 0.72, 1);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  // Initialize per-instance shard colors once
  useEffect(() => {
    const mesh = shardsRef.current;
    if (!mesh) return;
    shardData.forEach((d, i) => {
      if (i % 11 === 0) {
        _tempColor.set('#7a161f');
      } else {
        _tempColor.setRGB(0.12 * d.shade, 0.13 * d.shade, 0.17 * d.shade);
      }
      mesh.setColorAt(i, _tempColor);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [shardData]);

  // Subtle pointer parallax listener
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Resource disposal on unmount
  useEffect(() => {
    return () => {
      geos.dispose();
      materials.dispose();
      textures.dispose();
    };
  }, [geos, materials, textures]);

  useFrame((state, rawDelta) => {
    if (!readyNotified.current) {
      readyNotified.current = true;
      onReady?.();
    }

    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootGroupRef.current) {
      const targetRotY = pointerTarget.current.x * 0.28 + Math.sin(t * 0.22) * 0.13;
      const targetRotX = pointerTarget.current.y * 0.09 + Math.cos(t * 0.18) * 0.03;
      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        2.6,
        delta,
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        2.6,
        delta,
      );
      rootGroupRef.current.position.y = 0.22 + Math.sin(t * 0.58) * 0.07;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = t * 0.085;
      innerRingRef.current.rotation.x = Math.PI * 0.43 + Math.sin(t * 0.28) * 0.055;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.05;
      outerRingRef.current.rotation.y = Math.cos(t * 0.18) * 0.14;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.4;
      coreRef.current.rotation.x = t * 0.22;
    }

    if (coreRingRef.current) {
      coreRingRef.current.rotation.y = -t * 0.26;
      coreRingRef.current.rotation.x = Math.PI * 0.25 + Math.sin(t * 0.35) * 0.18;
    }

    if (shardsRef.current) {
      for (let i = 0; i < shardData.length; i++) {
        const d = shardData[i];
        const a = d.angle + t * d.speed;
        const y = d.height + Math.sin(t * 0.5 + d.phase) * 0.15;
        _dummy.position.set(Math.cos(a) * d.radius, y, Math.sin(a) * d.radius - 0.65);
        _dummy.rotation.set(
          t * d.rotSpeed + d.phase,
          t * d.rotSpeed * 0.7,
          d.phase * 0.5,
        );
        _dummy.scale.set(d.scaleX, d.scaleY, d.scaleZ);
        _dummy.updateMatrix();
        shardsRef.current.setMatrixAt(i, _dummy.matrix);
      }
      shardsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const castShadow = !isSoftwareGl;

  return (
    <>
      <color attach="background" args={['#070709']} />
      <fogExp2 attach="fog" args={['#070709', 0.056]} />

      <StudioEnvironment />

      {/* Refined 3-point + crimson rim + low keel fill lighting rig */}
      <hemisphereLight args={['#93a1bc', '#161216', 0.6]} />
      <directionalLight
        position={[5.8, 7.2, 5.4]}
        intensity={2.35}
        color="#f7f1e8"
        castShadow={castShadow}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-6.2, 3.4, 2.2]} intensity={1.05} color="#7c91bc" />
      <pointLight
        position={[0, 0.25, -2.0]}
        intensity={22}
        distance={11}
        decay={2}
        color="#d11f2e"
      />
      <pointLight
        position={[0, -1.9, 1.4]}
        intensity={4.5}
        distance={6.5}
        decay={2}
        color="#6a7185"
      />
      <pointLight
        position={[2.6, 2.4, 2.0]}
        intensity={6.5}
        distance={9}
        decay={2}
        color="#ebe3d8"
      />

      {/* Responsive X offset & scale so monolith frames cleanly on portrait tablets, laptops, and desktops */}
      <group position={[sculptureOffsetX, 0, -0.32]}>
        <group ref={rootGroupRef} position={[0, 0.22, 0]} scale={sculptureScale}>
          {/* Primary Swept Obsidian Blade Wings (WxB Reaper Monolith) */}
          <mesh
            geometry={geos.wingGeo}
            material={materials.obsidianWing}
            position={[0.8, 0.08, 0.02]}
            rotation={[0, -0.26, -0.05]}
            castShadow={castShadow}
            receiveShadow
          />
          <mesh
            geometry={geos.wingGeo}
            material={materials.obsidianWing}
            position={[-0.8, 0.08, 0.02]}
            rotation={[0, Math.PI - 0.26, 0.05]}
            castShadow={castShadow}
            receiveShadow
          />

          {/* Layered Rear Basalt Counterbalance Fins for stronger 3D depth */}
          <mesh
            geometry={geos.rearFinGeo}
            material={materials.matteBasalt}
            position={[0.98, 0.02, -0.34]}
            rotation={[0.04, -0.38, -0.06]}
            castShadow={castShadow}
            receiveShadow
          />
          <mesh
            geometry={geos.rearFinGeo}
            material={materials.matteBasalt}
            position={[-0.98, 0.02, -0.34]}
            rotation={[0.04, Math.PI - 0.38, 0.06]}
            castShadow={castShadow}
            receiveShadow
          />

          {/* Central Forged Spine */}
          <mesh
            geometry={geos.spineGeo}
            material={materials.obsidianWing}
            position={[0, 0.06, 0.16]}
            castShadow={castShadow}
            receiveShadow
          />

          {/* Sculpted Brushed Titanium Crown Collar */}
          <mesh
            geometry={geos.collarGeo}
            material={materials.gunmetalTrim}
            position={[0, 1.38, 0.18]}
            castShadow={castShadow}
          />

          {/* Secondary Structural Ribs */}
          <mesh
            geometry={geos.ribGeo}
            material={materials.gunmetalTrim}
            position={[0.37, 0.04, 0.25]}
            rotation={[0, 0, -0.15]}
            castShadow={castShadow}
          />
          <mesh
            geometry={geos.ribGeo}
            material={materials.gunmetalTrim}
            position={[-0.37, 0.04, 0.25]}
            rotation={[0, 0, 0.15]}
            castShadow={castShadow}
          />

          {/* Lower Counterweight Keel */}
          <mesh
            geometry={geos.keelGeo}
            material={materials.matteBasalt}
            position={[0, -1.96, 0.14]}
            rotation={[Math.PI, Math.PI / 4, 0]}
            castShadow={castShadow}
          />

          {/* Razor-Thin Crimson Bevel Strips tracing the inner ribs */}
          <mesh
            geometry={geos.stripGeo}
            material={materials.crimsonAccent}
            position={[0.45, 0.04, 0.35]}
            rotation={[0, 0, -0.15]}
          />
          <mesh
            geometry={geos.stripGeo}
            material={materials.crimsonAccent}
            position={[-0.45, 0.04, 0.35]}
            rotation={[0, 0, 0.15]}
          />

          {/* Recessed Crimson Core Prism + Inner Containment Ring */}
          <mesh
            ref={coreRef}
            geometry={geos.coreGeo}
            material={materials.crimsonCore}
            position={[0, 0.12, -0.18]}
          />
          <mesh
            ref={coreRingRef}
            geometry={geos.coreRingGeo}
            material={materials.gunmetalTrim}
            position={[0, 0.12, -0.18]}
          />

          {/* Inner Orbital Datum Ring with Instanced Tick Marks */}
          <group ref={innerRingRef} rotation={[Math.PI * 0.43, 0.2, 0]}>
            <mesh geometry={geos.innerRingGeo} material={materials.gunmetalTrim} />
            <instancedMesh
              ref={ticksRef}
              args={[geos.tickGeo, materials.gunmetalTrim, 24]}
            />
          </group>

          {/* Outer Gimbal Ring */}
          <mesh
            ref={outerRingRef}
            geometry={geos.outerRingGeo}
            material={materials.matteBasalt}
            rotation={[Math.PI * 0.36, -0.24, 0]}
          />
        </group>

        {/* Grounded Architectural Contact Shadow */}
        <mesh
          geometry={geos.shadowGeo}
          material={materials.contactShadow}
          position={[0, -2.47, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          renderOrder={1}
        />

        {/* Instanced Floating Basalt Micro-Shards */}
        <instancedMesh
          ref={shardsRef}
          args={[geos.shardGeo, undefined, shardData.length]}
          frustumCulled={false}
        >
          <meshStandardMaterial metalness={0.7} roughness={0.42} />
        </instancedMesh>
      </group>

      {/* Reflective Dark Slate Arena Deck */}
      <mesh
        geometry={geos.floorGeo}
        material={materials.slateFloor}
        position={[0, -2.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      />
    </>
  );
}

export interface HeroScene3DProps {
  onSceneReady?: () => void;
  onContextLost?: () => void;
}

export default function HeroScene3D({ onSceneReady, onContextLost }: HeroScene3DProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);
  const [contextFailed, setContextFailed] = useState(false);
  const cleanupListenersRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupListenersRef.current?.();
      cleanupListenersRef.current = null;
    };
  }, []);

  if (contextFailed) return null;

  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 1.75]}
      shadows={!isSoftwareGl}
      camera={{ position: [0, 0.35, 7.0], fov: 37, near: 0.1, far: 60 }}
      gl={{
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      onCreated={({ gl }) => {
        // Apply renderer properties directly so Three.js honors exposure & color space
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
        gl.outputColorSpace = THREE.SRGBColorSpace;

        const canvas = gl.domElement;
        const handleLost = (e: Event) => {
          e.preventDefault();
          setContextFailed(true);
          onContextLost?.();
        };
        const handleRestored = () => {
          setContextFailed(false);
        };
        canvas.addEventListener('webglcontextlost', handleLost, false);
        canvas.addEventListener('webglcontextrestored', handleRestored, false);

        cleanupListenersRef.current?.();
        cleanupListenersRef.current = () => {
          canvas.removeEventListener('webglcontextlost', handleLost, false);
          canvas.removeEventListener('webglcontextrestored', handleRestored, false);
        };
      }}
      className="w-full h-full block"
      aria-hidden="true"
    >
      <ArenaSculpture isSoftwareGl={isSoftwareGl} onReady={onSceneReady} />
    </Canvas>
  );
}
