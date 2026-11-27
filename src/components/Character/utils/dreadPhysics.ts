import * as THREE from "three";

type Lock = {
  nodes: THREE.Object3D[];
  len: number[];
  rest: THREE.Vector3[]; // posiciones de reposo de cada articulación (espacio local de la cabeza)
  p: THREE.Vector3[]; // posiciones actuales de cada articulación (mundo)
  prev: THREE.Vector3[];
  ready: boolean;
};

// Cada trenza es una cuerda Verlet simple: gravedad e inercia por el movimiento de la cabeza,
// una leve atracción a la pose de reposo y colisiones con la cabeza.
const setDreadPhysics = (character: THREE.Object3D) => {
  const head = character.getObjectByName("spine006");
  if (!head) return null;

  const found: Record<string, Lock> = {};
  character.traverse((o) => {
    const m = o.name.match(/^dread_(\d+)_(\d+)$/);
    if (!m) return;
    const lock = (found[m[1]] ||= { nodes: [], len: [], rest: [], p: [], prev: [], ready: false });
    lock.nodes[+m[2]] = o;
    lock.len[+m[2]] = (o.userData && o.userData.len) || 0.25;
  });
  const locks = Object.values(found).filter((l) => l.nodes.length > 0);
  locks.forEach((l) => {
    l.rest[0] = l.nodes[0].position.clone();
    for (let k = 0; k < l.len.length; k++) l.rest[k + 1] = l.rest[k].clone().add(new THREE.Vector3(0, -l.len[k], 0));
    l.nodes.forEach((n) => n.matrixAutoUpdate = true);
  });

  // esferas de colisión de la cabeza (espacio local)
  const colliders = [
    { c: new THREE.Vector3(0, 13.2, 0.05), r: 1.08 },
    { c: new THREE.Vector3(0, 12.2, -0.3), r: 0.62 }, // cuello
    { c: new THREE.Vector3(0, 11.2, -0.3), r: 1.9 }, // hombros / pecho
  ];

  const DOWN = new THREE.Vector3(0, -1, 0);
  const tmp = new THREE.Vector3();
  const tmp2 = new THREE.Vector3();
  const invM = new THREE.Matrix4();
  const invQ = new THREE.Quaternion();
  const wq = new THREE.Quaternion();
  const ws = new THREE.Vector3();
  const wp = new THREE.Vector3();
  const GRAVITY = 70;
  const DAMP = 0.93;
  const STIFF = 0.03;
  const VMAX = 0.06;   // velocidad máxima por paso (escala x): evita que movimientos rápidos lancen las trenzas
  const MAXD = 0.3;    // distancia máxima desde la pose de reposo (escala x): las trenzas no suben más de esto

  const update = (delta: number) => {
    if (!locks.length) return;
    const dt = Math.min(delta, 1 / 30);
    head.updateWorldMatrix(true, false);
    head.matrixWorld.decompose(wp, wq, ws);
    const s = ws.x;
    invM.copy(head.matrixWorld).invert();
    invQ.copy(wq).invert();
    const steps = 2;
    const h = dt / steps;
    const cw = colliders.map((c) => ({ c: c.c.clone().applyMatrix4(head.matrixWorld), r: c.r * s }));

    for (const l of locks) {
      const n = l.len.length;
      const restW = l.rest.map((r) => r.clone().applyMatrix4(head.matrixWorld));
      if (!l.ready || l.p[0].distanceTo(restW[0]) > 6 * s) {
        l.p = restW.map((v) => v.clone());
        l.prev = restW.map((v) => v.clone());
        l.ready = true;
      }
      for (let st = 0; st < steps; st++) {
        l.p[0].copy(restW[0]);
        l.prev[0].copy(restW[0]);
        for (let k = 1; k <= n; k++) {
          tmp.copy(l.p[k]).sub(l.prev[k]).multiplyScalar(DAMP);
          const vl = tmp.length(), vmax = VMAX * s;
          if (vl > vmax) tmp.multiplyScalar(vmax / vl);
          l.prev[k].copy(l.p[k]);
          l.p[k].add(tmp);
          l.p[k].y -= GRAVITY * s * h * h;
          tmp2.copy(restW[k]).sub(l.p[k]).multiplyScalar(STIFF);
          l.p[k].add(tmp2);
        }
        for (let it = 0; it < 4; it++) {
          for (let k = 1; k <= n; k++) {
            const a = l.p[k - 1], b = l.p[k];
            tmp.copy(b).sub(a);
            const d = tmp.length() || 1e-6;
            const diff = (d - l.len[k - 1] * s) / d;
            if (k === 1) b.addScaledVector(tmp, -diff);
            else { a.addScaledVector(tmp, diff * 0.5); b.addScaledVector(tmp, -diff * 0.5); }
          }
          for (let k = 1; k <= n; k++) {
            for (const col of cw) {
              tmp.copy(l.p[k]).sub(col.c);
              const d = tmp.length();
              const min = col.r + 0.12 * s;
              if (d < min && d > 1e-6) l.p[k].copy(col.c).addScaledVector(tmp, min / d);
            }
          }
        }
      }
      // cada articulación se mantiene dentro de MAXD de su reposo
      for (let k = 1; k <= n; k++) {
        tmp.copy(l.p[k]).sub(restW[k]);
        const dd = tmp.length(), lim = MAXD * s;
        if (dd > lim) l.p[k].copy(restW[k]).addScaledVector(tmp, lim / dd);
      }
      // escribe las transformaciones de los nodos (espacio local de la cabeza)
      for (let k = 0; k < l.nodes.length; k++) {
        const node = l.nodes[k];
        tmp.copy(l.p[k]).applyMatrix4(invM);
        node.position.copy(tmp);
        tmp2.copy(l.p[k + 1]).sub(l.p[k]).normalize().applyQuaternion(invQ);
        node.quaternion.setFromUnitVectors(DOWN, tmp2);
      }
    }
  };
  return { update };
};

export default setDreadPhysics;
