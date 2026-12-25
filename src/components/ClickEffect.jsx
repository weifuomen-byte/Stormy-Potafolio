import React, { useState, useEffect } from 'react';
import './ClickEffect.css';

const PARTICLE_COUNT = 14;

export default function ClickEffect() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      const id = Date.now() + Math.random();
      const particles = Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
        const angle = (idx / PARTICLE_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const distance = 28 + Math.random() * 34;
        const size = 3 + Math.random() * 4;
        return {
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance,
          size
        };
      });

      setBursts((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY, particles }]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 700);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div className="sky-click-layer" aria-hidden="true">
      {bursts.map((b) => (
        <div
          key={b.id}
          className="sky-click-burst"
          style={{ left: `${b.x}px`, top: `${b.y}px` }}
        >
          <span className="sky-click-ring" />
          {b.particles.map((p, idx) => (
            <span
              key={idx}
              className="sky-click-particle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--tx': `${p.tx}px`,
                '--ty': `${p.ty}px`
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
