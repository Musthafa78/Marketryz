"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const LABELS = ["AI systems", "Cloud infrastructure", "Software engineering", "Data intelligence", "Digital transformation"];
const COLORS = [0x7c3aed, 0x06b6d4, 0x2563eb, 0x0ea5e9, 0x4f46e5];

export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLSpanElement | null)[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = host.current!; let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); el.prepend(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 100); cam.position.set(0, 0.4, 13);
    const world = new THREE.Group(); scene.add(world);
    const line = (pts: THREE.Vector3[], color: number, opacity: number) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
    const ball = (r: number, color: number) => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32), new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.2 }));

    /* core */
    const shell = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.35, 1)), new THREE.LineBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.35 }));
    const core = ball(0.62, 0x1d4ed8); world.add(shell, core);
    /* three orbit loops, echoing the emblem */
    [0, 1, 2].forEach((i) => { const c = new THREE.EllipseCurve(0, 0, 3.5, 1.25, 0, Math.PI * 2); const l = line(c.getPoints(120).map((p) => new THREE.Vector3(p.x, p.y, 0)), 0x06b6d4, 0.45); l.rotation.z = (i * Math.PI) / 3; l.rotation.x = 0.35; world.add(l); });
    /* five capability nodes */
    const nodes = LABELS.map((_, i) => { const a = (i / 5) * Math.PI * 2 + 0.3; const p = new THREE.Vector3(Math.cos(a) * 3.3, Math.sin(a) * 2.6, Math.sin(a * 2) * 0.9); const m = ball(0.24, COLORS[i]); m.position.copy(p); world.add(m, line([new THREE.Vector3(), p], COLORS[i], 0.4)); return m; });
    nodes.forEach((n, i) => world.add(line([n.position, nodes[(i + 1) % 5].position], 0x94a3b8, 0.3)));
    /* data pulses */
    const pulses = nodes.map((n, i) => { const m = ball(0.07, COLORS[i]); world.add(m); return m; });
    /* ambient network */
    const pts: THREE.Vector3[] = []; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) pts.push(new THREE.Vector3((rnd() - 0.5) * 11, (rnd() - 0.5) * 9, (rnd() - 0.5) * 5 - 1.5));
    const seg: THREE.Vector3[] = []; pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 1.7) seg.push(a, b); }));
    world.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg), new THREE.LineBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.1 })));
    world.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), new THREE.PointsMaterial({ color: 0x2563eb, size: 0.06, transparent: true, opacity: 0.45 })));
    scene.add(new THREE.AmbientLight(0xffffff, 1.6)); const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(3, 5, 6); scene.add(d);

    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.position.z = w / h < 1 ? 13 / (w / h) : 13; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    let mx = 0, my = 0, raf = 0, visible = true;
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5; };
    el.addEventListener("pointermove", move);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const v = new THREE.Vector3();
    let last = 0, slow = 0, lite = still;
    const frame = (ms: number) => {
      if (!lite && ms - last < 32) { raf = requestAnimationFrame(frame); return; } /* cap at 30 fps */
      last = ms; const started = performance.now();
      const t = still ? 0 : ms / 1000;
      world.rotation.y += (Math.sin(t * 0.18) * 0.35 + mx * 0.5 - world.rotation.y) * 0.04;
      world.rotation.x += (my * 0.3 - world.rotation.x) * 0.04;
      shell.rotation.set(t * 0.12, t * 0.2, 0);
      pulses.forEach((p, i) => p.position.copy(nodes[i].position).multiplyScalar((t * 0.28 + i * 0.2) % 1));
      renderer.render(scene, cam);
      nodes.forEach((n, i) => { const tag = tags.current[i]; if (!tag) return; n.getWorldPosition(v).project(cam); const half = tag.offsetWidth / 2 + 4; const x = Math.max(half, Math.min(el.clientWidth - half, ((v.x + 1) / 2) * el.clientWidth)); tag.style.transform = `translate(-50%, 0) translate(${x}px, ${((1 - v.y) / 2) * el.clientHeight + 14}px)`; tag.style.opacity = "1"; });
      /* On hardware that cannot keep up, hold a still frame instead of blocking the page. */
      if (performance.now() - started > 40 && ++slow >= 3) lite = true;
      if (visible && !lite) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); }); io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); el.removeEventListener("pointermove", move); scene.traverse((o: any) => { o.geometry?.dispose(); o.material?.dispose(); }); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div ref={host} role="img" aria-label="Network connecting AI systems, cloud infrastructure, software engineering, data intelligence and digital transformation" className="relative h-[420px] w-full overflow-hidden sm:h-[540px]">
    {failed ? <ul className="grid h-full content-center gap-3">{LABELS.map((l) => <li key={l} className="panel px-4 py-3 text-sm font-semibold">{l}</li>)}</ul>
      : LABELS.map((l, i) => <span key={l} aria-hidden ref={(e) => { tags.current[i] = e; }} className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-md border border-white bg-white/75 px-2.5 py-1 text-[11px] font-semibold opacity-0 shadow-md backdrop-blur sm:text-xs">{l}</span>)}
  </div>;
}
