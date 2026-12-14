"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * 1. Hero 3D Showreel Miniature:
 * Recreates Create®'s signature showreel visual (frosted glass pane, teal disc,
 * neon chartreuse sphere with stems) as a live pointer-reactive Three.js scene.
 */
export function HeroShowreel3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 226;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(4, 5, 6);
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(0xec745c, 2.5, 12);
    rimLight.position.set(-3, -2, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // Glossy teal media disc
    const discGeo = new THREE.CylinderGeometry(1.08, 1.08, 0.24, 48);
    const discMat = new THREE.MeshPhysicalMaterial({
      color: 0x62b9c4,
      roughness: 0.18,
      metalness: 0.12,
      clearcoat: 0.8,
    });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = Math.PI / 2;
    disc.position.set(0.35, -0.1, -0.2);
    group.add(disc);

    // Frosted translucent glass card
    const glassGeo = new THREE.BoxGeometry(2.1, 1.25, 0.08);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6eef2,
      transparent: true,
      opacity: 0.42,
      roughness: 0.12,
      metalness: 0.05,
    });
    const glassCard = new THREE.Mesh(glassGeo, glassMat);
    glassCard.position.set(0.55, 0.22, 0.35);
    group.add(glassCard);

    // Soft muted chartreuse sphere
    const orbGeo = new THREE.SphereGeometry(0.46, 36, 36);
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0xd4df6a,
      roughness: 0.35,
      metalness: 0.05,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.set(-0.85, -0.18, 0.52);
    group.add(orb);

    const miniOrbGeo = new THREE.SphereGeometry(0.11, 24, 24);
    const miniOrb1 = new THREE.Mesh(miniOrbGeo, orbMat);
    miniOrb1.position.set(-0.08, 0.92, 0.55);
    group.add(miniOrb1);

    const miniOrb2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 20, 20),
      orbMat
    );
    miniOrb2.position.set(-0.35, 0.55, 0.72);
    group.add(miniOrb2);

    // Thin curved coral accent ring
    const ringGeo = new THREE.TorusGeometry(1.42, 0.016, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xec745c,
      transparent: true,
      opacity: 0.55,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.set(0.6, 0.3, 0.1);
    group.add(ring);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId = 0;
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { rootMargin: "160px" }
    );
    visibilityObserver.observe(container);
    const startMs = performance.now();

    function animate() {
      if (!isVisible) { rafId = requestAnimationFrame(animate); return; }
      const t = (performance.now() - startMs) * 0.001;
      group.rotation.y += (pointer.x * 0.32 + Math.sin(t * 0.7) * 0.16 - group.rotation.y) * 0.06;
      group.rotation.x += (-pointer.y * 0.22 + Math.cos(t * 0.5) * 0.08 - group.rotation.x) * 0.06;
      orb.position.y = -0.18 + Math.sin(t * 1.4) * 0.09;
      miniOrb1.position.y = 0.92 + Math.cos(t * 1.6) * 0.07;
      ring.rotation.z = t * 0.25;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 226;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      visibilityObserver.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} />;
}

/**
 * 2. Hero Ambient Spatial Wireframe & Particles:
 * Lightweight subtle Three.js orbital geometry framing the Hero editorial portrait.
 */
export function HeroAmbientPrismCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const icoGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xec745c,
      transparent: true,
      opacity: 0.14,
    });
    const prism = new THREE.LineSegments(wireGeo, wireMat);
    scene.add(prism);

    const ringGeo = new THREE.TorusGeometry(3.4, 0.008, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.22,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = 1.1;
    scene.add(ring);

    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.032,
      transparent: true,
      opacity: 0.35,
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId = 0;
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { rootMargin: "160px" }
    );
    visibilityObserver.observe(container);
    const startMs = performance.now();

    function animate() {
      if (!isVisible) { rafId = requestAnimationFrame(animate); return; }
      const t = (performance.now() - startMs) * 0.001;
      prism.rotation.y = t * 0.08 + pointer.x * 0.25;
      prism.rotation.x = t * 0.05 - pointer.y * 0.18;
      ring.rotation.z = t * 0.12;
      particles.rotation.y = -t * 0.025;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      visibilityObserver.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} />;
}

/**
 * 3. Sticky Introduction Floating Glass/Chrome Water Bubbles 3D Field:
 * Replaces static MP4 bubble backdrop with live interactive WebGL spheres on crisp white.
 */
