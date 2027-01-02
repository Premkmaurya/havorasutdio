import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Restrained 3D architectural sculpture — stacked matte stone plinth,
 * dark smoked walnut column, and subtle dusty-rose-lit sphere.
 * Lazily mounted only when visible and skipped for reduced-motion or no WebGL.
 */
export default function SculpturalObject3D({ reducedMotion = false }) {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (reducedMotion || !mountRef.current) return;

    const container = mountRef.current;
    let renderer;
    let rafId = null;
    let isVisible = true;
    const targetRot = { x: 0.08, y: 0.45 };

    const geometries = [];
    const materials = [];

    try {
      const width = container.clientWidth || 88;
      const height = container.clientHeight || 88;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 50);
      camera.position.set(0, 0.35, 4.1);
      camera.lookAt(0, -0.05, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Soft studio lighting
      scene.add(new THREE.AmbientLight(0xf6f5f2, 1.45));

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
      keyLight.position.set(2.8, 3.6, 3.2);
      scene.add(keyLight);

      const roseRim = new THREE.DirectionalLight(0xb98b88, 0.85);
      roseRim.position.set(-3.2, 0.5, -2.0);
      scene.add(roseRim);

      const group = new THREE.Group();

      // Matte travertine base slab
      const baseGeo = new THREE.BoxGeometry(1.18, 0.24, 0.78);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0xe3ddd4,
        roughness: 0.88,
        metalness: 0.02,
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.set(0, -0.58, 0);
      group.add(baseMesh);
      geometries.push(baseGeo);
      materials.push(baseMat);

      // Smoked walnut cylindrical leg offset like sculptural joinery
      const colGeo = new THREE.CylinderGeometry(0.18, 0.21, 0.76, 32);
      const colMat = new THREE.MeshStandardMaterial({
        color: 0x26211e,
        roughness: 0.68,
        metalness: 0.06,
      });
      const colMesh = new THREE.Mesh(colGeo, colMat);
      colMesh.position.set(-0.22, -0.08, 0.06);
      group.add(colMesh);
      geometries.push(colGeo);
      materials.push(colMat);

      // Minimal architectural arch/capsule resting off-axis
      const capGeo = new THREE.SphereGeometry(0.28, 32, 24);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0xcab2ae,
        roughness: 0.74,
        metalness: 0.04,
      });
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.set(0.24, 0.16, -0.06);
      group.add(capMesh);
      geometries.push(capGeo);
      materials.push(capMat);

      // Thin cantilevered slab capping the cylinder
      const topGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.08, 40);
      const topMesh = new THREE.Mesh(topGeo, baseMat);
      topMesh.position.set(-0.08, 0.34, 0.04);
      group.add(topMesh);
      geometries.push(topGeo);

      scene.add(group);

      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(window.innerWidth, 1);
        const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(window.innerHeight, 1);
        targetRot.y = 0.45 + nx * 0.85;
        targetRot.x = 0.08 + ny * 0.4;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const io = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const clock = new THREE.Clock();
      const renderLoop = () => {
        rafId = requestAnimationFrame(renderLoop);
        if (!isVisible) return;
        const t = clock.getElapsedTime();
        group.rotation.y += (targetRot.y + t * 0.18 - group.rotation.y) * 0.045;
        group.rotation.x += (targetRot.x - group.rotation.x) * 0.045;
        group.position.y = Math.sin(t * 0.85) * 0.035;
        renderer.render(scene, camera);
      };
      renderLoop();

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 88;
        const h = container.clientHeight || 88;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        io.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer.dispose();
      };
    } catch {
      setFallback(true);
    }
  }, [reducedMotion]);

  if (reducedMotion || fallback) {
    return (
      <div className="ff-3d-fallback" aria-hidden="true">
        <svg viewBox="0 0 88 88" fill="none">
          <rect x="16" y="58" width="56" height="10" fill="#E3DDD4" />
          <rect x="24" y="28" width="14" height="30" fill="#26211E" />
          <circle cx="56" cy="44" r="11" fill="#CAB2AE" />
          <line x1="16" y1="28" x2="54" y2="28" stroke="#111111" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} className="ff-3d-mount" aria-hidden="true" />;
}
