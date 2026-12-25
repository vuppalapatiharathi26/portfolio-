import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import fallback from '../assets/avatar.jpg';

const hello = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

/** Full-figure anime-style character that waves to each visitor. Built entirely from Three.js shapes. */
export default function Greeter() {
  const mount = useRef<HTMLButtonElement>(null);
  const waveFrom = useRef(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = mount.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    scene.add(new THREE.AmbientLight(0xffffff, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(3, 4, 6);
    scene.add(sun);

    // Three flat tones give the cel-shaded anime look.
    const steps = new THREE.DataTexture(new Uint8Array([150, 210, 255]), 3, 1, THREE.RedFormat);
    steps.needsUpdate = true;
    const toon = (color: number) => new THREE.MeshToonMaterial({ color, gradientMap: steps });
    const flat = (color: number) => new THREE.MeshBasicMaterial({ color });
    const ink = new THREE.MeshBasicMaterial({ color: 0x1b1220, side: THREE.BackSide });
    const skin = toon(0xc98a66);
    const hair = toon(0x1d1a26);
    const cloth = toon(0xebe7dc);
    const pants = toon(0x047857);
    const gold = toon(0xe8b84a);

    type V = [number, number, number];
    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, pos: V, scale: V = [1, 1, 1], outline = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...pos);
      m.scale.set(...scale);
      if (outline) {
        const o = new THREE.Mesh(geo, ink);
        o.scale.setScalar(1 + outline);
        m.add(o);
      }
      parent.add(m);
      return m;
    };
    const ball = (r: number) => new THREE.SphereGeometry(r, 40, 28);
    const capsule = (r: number, len: number) => new THREE.CapsuleGeometry(r, len, 8, 20);

    const girl = new THREE.Group();
    scene.add(girl);

    // Legs and shoes
    [-0.2, 0.2].forEach((x) => {
      add(girl, capsule(0.14, 0.8), pants, [x, -2.3, 0], [1, 1, 1], 0.05);
      add(girl, ball(0.17), toon(0x334155), [x, -2.86, 0.08], [1, 0.6, 1.4], 0.06);
    });

    // Kurta
    const profile = [[0.001, -1.95], [0.62, -1.93], [0.5, -1.45], [0.37, -1.05], [0.46, -0.7], [0.3, -0.56], [0.13, -0.52]].map(
      ([x, y]) => new THREE.Vector2(x, y),
    );
    add(girl, new THREE.LatheGeometry(profile, 40), cloth, [0, 0, 0], [1, 1, 0.68], 0.025);
    add(girl, capsule(0.11, 0.18), skin, [0, -0.52, 0]);
    add(girl, new THREE.TorusGeometry(0.17, 0.012, 8, 40, Math.PI), gold, [0, -0.64, 0.24], [1, 1.2, 1]).rotation.z = Math.PI;

    // Arms: a shoulder pivot and an elbow pivot, so one can wave
    const arm = (side: 1 | -1) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.43, -0.72, 0);
      girl.add(shoulder);
      add(shoulder, capsule(0.125, 0.36), cloth, [0, -0.24, 0], [1, 1, 1], 0.06);
      const elbow = new THREE.Group();
      elbow.position.y = -0.5;
      shoulder.add(elbow);
      add(elbow, capsule(0.085, 0.36), skin, [0, -0.22, 0], [1, 1, 1], 0.08);
      add(elbow, ball(0.12), skin, [0, -0.54, 0], [1, 1.15, 0.6], 0.08);
      return { shoulder, elbow };
    };
    const waving = arm(-1);
    const resting = arm(1);
    resting.shoulder.rotation.z = 0.2;

    // Head
    const head = new THREE.Group();
    head.position.y = 0.05;
    girl.add(head);
    add(head, ball(0.58), skin, [0, 0, 0], [1, 1.02, 0.95], 0.025);

    // Hair: long back, crown, side locks and a middle parting
    add(head, capsule(0.55, 1.05), hair, [0, -0.45, -0.3], [1.22, 1, 0.55], 0.025);
    const crown = add(head, new THREE.SphereGeometry(0.63, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.5), hair, [0, 0.02, -0.02], [1.02, 1.04, 1]);
    crown.rotation.x = -0.72;
    [-1, 1].forEach((s) => {
      add(head, capsule(0.14, 0.95), hair, [s * 0.6, -0.42, -0.02], [1, 1, 0.8], 0.05).rotation.z = s * 0.08;
      add(head, ball(0.3), hair, [s * 0.27, 0.43, 0.32], [1.35, 0.5, 0.8]).rotation.z = -s * 0.5;
      add(head, ball(0.035), gold, [s * 0.56, -0.17, 0.2]);
    });

    // Face
    const eyes: THREE.Group[] = [];
    [-1, 1].forEach((s) => {
      const eye = new THREE.Group();
      eye.position.set(s * 0.21, -0.03, 0.525);
      eye.rotation.y = s * 0.33;
      head.add(eye);
      eyes.push(eye);
      add(eye, ball(0.12), flat(0xffffff), [0, 0, 0], [1, 1.2, 0.3]);
      add(eye, ball(0.088), flat(0x4a2718), [0, -0.01, 0.025], [1, 1.25, 0.3]);
      add(eye, ball(0.05), flat(0x120a08), [0, -0.01, 0.047], [1, 1.3, 0.3]);
      add(eye, ball(0.028), flat(0xffffff), [0.03, 0.05, 0.065]);
      add(eye, new THREE.TorusGeometry(0.125, 0.018, 8, 24, Math.PI * 0.85), flat(0x14101a), [0, 0.035, 0.03]).rotation.z = Math.PI * 0.075;
      add(head, new THREE.TorusGeometry(0.14, 0.014, 8, 24, Math.PI * 0.5), flat(0x241a22), [s * 0.22, 0.07, 0.55]).rotation.z = Math.PI * 0.25;
      add(head, ball(0.07), new THREE.MeshBasicMaterial({ color: 0xe0605f, transparent: true, opacity: 0.45 }), [s * 0.33, -0.2, 0.45], [1.2, 0.6, 0.25]).rotation.y = s * 0.6;
    });
    add(head, ball(0.028), toon(0xb87655), [0, -0.15, 0.565]);
    add(head, new THREE.TorusGeometry(0.09, 0.018, 8, 24, Math.PI * 0.8), flat(0x8c2f39), [0, -0.23, 0.53]).rotation.z = Math.PI * 1.1;

    // Floor ring
    add(scene, new THREE.TorusGeometry(0.95, 0.025, 8, 64), flat(0x34d399), [0, -2.98, 0]).rotation.x = Math.PI / 2;

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.set(0, -0.9, 8.6 * Math.max(1, 0.62 / camera.aspect));
      camera.lookAt(0, -1.1, 0);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lookX = 0;
    const look = (e: PointerEvent) => (lookX = (e.clientX / innerWidth - 0.5) * 0.6);
    addEventListener('pointermove', look, { passive: true });
    waveFrom.current = performance.now();

    renderer.setAnimationLoop((now) => {
      const t = now / 1000;
      const since = (now - waveFrom.current) / 1000;
      // Wave for five seconds, then lower the hand. A tap starts it again.
      const up = still ? 1 : THREE.MathUtils.smoothstep(since, 0, 0.6) * (1 - THREE.MathUtils.smoothstep(since, 5, 5.8));
      waving.shoulder.rotation.z = -0.2 - up * 1.35;
      waving.elbow.rotation.z = -up * (1.3 + (still ? 0 : Math.sin(t * 9) * 0.35));
      if (!still) {
        girl.position.y = Math.sin(t * 1.8) * 0.025;
        girl.rotation.y += (lookX - girl.rotation.y) * 0.05;
        head.rotation.z = Math.sin(t * 1.1) * 0.035 + up * 0.07;
        const blink = t % 3.6 < 0.13 ? 0.1 : 1;
        eyes.forEach((e) => (e.scale.y = blink));
      }
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      removeEventListener('pointermove', look);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="greeter">
      <p className="bubble">
        <b>{hello()}!</b> I'm Harathi. Welcome to my portfolio.
      </p>
      {failed ? (
        <img className="avatar" src={fallback} alt="Harathi" />
      ) : (
        <button ref={mount} className="figure" aria-label="Animated character of Harathi. Select to wave again." onClick={() => (waveFrom.current = performance.now())} />
      )}
    </div>
  );
}
