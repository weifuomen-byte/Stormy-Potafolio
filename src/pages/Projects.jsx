import React from 'react';
import { Clock } from 'lucide-react';
import './Projects.css';

export default function Projects() {
  return (
    <div
      className="mono-projects-root animate-fade-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 100px)',
        padding: '2rem'
      }}
    >
      <div
        className="mono-project-card"
        style={{
          maxWidth: '520px',
          width: '100%',
          textAlign: 'center',
          padding: '3.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.1rem'
        }}
      >
        <div
          className="service-icon-box"
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Clock size={26} />
        </div>
        <h1 className="mono-title-extrude" style={{ marginBottom: '0.25rem' }}>
          PRÓXIMAMENTE
        </h1>
        <p className="mono-lead" style={{ marginBottom: 0 }}>
          Estamos preparando la galería de proyectos de Stormy&apos;s Studio.
        </p>
      </div>
    </div>
  );
}
