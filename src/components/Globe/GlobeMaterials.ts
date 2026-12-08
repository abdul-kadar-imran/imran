import * as THREE from 'three';
import type { ThemeMode } from '../../hooks/useTheme';

export interface GlobeMaterialSet {
  darkChrome: THREE.MeshPhysicalMaterial;
  brushedBronze: THREE.MeshPhysicalMaterial;
  copper: THREE.MeshPhysicalMaterial;
  champagneGold: THREE.MeshPhysicalMaterial;
  emissiveNode: THREE.MeshStandardMaterial;
  arcCopper: THREE.MeshPhysicalMaterial;
  arcGold: THREE.MeshPhysicalMaterial;
  lineCopper: THREE.LineBasicMaterial;
  lineGold: THREE.LineBasicMaterial;
  wireframeInner: THREE.LineBasicMaterial;
  wireframeOuter: THREE.LineBasicMaterial;
  particleMat: THREE.PointsMaterial;
  particleTexture: THREE.CanvasTexture;
  dispose: () => void;
}

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 244, 228, 1)');
    grad.addColorStop(0.35, 'rgba(225, 168, 122, 0.72)');
    grad.addColorStop(1, 'rgba(184, 121, 80, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createGlobeMaterialSet(theme: ThemeMode): GlobeMaterialSet {
  const isDark = theme === 'dark';
  const particleTexture = createParticleTexture();

  const darkChrome = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0x1d1714 : 0x3b302a,
    metalness: 0.96,
    roughness: isDark ? 0.14 : 0.22,
    clearcoat: 0.78,
    clearcoatRoughness: 0.14,
    envMapIntensity: isDark ? 1.45 : 1.15,
  });

  const brushedBronze = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0x8b5b3c : 0x7a4d32,
    metalness: 0.9,
    roughness: 0.3,
    anisotropy: 0.75,
    envMapIntensity: isDark ? 1.25 : 1.05,
  });

  const copper = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0xc87d50 : 0xa86640,
    metalness: 0.93,
    roughness: 0.19,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    envMapIntensity: isDark ? 1.35 : 1.1,
  });

  const champagneGold = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0xe7c89c : 0xc09668,
    metalness: 0.92,
    roughness: 0.17,
    envMapIntensity: isDark ? 1.35 : 1.05,
  });

  const emissiveNode = new THREE.MeshStandardMaterial({
    color: isDark ? 0xe6a170 : 0xb87347,
    emissive: new THREE.Color(isDark ? 0xd07b46 : 0x99532b),
    emissiveIntensity: isDark ? 0.65 : 0.2,
    metalness: 0.72,
    roughness: 0.22,
    envMapIntensity: 1.1,
  });

  const arcCopper = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0xb87950 : 0x9b5b37,
    metalness: 0.88,
    roughness: 0.24,
    envMapIntensity: 1.2,
  });

  const arcGold = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0xdfc096 : 0xb38457,
    metalness: 0.9,
    roughness: 0.21,
    envMapIntensity: 1.2,
  });

  const lineCopper = new THREE.LineBasicMaterial({
    color: isDark ? 0xc98357 : 0x9a5934,
    transparent: true,
    opacity: isDark ? 0.42 : 0.45,
  });

  const lineGold = new THREE.LineBasicMaterial({
    color: isDark ? 0xe2c399 : 0x76685c,
    transparent: true,
    opacity: isDark ? 0.26 : 0.3,
  });

  const wireframeInner = new THREE.LineBasicMaterial({
    color: isDark ? 0x9c6442 : 0x8f5234,
    transparent: true,
    opacity: isDark ? 0.2 : 0.22,
  });

  const wireframeOuter = new THREE.LineBasicMaterial({
    color: isDark ? 0xd9b384 : 0x76685c,
    transparent: true,
    opacity: isDark ? 0.18 : 0.2,
  });

  const particleMat = new THREE.PointsMaterial({
    map: particleTexture,
    color: isDark ? 0xe8c499 : 0x9a5934,
    size: isDark ? 0.085 : 0.075,
    sizeAttenuation: true,
    transparent: true,
    opacity: isDark ? 0.68 : 0.45,
    depthWrite: false,
    blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
  });

  return {
    darkChrome,
    brushedBronze,
    copper,
    champagneGold,
    emissiveNode,
    arcCopper,
    arcGold,
    lineCopper,
    lineGold,
    wireframeInner,
    wireframeOuter,
    particleMat,
    particleTexture,
    dispose: () => {
      darkChrome.dispose();
      brushedBronze.dispose();
      copper.dispose();
      champagneGold.dispose();
      emissiveNode.dispose();
      arcCopper.dispose();
      arcGold.dispose();
      lineCopper.dispose();
      lineGold.dispose();
      wireframeInner.dispose();
      wireframeOuter.dispose();
      particleMat.dispose();
      particleTexture.dispose();
    },
  };
}

export function applyThemeToMaterials(
  mats: GlobeMaterialSet,
  theme: ThemeMode
): void {
  const isDark = theme === 'dark';

  mats.darkChrome.color.setHex(isDark ? 0x1d1714 : 0x3b302a);
  mats.darkChrome.roughness = isDark ? 0.14 : 0.22;
  mats.darkChrome.envMapIntensity = isDark ? 1.45 : 1.15;

  mats.brushedBronze.color.setHex(isDark ? 0x8b5b3c : 0x7a4d32);
  mats.brushedBronze.envMapIntensity = isDark ? 1.25 : 1.05;

  mats.copper.color.setHex(isDark ? 0xc87d50 : 0xa86640);
  mats.copper.envMapIntensity = isDark ? 1.35 : 1.1;

  mats.champagneGold.color.setHex(isDark ? 0xe7c89c : 0xc09668);
  mats.champagneGold.envMapIntensity = isDark ? 1.35 : 1.05;

  mats.emissiveNode.color.setHex(isDark ? 0xe6a170 : 0xb87347);
  mats.emissiveNode.emissive.setHex(isDark ? 0xd07b46 : 0x99532b);
  mats.emissiveNode.emissiveIntensity = isDark ? 0.65 : 0.2;

  mats.arcCopper.color.setHex(isDark ? 0xb87950 : 0x9b5b37);
  mats.arcGold.color.setHex(isDark ? 0xdfc096 : 0xb38457);

  mats.lineCopper.color.setHex(isDark ? 0xc98357 : 0x9a5934);
  mats.lineCopper.opacity = isDark ? 0.42 : 0.45;

  mats.lineGold.color.setHex(isDark ? 0xe2c399 : 0x76685c);
  mats.lineGold.opacity = isDark ? 0.26 : 0.3;

  mats.wireframeInner.color.setHex(isDark ? 0x9c6442 : 0x8f5234);
  mats.wireframeInner.opacity = isDark ? 0.2 : 0.22;

  mats.wireframeOuter.color.setHex(isDark ? 0xd9b384 : 0x76685c);
  mats.wireframeOuter.opacity = isDark ? 0.18 : 0.2;

  mats.particleMat.color.setHex(isDark ? 0xe8c499 : 0x9a5934);
  mats.particleMat.opacity = isDark ? 0.68 : 0.45;
  mats.particleMat.blending = isDark
    ? THREE.AdditiveBlending
    : THREE.NormalBlending;
  mats.particleMat.needsUpdate = true;
}
