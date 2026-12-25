import React from 'react';
import { 
  ExternalLink, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Crown,
  Shield,
  Globe,
  Terminal
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { trajectoryList } from '../data/portfolioData';
import './Trajectory.css';

export default function Trajectory() {
  const navigate = useNavigate();

  return (
    <div className="mono-trajectory-root animate-fade-in">
      <div className="container mono-trajectory-container">
        
        {/* Encabezado Monocromático */}
        <div className="mono-trajectory-header">
          <h1 className="mono-title-extrude">
            TRAYECTORIA
          </h1>
          <p className="mono-lead">
            Los cargos y servidores en los que he participado activamente liderando administración, desarrollo y equipos de staff.
          </p>
        </div>

        {/* Línea de Tiempo Iluminada Monocromática */}
        <div className="mono-timeline-wrapper">
          <div className="mono-timeline-spine"></div>

          <div className="mono-timeline-items">
            {trajectoryList.map((item, index) => {
              const isEven = index % 2 === 0;
              const isOwner = item.role === "Dueño";
              const isSrAdmin = item.role === "Sr-Admin";
              const isAdmin = item.role === "Admin";
              const isOperator = item.role === "Operador";

              return (
                <div 
                  key={item.id} 
                  className={`mono-timeline-row ${isEven ? 'row-left' : 'row-right'}`}
                >
                  <div className="mono-timeline-pin">
                    <div className="mono-pin-core"></div>
                    <div className="mono-pin-halo"></div>
                  </div>

                  <div className="mono-server-card">
                    <div className="mono-server-card-top">
                      {/* Logo del servidor con fondo transparente */}
                      <div className="mono-server-logo-wrap">
                        {item.logoImg ? (
                          <img 
                            src={item.logoImg} 
                            alt={item.name} 
                            className="mono-server-logo-img" 
                          />
                        ) : (
                          <span className="mono-server-logo-txt">{item.logoText}</span>
                        )}
                      </div>

                      {/* Tag de Cargo unificado (mismo fondo translúcido elegante en todos) */}
                      <div className="mono-role-badge-wrap">
                        <span className={`mono-role-badge ${
                          isOwner ? 'badge-owner-tag' : isSrAdmin ? 'badge-sradmin-tag' : 'badge-admin-tag'
                        }`}>
                          {isOwner && (
                            <span className="crown-shimmer-wrap">
                              <Crown size={13} className="mono-badge-crown" />
                            </span>
                          )}
                          {isSrAdmin && <ShieldCheck size={13} className="mono-badge-icon" />}
                          {isAdmin && <Shield size={13} className="mono-badge-icon" />}
                          {isOperator && <Terminal size={13} className="mono-badge-icon" />}
                          <span className="mono-badge-text">{item.role}</span>
                        </span>
                      </div>
                    </div>

                    <div className="mono-server-card-body">
                      <h2 className="mono-server-name">{item.name}</h2>
                      {item.description && (
                        <p className="mono-server-desc">{item.description}</p>
                      )}
                    </div>

                    <div className="mono-server-card-footer">
                      {item.link ? (
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="mono-web-link"
                        >
                          <Globe size={13} />
                          <span>{item.linkText || item.name}</span>
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <div className="mono-server-type-tag">
                          <span>{item.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
