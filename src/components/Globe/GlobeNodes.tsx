import * as THREE from 'three';
import type { GlobeMaterialSet } from './GlobeMaterials';

export interface GlobeNodesResult {
  group: THREE.Group;
  ringsGroup: THREE.Group;
  nodePositions: THREE.Vector3[];
  shellIndices: number[];
  dispose: () => void;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function fibonacciSpherePoint(
  index: number,
  total: number,
  radius: number,
  jitter: number,
  rand: () => number
): THREE.Vector3 {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  const r = radius + (rand() - 0.5) * jitter;
  return new THREE.Vector3(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

export function buildGlobeNodes(
  materials: GlobeMaterialSet,
  isMobile: boolean
): GlobeNodesResult {
  const group = new THREE.Group();
  const ringsGroup = new THREE.Group();
  const rand = seededRandom(202607);

  const innerCount = isMobile ? 28 : 48;
  const midCount = isMobile ? 42 : 76;
  const outerCount = isMobile ? 30 : 54;
  const satelliteCount = isMobile ? 10 : 18;

  const nodePositions: THREE.Vector3[] = [];
  const shellIndices: number[] = [];

  type TierKey =
    | 'darkChrome'
    | 'brushedBronze'
    | 'copper'
    | 'champagneGold'
    | 'emissiveNode';

  const tierEntries: Record<
    TierKey,
    Array<{ pos: THREE.Vector3; scale: number }>
  > = {
    darkChrome: [],
    brushedBronze: [],
    copper: [],
    champagneGold: [],
    emissiveNode: [],
  };

  const pushNode = (
    pos: THREE.Vector3,
    shell: number,
    tier: TierKey,
    scale: number
  ) => {
    nodePositions.push(pos);
    shellIndices.push(shell);
    tierEntries[tier].push({ pos, scale });
  };

  for (let i = 0; i < innerCount; i++) {
    const pos = fibonacciSpherePoint(i, innerCount, 1.56, 0.14, rand);
    const pick = rand();
    const tier: TierKey =
      pick < 0.48
        ? 'darkChrome'
        : pick < 0.8
          ? 'brushedBronze'
          : 'emissiveNode';
    const scale =
      tier === 'darkChrome'
        ? 0.06 + rand() * 0.055
        : 0.032 + rand() * 0.035;
    pushNode(pos, 0, tier, scale);
  }

  for (let i = 0; i < midCount; i++) {
    const pos = fibonacciSpherePoint(i, midCount, 2.08, 0.18, rand);
    const pick = rand();
    const tier: TierKey =
      pick < 0.28
        ? 'darkChrome'
        : pick < 0.56
          ? 'copper'
          : pick < 0.78
            ? 'brushedBronze'
            : pick < 0.9
              ? 'champagneGold'
              : 'emissiveNode';
    const scale =
      tier === 'darkChrome'
        ? 0.055 + rand() * 0.058
        : tier === 'copper'
          ? 0.042 + rand() * 0.042
          : 0.028 + rand() * 0.034;
    pushNode(pos, 1, tier, scale);
  }

  for (let i = 0; i < outerCount; i++) {
    const pos = fibonacciSpherePoint(i, outerCount, 2.52, 0.16, rand);
    const pick = rand();
    const tier: TierKey =
      pick < 0.34
        ? 'copper'
        : pick < 0.62
          ? 'champagneGold'
          : pick < 0.84
            ? 'darkChrome'
            : 'emissiveNode';
    const scale =
      tier === 'darkChrome'
        ? 0.048 + rand() * 0.045
        : 0.026 + rand() * 0.036;
    pushNode(pos, 2, tier, scale);
  }

  for (let i = 0; i < satelliteCount; i++) {
    const pos = fibonacciSpherePoint(i, satelliteCount, 2.94, 0.35, rand);
    const tier: TierKey = i % 3 === 0 ? 'champagneGold' : 'copper';
    pushNode(pos, 3, tier, 0.022 + rand() * 0.024);
  }

  const sphereGeo = new THREE.SphereGeometry(
    1,
    isMobile ? 14 : 22,
    isMobile ? 14 : 22
  );
  const dummy = new THREE.Object3D();
  const instancedMeshes: THREE.InstancedMesh[] = [];

  (Object.keys(tierEntries) as TierKey[]).forEach((tierKey) => {
    const items = tierEntries[tierKey];
    if (items.length === 0) return;

    const mesh = new THREE.InstancedMesh(
      sphereGeo,
      materials[tierKey],
      items.length
    );

    items.forEach((entry, idx) => {
      dummy.position.copy(entry.pos);
      dummy.scale.setScalar(entry.scale);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    instancedMeshes.push(mesh);
    group.add(mesh);
  });

  const coreGeo = new THREE.IcosahedronGeometry(0.58, 2);
  const coreMesh = new THREE.Mesh(coreGeo, materials.darkChrome);
  group.add(coreMesh);

  const ringGeometries: THREE.TorusGeometry[] = [];
  const ringConfigs = [
    {
      radius: 2.18,
      tube: 0.011,
      mat: materials.copper,
      rot: [Math.PI * 0.36, Math.PI * 0.12, 0.2],
    },
    {
      radius: 2.58,
      tube: 0.0085,
      mat: materials.champagneGold,
      rot: [-Math.PI * 0.28, Math.PI * 0.42, -0.35],
    },
    {
      radius: 2.86,
      tube: 0.007,
      mat: materials.brushedBronze,
      rot: [Math.PI * 0.15, -Math.PI * 0.3, Math.PI * 0.44],
    },
  ];

  ringConfigs.forEach((cfg) => {
    const torusGeo = new THREE.TorusGeometry(
      cfg.radius,
      cfg.tube,
      12,
      isMobile ? 72 : 120
    );
    ringGeometries.push(torusGeo);
    const torusMesh = new THREE.Mesh(torusGeo, cfg.mat);
    torusMesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    ringsGroup.add(torusMesh);
  });

  group.add(ringsGroup);

  return {
    group,
    ringsGroup,
    nodePositions,
    shellIndices,
    dispose: () => {
      sphereGeo.dispose();
      coreGeo.dispose();
      ringGeometries.forEach((g) => g.dispose());
      instancedMeshes.forEach((m) => m.dispose());
    },
  };
}