export function IntroBubbles3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const l1 = new THREE.DirectionalLight(0xffffff, 2.8);
    l1.position.set(5, 8, 6);
    scene.add(l1);

    const l2 = new THREE.DirectionalLight(0x141414, 1.8);
    l2.position.set(-5, -4, 3);
    scene.add(l2);

    scene.add(new THREE.AmbientLight(0xd8dde4, 1.1));

    interface BubbleSpec {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      speed: number;
      amp: number;
    }

    const bubbles: BubbleSpec[] = [];
    const accentMaterials: THREE.MeshPhysicalMaterial[] = [];
    const sphereGeo = new THREE.SphereGeometry(1, 32, 32);

    for (let i = 0; i < 24; i++) {
      const isAccent = i % 5 === 0;
      const mat = new THREE.MeshPhysicalMaterial({
        color: isAccent ? 0xec745c : 0x26282b,
        transparent: true,
        opacity: isAccent ? 0.16 : 0.12 + (i % 3) * 0.05,
        roughness: 0.06,
        metalness: 0.72,
        clearcoat: 1.0,
      });
      if (isAccent) accentMaterials.push(mat);
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const radius = 0.14 + Math.random() * 0.45;
      mesh.scale.setScalar(radius);
      const bx = (Math.random() - 0.5) * 12;
      const by = (Math.random() - 0.5) * 8;
      mesh.position.set(bx, by, (Math.random() - 0.5) * 4);
      scene.add(mesh);
      bubbles.push({
        mesh,
        baseX: bx,
        baseY: by,
        speed: 0.4 + Math.random() * 0.8,
        amp: 0.3 + Math.random() * 0.5,
      });
    }

    const pointer = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 1.4;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 1.0;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId = 0;
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { rootMargin: "160px" }
    );
    visibilityObserver.observe(container);
    const startMs = performance.now();

    function animate() {
      if (!isVisible) { rafId = requestAnimationFrame(animate); return; }
      const t = (performance.now() - startMs) * 0.001;
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.mesh.position.y = b.baseY + Math.sin(t * b.speed + i) * b.amp - pointer.y * 0.35;
        b.mesh.position.x = b.baseX + Math.cos(t * b.speed * 0.7 + i) * (b.amp * 0.6) + pointer.x * 0.4;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      visibilityObserver.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} />;
}

/**
 * 4. Playground Interactive Field Canvas (Avora Experimental Laboratory):
 * Smooth glowing sine-wave ribbons reacting dynamically to cursor perturbation.
 */
export function PlaygroundWaveCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio, 1.5));
    let height = (canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio, 1.5));

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      pointer.x = (e.clientX - rect.left) * dpr;
      pointer.y = (e.clientY - rect.top) * dpr;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const onResize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    let rafId = 0;
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { rootMargin: "160px" }
    );
    visibilityObserver.observe(canvas);

    function draw() {
      if (!isVisible) { rafId = requestAnimationFrame(draw); return; }
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      t += 0.018;

      const lines = 16;
      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        const ratio = l / lines;
        ctx.strokeStyle =
          l % 4 === 0
            ? `rgba(236, 116, 92, ${0.38 - ratio * 0.14})`
            : l % 2 === 0
              ? `rgba(72, 188, 224, ${0.32 - ratio * 0.12})`
              : `rgba(176, 148, 236, ${0.24 - ratio * 0.08})`;
        ctx.lineWidth = 1.6;

        for (let x = 0; x <= width; x += 14) {
          const baseY = height * (0.24 + ratio * 0.52);
          let wave =
            Math.sin(x * 0.0045 + t + l * 0.38) * 34 +
            Math.cos(x * 0.008 - t * 0.7 + l) * 16;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = baseY - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 280) {
              wave += ((280 - dist) / 280) * Math.sin(dist * 0.04 - t * 4) * 58;
            }
          }

          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      rafId = requestAnimationFrame(draw);
    }
    rafId = requestAnimationFrame(draw);

    return () => {
      visibilityObserver.disconnect();
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={`w-full h-full block ${className}`} />;
}

/**
 * 5. Book a Call White 3D Spheres on Stems Canvas:
 * Recreates Create®'s calm matte-white organic 3D spheres floating inside the CTA portal.
 */
export function BookCallSpheres3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 8);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xd1d5db, 1.2);
    fill.position.set(-6, -3, 4);
    scene.add(fill);

    scene.add(new THREE.AmbientLight(0xf3f4f6, 1.1));

    const mat = new THREE.MeshStandardMaterial({
      color: 0xf8f9fa,
      roughness: 0.35,
      metalness: 0.05,
    });
    const stemMat = new THREE.LineBasicMaterial({
      color: 0xd1d5db,
      transparent: true,
      opacity: 0.6,
    });

    interface OrbNode {
      mesh: THREE.Mesh;
      base: THREE.Vector3;
      phase: number;
    }

    const nodes: OrbNode[] = [];
    const coords = [
      [-4.2, 2.1, -1.2, 0.85],
      [-2.1, -1.6, 0.5, 0.65],
      [-0.4, 1.9, -0.4, 0.52],
      [1.8, 1.4, 0.8, 0.92],
      [3.6, -0.8, -0.8, 0.74],
      [4.5, 2.0, -1.5, 0.58],
      [-3.1, 0.2, 1.0, 0.42],
      [0.6, -2.2, 0.2, 0.82],
    ];

    coords.forEach(([x, y, z, r], idx) => {
      const geo = new THREE.SphereGeometry(r, 32, 32);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      nodes.push({ mesh, base: new THREE.Vector3(x, y, z), phase: idx * 0.9 });

      const stemGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, -5, -2),
        new THREE.Vector3(x, y, z),
      ]);
      const line = new THREE.Line(stemGeo, stemMat);
      scene.add(line);
    });

    let rafId = 0;
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { rootMargin: "160px" }
    );
    visibilityObserver.observe(container);
    const startMs = performance.now();

    function animate() {
      if (!isVisible) { rafId = requestAnimationFrame(animate); return; }
      const t = (performance.now() - startMs) * 0.001;
      nodes.forEach((n) => {
        n.mesh.position.y = n.base.y + Math.sin(t * 0.9 + n.phase) * 0.22;
        n.mesh.position.x = n.base.x + Math.cos(t * 0.6 + n.phase) * 0.14;
      });
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      visibilityObserver.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} />;
}
