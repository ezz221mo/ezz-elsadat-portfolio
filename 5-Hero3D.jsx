import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Floating 3D shapes in the site's green and orange tones. Falls back to nothing if WebGL is missing.
export default function Hero3D() {
  const mount = useRef(null);
  useEffect(() => {
    const el = mount.current;
    if (location.search.includes("nogl")) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;

    const group = new THREE.Group();
    scene.add(group);
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.5, 0.45, 160, 20),
      new THREE.MeshStandardMaterial({ color: 0x2f6b4a, metalness: 0.55, roughness: 0.28 })
    );
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.7, 1),
      new THREE.MeshBasicMaterial({ color: 0xc8742a, wireframe: true, transparent: true, opacity: 0.35 })
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.03, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x8fbf9f, transparent: true, opacity: 0.6 })
    );
    ring.rotation.x = 1.2;
    group.add(knot, wire, ring);

    const N = 260, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const r = 4 + Math.random() * 5, a = Math.random() * 6.283, b = Math.random() * 3.14; pos[i * 3] = r * Math.sin(b) * Math.cos(a); pos[i * 3 + 1] = r * Math.cos(b); pos[i * 3 + 2] = r * Math.sin(b) * Math.sin(a) - 2; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xf0b37a, size: 0.05, transparent: true, opacity: 0.8 }));
    scene.add(pts);

    scene.add(new THREE.AmbientLight(0xf3efe6, 0.6));
    const l1 = new THREE.PointLight(0xe0903f, 90, 40); l1.position.set(5, 4, 6); scene.add(l1);
    const l2 = new THREE.PointLight(0x4a8a63, 70, 40); l2.position.set(-6, -3, 5); scene.add(l2);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight || 1;
      renderer.setSize(w, h); camera.aspect = w / h;
      camera.position.z = w < 700 ? 12 : 9;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);
    let mx = 0, my = 0;
    const move = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener("pointermove", move);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, t = 0;
    const loop = () => {
      t += 0.01;
      if (!reduce) {
        knot.rotation.x = t * 0.7; knot.rotation.y = t * 0.9;
        wire.rotation.y = -t * 0.35; wire.rotation.x = t * 0.2;
        ring.rotation.z = t * 0.5; pts.rotation.y = t * 0.08;
        group.position.y = Math.sin(t * 2) * 0.15;
      }
      group.rotation.y += (mx * 0.5 - group.rotation.y) * 0.04;
      group.rotation.x += (my * 0.3 - group.rotation.x) * 0.04;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);
  return <div ref={mount} className="absolute inset-0 -z-0 opacity-60" aria-hidden="true" />;
}
