import React, { useEffect, useRef } from 'react';
import * as skinview3d from 'skinview3d';
import * as THREE from 'three';
import './SkinViewer.css';

export default function SkinViewer({ skinUrl = '/skin.png', width = 520, height = 640 }) {
  const canvasRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    let viewer;
    let animFrameId = null;
    const mouse = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    try {
      // 4K Ultra HD pixelRatio
      const pr = typeof window !== 'undefined' ? Math.max(window.devicePixelRatio || 1, 3) : 3;

      viewer = new skinview3d.SkinViewer({
        canvas: canvasRef.current,
        width: width,
        height: height,
        skin: skinUrl,
        pixelRatio: pr,
        enableControls: false
      });

      viewerRef.current = viewer;

      // Iluminación de estudio 4K estilo Cinema 4D
      viewer.fov = 52;
      viewer.zoom = 1.15;
      viewer.globalLight.intensity = 1.9;
      viewer.cameraLight.intensity = 1.6;

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
      keyLight.position.set(18, 28, 26);
      viewer.scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
      rimLight.position.set(-22, 16, -18);
      viewer.scene.add(rimLight);

      viewer.camera.position.set(0, 2, 44);
      viewer.camera.lookAt(0, 0, 0);
      viewer.autoRotate = false;
    } catch (err) {
      console.error('Error inicializando SkinViewer:', err);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }

    let startTime = null;
    const TOTAL_CYCLE = 8.0;

    // 0s - 4.0s: 1) Saludo (mano hacia adelante)
    // 4.0s - 8.0s: 2) Pensamiento (mano en la boca)
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const tCycle = elapsed % TOTAL_CYCLE;

      const skin = viewer?.playerObject?.skin;
      const player = viewer?.playerObject;

      if (skin && player) {
        const groundY = -5.5;
        const headFollowY = mouse.x * 0.45;
        const headFollowX = mouse.y * 0.22;

        player.rotation.x = 0;
        player.rotation.z = 0;
        player.position.x = 0;
        skin.leftArm.rotation.set(0, 0, 0);
        skin.rightArm.rotation.set(0, 0, 0);
        skin.leftLeg.rotation.set(0, 0, 0);
        skin.rightLeg.rotation.set(0, 0, 0);

        if (tCycle < 4.0) {
          // 1) SALUDO
          const t = tCycle;
          player.position.y = groundY + Math.abs(Math.sin(t * 3.8)) * 0.3;
          player.rotation.y = headFollowY * 0.35 + Math.sin(t * 2) * 0.05;

          skin.leftArm.rotation.x = -0.15 + Math.sin(t * 3.2) * 0.08;
          skin.leftArm.rotation.z = 0.14;

          skin.rightArm.rotation.x = -2.45;
          skin.rightArm.rotation.y = -0.3;
          skin.rightArm.rotation.z = -0.35 + Math.sin(t * 8.5) * 0.3;

          skin.leftLeg.rotation.z = 0.05;
          skin.rightLeg.rotation.z = -0.05;

          skin.head.rotation.y = headFollowY;
          skin.head.rotation.x = headFollowX - 0.05;
        } else {
          // 2) PENSAMIENTO
          const t = tCycle - 4.0;
          player.position.y = groundY + Math.sin(t * 2.0) * 0.15;
          player.rotation.y = headFollowY * 0.25 - 0.1;

          skin.leftArm.rotation.x = -0.1;
          skin.leftArm.rotation.z = 0.1;

          skin.rightArm.rotation.x = -1.65;
          skin.rightArm.rotation.y = -0.55;
          skin.rightArm.rotation.z = 0.45;

          skin.head.rotation.y = headFollowY * 0.6 - 0.12;
          skin.head.rotation.x = headFollowX * 0.5 + 0.14 + Math.sin(t * 2.2) * 0.04;
          skin.head.rotation.z = 0.08;
        }
      }

      animFrameId = requestAnimationFrame(animate);
    };

    animFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (viewer) viewer.dispose();
      viewerRef.current = null;
    };
  }, [skinUrl, width, height]);

  return (
    <div className="stevan-skin-container">
      <div className="character-glow-aura" />
      <div className="stevan-skin-viewport">
        <canvas ref={canvasRef} className="stevan-skin-canvas" />
      </div>
    </div>
  );
}
