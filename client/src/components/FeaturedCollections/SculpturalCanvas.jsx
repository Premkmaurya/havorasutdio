import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function SculpturalCanvas({ reducedMotion }) {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || !mountRef.current) return;

    const container = mountRef.current;
    let renderer;
    let rafId;

    try {
      const width = container.clientWidth || 220;
      const height = container.clientHeight || 220;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
      camera.position.set(0, 0.6, 4.4);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xf6f1ec, 1.4);
      scene.add(ambient);

      const dirLight = new THREE.DirectionalLight(0xfff5ea, 1.8);
      dirLight.position.set(3, 4, 3);
      scene.add(dirLight);

      const rimLight = new THREE.DirectionalLight(0xb98b88, 0.9);
      rimLight.position.set(-3, -2, 2);
      scene.add(rimLight);

      const group = new THREE.Group();

      // Minimal architectural arch/torus + travertine plinth
      const matCeramic = new THREE.MeshStandardMaterial({
        color: 0xc58159,
        roughness: 0.72,
        metalness: 0.05,
      });
      const matStone = new THREE.MeshStandardMaterial({
        color: 0xd8cfc4,
        roughness: 0.85,
        metalness: 0.02,
      });

      const torusGeo = new THREE.TorusGeometry(0.75, 0.18, 24, 64);
      const torus = new THREE.Mesh(torusGeo, matCeramic);
      torus.rotation.x = Math.PI * 0.18;
      group.add(torus);

      const plinthGeo = new THREE.CylinderGeometry(0.55, 0.62, 0.22, 40);
      const plinth = new THREE.Mesh(plinthGeo, matStone);
      plinth.position.y = -0.95;
      group.add(plinth);

      scene.add(group);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        group.rotation.y = t * 0.28;
        group.position.y = Math.sin(t * 0.9) * 0.06;
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      animate();

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 220;
        const h = container.clientHeight || 220;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (rafId) cancelAnimationFrame(rafId);
        torusGeo.dispose();
        plinthGeo.dispose();
        matCeramic.dispose();
        matStone.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, [reducedMotion]);

  if (reducedMotion || webglFailed) {
    return (
      <div className="fc-3d-fallback" aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="54" r="32" stroke="#B98B88" strokeWidth="1.5" />
          <line x1="28" y1="98" x2="92" y2="98" stroke="#21170F" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} className="fc-3d-mount" aria-hidden="true" />;
}
