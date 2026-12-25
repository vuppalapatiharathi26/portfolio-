import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { layers } from '../data/resume';

/** Three draggable slabs, one per layer of the stack, with requests travelling between them. */
export default function Stack3D() {
  const mount = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const activeRef = useRef(0);
  activeRef.current = active;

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
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 5.2, 11);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2);
    key.position.set(4, 8, 5);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    const label = (text: string) => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 160;
      const g = c.getContext('2d')!;
      g.fillStyle = '#ecfdf5';
      g.font = '600 82px Sora, system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, 512, 80);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };

    const geo = new THREE.BoxGeometry(4.2, 0.6, 2.8);
    const slabs = layers.map((layer, i) => {
      const mat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.2 });
      const slab = new THREE.Mesh(geo, mat);
      slab.position.y = (1 - i) * 1.55;
      slab.userData.index = i;
      slab.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x34d399 })));
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 0.56),
        new THREE.MeshBasicMaterial({ map: label(layer.name), transparent: true }),
      );
      face.position.z = 1.41;
      slab.add(face);
      group.add(slab);
      return slab;
    });

    const packetGeo = new THREE.SphereGeometry(0.09, 12, 12);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x6ee7b7 });
    const packets = Array.from({ length: 8 }, (_, i) => {
      const p = new THREE.Mesh(packetGeo, packetMat);
      p.userData = { x: (i % 4) * 0.8 - 1.2, z: i < 4 ? 0.7 : -0.7, phase: i / 8 };
      group.add(p);
      return p;
    });

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.setLength(12.2 * Math.max(1, 1.15 / camera.aspect));
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let spin = -0.5;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let visible = true;
    const ray = new THREE.Raycaster();

    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      spin += dx * 0.01;
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      if (moved > 6 || e.type === 'pointercancel') return;
      const r = el.getBoundingClientRect();
      ray.setFromCamera(
        new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
        camera,
      );
      const hit = ray.intersectObjects(slabs, false)[0];
      if (hit) setActive(hit.object.userData.index);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    renderer.setAnimationLoop((time) => {
      if (!visible) return;
      const t = time / 1000;
      if (!dragging && !still) spin += 0.0025;
      group.rotation.y = spin;
      slabs.forEach((s, i) => {
        const on = i === activeRef.current;
        const mat = s.material as THREE.MeshStandardMaterial;
        mat.color.lerp(new THREE.Color(on ? 0x047857 : 0x334155), 0.12);
        const s2 = on ? 1.1 : 1;
        s.scale.lerp(new THREE.Vector3(s2, 1, s2), 0.12);
      });
      packets.forEach((p) => {
        const k = (p.userData.phase + (still ? 0 : t * 0.22)) % 1;
        p.position.set(p.userData.x, Math.sin(k * Math.PI * 2) * 1.55, p.userData.z);
      });
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const layer = layers[active];
  return (
    <div className="stack">
      {!failed && <div ref={mount} className="stack-canvas" aria-hidden="true" />}
      <p className="hint">{failed ? 'Choose a layer to see the skills.' : 'Drag to rotate. Select a layer to see the skills.'}</p>
      <div className="tabs" role="group" aria-label="Stack layers">
        {layers.map((l, i) => (
          <button key={l.id} aria-pressed={i === active} onClick={() => setActive(i)}>
            {l.name}
          </button>
        ))}
      </div>
      <div className="layer-panel" aria-live="polite">
        <p>{layer.note}</p>
        <ul className="chips">
          {layer.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
