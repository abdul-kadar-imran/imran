import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { ThemeMode } from '../../hooks/useTheme';
import {
  applyThemeToMaterials,
  createGlobeMaterialSet,
} from './GlobeMaterials';
import { buildGlobeNodes } from './GlobeNodes';
import { buildGlobeConnections } from './GlobeConnections';

export interface GlobeSceneOptions {
  initialTheme: ThemeMode;
  initialReducedMotion: boolean;
  scrollProgressRef: React.RefObject<number>;
  onContextLostChange?: (lost: boolean) => void;
}

export interface GlobeSceneController {
  updateTheme: (theme: ThemeMode) => void;
  setReducedMotion: (reduced: boolean) => void;
  dispose: () => void;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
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

const DARK_BG = new THREE.Color(0x17120f);
const LIGHT_BG = new THREE.Color(0xf3ede3);

export function createGlobeSceneController(
  mountEl: HTMLElement,
  options: GlobeSceneOptions
): GlobeSceneController {
  const isSoftwareGl = detectSoftwareWebGL();
  const isMobile = window.innerWidth < 768;

  const initialTheme: ThemeMode = options.initialTheme;
  let reducedMotion = options.initialReducedMotion;
  let isDisposed = false;
  let isContextLost = false;
  let frameId = 0;
  let timeoutId = 0;

  const scene = new THREE.Scene();
  const targetBg = new THREE.Color(
    initialTheme === 'dark' ? DARK_BG : LIGHT_BG
  );
  scene.background = targetBg.clone();
  scene.fog = new THREE.FogExp2(scene.background.getHex(), isMobile ? 0.068 : 0.055);

  const width = mountEl.clientWidth || window.innerWidth;
  const height = mountEl.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(isMobile ? 0 : -0.65, 0.15, isMobile ? 8.6 : 6.9);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = initialTheme === 'dark' ? 1.14 : 1.04;
  renderer.setPixelRatio(
    isSoftwareGl
      ? 1
      : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
  );
  renderer.setSize(width, height);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  mountEl.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const hemiLight = new THREE.HemisphereLight(
    initialTheme === 'dark' ? 0xf5e2ca : 0xfff8ef,
    initialTheme === 'dark' ? 0x2a1c15 : 0xc8b29b,
    initialTheme === 'dark' ? 0.72 : 1.05
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(
    initialTheme === 'dark' ? 0xffd2a6 : 0xffe4c8,
    initialTheme === 'dark' ? 2.4 : 2.1
  );
  keyLight.position.set(5.5, 4.5, 5.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(
    initialTheme === 'dark' ? 0xe7c399 : 0xd8b08a,
    initialTheme === 'dark' ? 1.85 : 1.25
  );
  rimLight.position.set(-6, -2.5, -4.5);
  scene.add(rimLight);

  const corePointLight = new THREE.PointLight(
    0xd38856,
    initialTheme === 'dark' ? 2.2 : 0.9,
    12,
    2
  );
  corePointLight.position.set(0.4, 0.3, 1.2);
  scene.add(corePointLight);

  const materials = createGlobeMaterialSet(initialTheme);
  const nodesResult = buildGlobeNodes(materials, isMobile);
  const connectionsResult = buildGlobeConnections(
    nodesResult.nodePositions,
    nodesResult.shellIndices,
    materials,
    isMobile
  );

  const globeRoot = new THREE.Group();
  globeRoot.position.set(isMobile ? 0 : 1.05, isMobile ? 0.25 : 0, 0);
  globeRoot.add(nodesResult.group);
  globeRoot.add(connectionsResult.group);
  scene.add(globeRoot);

  let composer: EffectComposer | null = null;
  let bloomPass: UnrealBloomPass | null = null;
  if (!isSoftwareGl) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      initialTheme === 'dark' ? 0.28 : 0.1,
      0.42,
      0.84
    );
    composer.addPass(bloomPass);
  }

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerSmoothX = 0;
  let pointerSmoothY = 0;

  let smoothScroll = options.scrollProgressRef.current ?? 0;
  let idleAngle = 0;

  const onPointerMove = (e: PointerEvent) => {
    if (isMobile || reducedMotion) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointerTargetX = THREE.MathUtils.clamp(nx, -1, 1);
    pointerTargetY = THREE.MathUtils.clamp(ny, -1, 1);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    if (isDisposed) return;
    const w = mountEl.clientWidth || window.innerWidth;
    const h = mountEl.clientHeight || window.innerHeight;
    const mobileNow = w < 768;

    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 2)
    );
    renderer.setSize(w, h);
    if (composer) {
      composer.setSize(w, h);
    }
    if (bloomPass) {
      bloomPass.resolution.set(w, h);
    }
  };
  window.addEventListener('resize', onResize);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    isContextLost = true;
    options.onContextLostChange?.(true);
  };

  const onContextRestored = () => {
    isContextLost = false;
    options.onContextLostChange?.(false);
  };

  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  renderer.domElement.addEventListener(
    'webglcontextrestored',
    onContextRestored
  );

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
    if (!sync) {
      timeoutId = window.setTimeout(cb, 80);
      return;
    }
    gl.flush();
    const poll = () => {
      if (isDisposed) {
        gl.deleteSync(sync);
        return;
      }
      const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        timeoutId = window.setTimeout(poll, 5);
      } else {
        gl.deleteSync(sync);
        timeoutId = window.setTimeout(cb, 80);
      }
    };
    timeoutId = window.setTimeout(poll, 5);
  }

  const clock = new THREE.Clock();

  function renderFrame() {
    if (isDisposed) return;
    if (document.hidden || isContextLost) {
      frameId = window.requestAnimationFrame(renderFrame);
      return;
    }

    const delta = Math.min(clock.getDelta(), 0.05);
    const mobileNow = window.innerWidth < 768;

    const targetScroll = options.scrollProgressRef.current ?? 0;
    smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 5.5, delta);

    if (!reducedMotion) {
      idleAngle += delta * 0.042;
      pointerSmoothX = THREE.MathUtils.damp(
        pointerSmoothX,
        pointerTargetX,
        4.2,
        delta
      );
      pointerSmoothY = THREE.MathUtils.damp(
        pointerSmoothY,
        pointerTargetY,
        4.2,
        delta
      );
    } else {
      pointerSmoothX = 0;
      pointerSmoothY = 0;
    }

    const scrollRotY = smoothScroll * Math.PI * 2.15;
    const scrollRotX = Math.sin(smoothScroll * Math.PI * 1.5) * 0.42 + smoothScroll * 0.25;
    const scrollRotZ = smoothScroll * 0.35;

    globeRoot.rotation.y =
      0.35 + scrollRotY + idleAngle + pointerSmoothX * 0.14;
    globeRoot.rotation.x =
      0.18 + scrollRotX - pointerSmoothY * 0.1;
    globeRoot.rotation.z = scrollRotZ;

    nodesResult.ringsGroup.rotation.y = -idleAngle * 0.45 - smoothScroll * 0.9;
    nodesResult.ringsGroup.rotation.x = smoothScroll * 0.45;

    connectionsResult.particles.rotation.y = idleAngle * 0.3 + smoothScroll * 0.5;

    const targetGlobeX = mobileNow
      ? 0
      : THREE.MathUtils.lerp(1.15, -0.25, Math.min(smoothScroll * 1.35, 1)) +
        Math.sin(smoothScroll * Math.PI * 2) * 0.45;
    const targetGlobeY = mobileNow
      ? 0.2
      : THREE.MathUtils.lerp(0.05, -0.08, smoothScroll);

    globeRoot.position.x = THREE.MathUtils.damp(
      globeRoot.position.x,
      targetGlobeX,
      4.5,
      delta
    );
    globeRoot.position.y = THREE.MathUtils.damp(
      globeRoot.position.y,
      targetGlobeY,
      4.5,
      delta
    );

    const targetCamX = (mobileNow ? 0 : -0.45) + pointerSmoothX * 0.22;
    const targetCamY =
      0.15 - smoothScroll * 0.25 - pointerSmoothY * 0.18;
    const targetCamZ =
      (mobileNow ? 8.6 : 6.85) - Math.sin(smoothScroll * Math.PI) * 0.55;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetCamX,
      4.0,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetCamY,
      4.0,
      delta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetCamZ,
      4.0,
      delta
    );
    camera.lookAt(globeRoot.position.x * 0.32, 0, 0);

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(targetBg, 1 - Math.exp(-8 * delta));
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(scene.background);
      }
    }

    if (isSoftwareGl || !composer) {
      renderer.render(scene, camera);
    } else {
      composer.render();
    }

    if (isSoftwareGl) {
      afterDraw(renderFrame);
    } else {
      frameId = window.requestAnimationFrame(renderFrame);
    }
  }

  renderFrame();

  return {
    updateTheme: (theme: ThemeMode) => {
      const isDark = theme === 'dark';
      targetBg.copy(isDark ? DARK_BG : LIGHT_BG);
      applyThemeToMaterials(materials, theme);

      renderer.toneMappingExposure = isDark ? 1.14 : 1.04;
      hemiLight.color.setHex(isDark ? 0xf5e2ca : 0xfff8ef);
      hemiLight.groundColor.setHex(isDark ? 0x2a1c15 : 0xc8b29b);
      hemiLight.intensity = isDark ? 0.72 : 1.05;

      keyLight.color.setHex(isDark ? 0xffd2a6 : 0xffe4c8);
      keyLight.intensity = isDark ? 2.4 : 2.1;

      rimLight.color.setHex(isDark ? 0xe7c399 : 0xd8b08a);
      rimLight.intensity = isDark ? 1.85 : 1.25;

      corePointLight.intensity = isDark ? 2.2 : 0.9;

      if (bloomPass) {
        bloomPass.strength = isDark ? 0.28 : 0.1;
      }
    },
    setReducedMotion: (reduced: boolean) => {
      reducedMotion = reduced;
    },
    dispose: () => {
      isDisposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        onContextLost
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored
      );

      nodesResult.dispose();
      connectionsResult.dispose();
      materials.dispose();
      envTarget.dispose();
      composer?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    },
  };
}
