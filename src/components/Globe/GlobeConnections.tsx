import * as THREE from 'three';
import type { GlobeMaterialSet } from './GlobeMaterials';

export interface GlobeConnectionsResult {
  group: THREE.Group;
  particles: THREE.Points;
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

export function buildGlobeConnections(
  nodePositions: THREE.Vector3[],
  shellIndices: number[],
  materials: GlobeMaterialSet,
  isMobile: boolean
): GlobeConnectionsResult {
  const group = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const rand = seededRandom(88421);

  const copperCoords: number[] = [];
  const goldCoords: number[] = [];
  const tubeArcPairs: Array<[THREE.Vector3, THREE.Vector3, boolean]> = [];

  const total = nodePositions.length;
  const maxDistSameShell = isMobile ? 1.38 : 1.24;
  const maxDistCrossShell = isMobile ? 1.15 : 1.08;

  for (let i = 0; i < total; i++) {
    const a = nodePositions[i];
    const shellA = shellIndices[i];
    let linksForNode = 0;

    for (let j = i + 1; j < total; j++) {
      if (linksForNode >= (isMobile ? 4 : 5)) break;
      const b = nodePositions[j];
      const shellB = shellIndices[j];
      const dist = a.distanceTo(b);

      const threshold =
        shellA === shellB ? maxDistSameShell : maxDistCrossShell;

      if (dist > 0.35 && dist < threshold) {
        linksForNode++;
        const isGold = (i + j) % 3 === 0;
        const target = isGold ? goldCoords : copperCoords;
        target.push(a.x, a.y, a.z, b.x, b.y, b.z);

        if (
          tubeArcPairs.length < (isMobile ? 10 : 18) &&
          shellA >= 1 &&
          shellB >= 1 &&
          dist > 0.85 &&
          rand() < 0.16
        ) {
          tubeArcPairs.push([a, b, isGold]);
        }
      }
    }
  }

  if (copperCoords.length > 0) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(copperCoords, 3)
    );
    disposables.push(geo);
    group.add(new THREE.LineSegments(geo, materials.lineCopper));
  }

  if (goldCoords.length > 0) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(goldCoords, 3)
    );
    disposables.push(geo);
    group.add(new THREE.LineSegments(geo, materials.lineGold));
  }

  tubeArcPairs.forEach(([start, end, isGold], idx) => {
    const mid = new THREE.Vector3()
      .addVectors(start, end)
      .multiplyScalar(0.5);
    const arcLift = 1.18 + (idx % 3) * 0.06;
    mid.normalize().multiplyScalar(mid.length() * arcLift);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tubeGeo = new THREE.TubeGeometry(
      curve,
      isMobile ? 16 : 24,
      isGold ? 0.0085 : 0.011,
      6,
      false
    );
    disposables.push(tubeGeo);
    const tubeMesh = new THREE.Mesh(
      tubeGeo,
      isGold ? materials.arcGold : materials.arcCopper
    );
    group.add(tubeMesh);
  });

  const innerIco = new THREE.IcosahedronGeometry(1.88, 2);
  const innerEdges = new THREE.EdgesGeometry(innerIco, 1);
  innerIco.dispose();
  disposables.push(innerEdges);
  group.add(new THREE.LineSegments(innerEdges, materials.wireframeInner));

  const outerIco = new THREE.IcosahedronGeometry(2.54, isMobile ? 2 : 3);
  const outerEdges = new THREE.EdgesGeometry(outerIco, 1);
  outerIco.dispose();
  disposables.push(outerEdges);
  group.add(new THREE.LineSegments(outerEdges, materials.wireframeOuter));

  const particleCount = isMobile ? 95 : 240;
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const u = rand();
    const v = rand();
    const theta = u * 2 * Math.PI;
    const phi = Math.acos(2 * v - 1);
    const r = 2.1 + rand() * 2.2;
    particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = r * Math.cos(phi);
    particlePositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(particlePositions, 3)
  );
  disposables.push(particleGeo);

  const particles = new THREE.Points(particleGeo, materials.particleMat);
  group.add(particles);

  return {
    group,
    particles,
    dispose: () => {
      disposables.forEach((g) => g.dispose());
    },
  };
}
