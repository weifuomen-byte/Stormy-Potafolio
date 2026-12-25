import React, { useState } from 'react';
import { 
  X, 
  Terminal, 
  Code2, 
  Globe, 
  Layers, 
  ShoppingCart, 
  Server, 
  Zap, 
  Hammer, 
  Bot, 
  Puzzle, 
  Laptop, 
  FileCode, 
  SlidersHorizontal, 
  Cpu, 
  Database, 
  Feather, 
  Settings,
  Compass,
  Wrench,
  Users,
  ShieldCheck,
  UserCheck,
  ArrowUpRight
} from 'lucide-react';
import SkinViewer from '../components/SkinViewer';
import './About.css';

export default function About() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Servicios que ofrecemos en Stormy's Studio
  const studioServices = [
    {
      icon: <Bot size={18} strokeWidth={1.8} />,
      title: "Desarrollo de Bots de Discord",
      desc: "Hago bots de Discord personalizados como los quieras: sistemas de tickets, moderación, roles por botones, logs de sanciones, bienvenida e integración directa con tu servidor."
    },
    {
      icon: <Hammer size={18} strokeWidth={1.8} />,
      title: "Construcciones & Builds (Builder Semi-Profesional)",
      desc: "Soy builder semi-profesional: hago builds de BoxPvP, Lobby, FullPvP, Survival, Gens y de todo. Pídeme cómo quieres que sea y te lo hacemos a medida."
    },
    {
      icon: <Puzzle size={18} strokeWidth={1.8} />,
      title: "Plugins de Minecraft",
      desc: "Hago plugins custom para tu network o servidor: PvP Practice, Core con todo incluido, clanes, economía, eventos y lo que necesites totalmente desde cero."
    },
    {
      icon: <Settings size={18} strokeWidth={1.8} />,
      title: "Configuraciones de Modalidades",
      desc: "Hago configs enteras con plugins custom nuestros o existentes: optimización completa Paper/Velocity, DeluxeMenus, LuckPerms, economía balanceada y puesta a punto."
    },
    {
      icon: <Users size={18} strokeWidth={1.8} />,
      title: "Staff Management & Asesoría",
      desc: "Estructuro equipos de staff profesionales: diseño de jerarquías, protocolos de moderación, entrevistas y capacitación para mantener comunidades organizadas y seguras."
    },
    {
      icon: <Server size={18} strokeWidth={1.8} />,
      title: "Infraestructura VPS & Pterodactyl",
      desc: "Montaje, optimización y securización de servidores VPS en Linux (Ubuntu/Debian), instalación del panel Pterodactyl, Wings, bases de datos y protección anti-DDoS."
    },
    {
      icon: <ShoppingCart size={18} strokeWidth={1.8} />,
      title: "Tebex Templates",
      desc: "Diseño y maquetación de plantillas personalizadas para tiendas Tebex: categorías ordenadas, diseño moderno adaptado a la estética de tu network y soporte móvil."
    },
    {
      icon: <Laptop size={18} strokeWidth={1.8} />,
      title: "Portafolios & Webs a Medida",
      desc: "Creación de portafolios interactivos, landings para networks y webs modernas con reproductor integrado, animaciones fluidas y diseño responsive."
    }
  ];

  // Habilidades con explicación técnica
  const skillsList = [
    {
      id: "staff-manager",
      icon: <Users size={18} strokeWidth={1.8} />,
      title: "Staff Manager",
      shortDesc: "Gestión de personal, organización de equipos y resolución.",
      fullDetails: "Cuento con más de 2 años de experiencia como Staff Manager liderando comunidades y networks de Minecraft. Me encargo de la creación de normativas oficiales, reclutamiento y entrevistas de moderadores, capacitación en protocolos de sanciones y resolución de conflictos internos y externos.",
      techLogos: [
        { name: "Liderazgo", icon: <UserCheck size={13} strokeWidth={2} /> },
        { name: "Gestión Staff", icon: <Users size={13} strokeWidth={2} /> },
        { name: "Moderación", icon: <ShieldCheck size={13} strokeWidth={2} /> },
        { name: "Resolución", icon: <Settings size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "builds",
      icon: <Hammer size={18} strokeWidth={1.8} />,
      title: "Builds & Construcción",
      shortDesc: "Builder semi-profesional para cualquier tipo de modalidad.",
      fullDetails: "Soy builder semi-profesional. Construyo mapas temáticos, lobbies de bienvenida, arenas BoxPvP, zonas de Farmeo/Gens, arenas FullPvP, spawns de Survival y estructuras personalizadas. Dominio de WorldEdit, FastAsyncWorldEdit y VoxelSniper para construcciones rápidas y de calidad.",
      techLogos: [
        { name: "WorldEdit", icon: <Hammer size={13} strokeWidth={2} /> },
        { name: "FAWE", icon: <Zap size={13} strokeWidth={2} /> },
        { name: "VoxelSniper", icon: <Compass size={13} strokeWidth={2} /> },
        { name: "BoxPvP / Lobbies", icon: <Layers size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "plugins",
      icon: <Puzzle size={18} strokeWidth={1.8} />,
      title: "Plugins de Minecraft",
      shortDesc: "Plugins customizados desde cero en Java para Spigot/Paper.",
      fullDetails: "Desarrollo plugins custom para Spigot, Paper y Velocity en Java. Creo sistemas de clanes con bases de datos SQL, cores completos de practice pvp, sistemas de recompensas, economía y mecánicas exclusivas con rendimiento optimizado para cero lag.",
      techLogos: [
        { name: "PaperMC", icon: <Feather size={13} strokeWidth={2} /> },
        { name: "Spigot", icon: <Cpu size={13} strokeWidth={2} /> },
        { name: "Java 17/21", icon: <Code2 size={13} strokeWidth={2} /> },
        { name: "MySQL / SQLite", icon: <Database size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "configs",
      icon: <Settings size={18} strokeWidth={1.8} />,
      title: "Configuraciones",
      shortDesc: "Modalidades completas puestas a punto con plugins custom.",
      fullDetails: "Realizo configuraciones completas de modalidades desde cero o sobre setups existentes. Configuración avanzada de permisos con LuckPerms, menús dinámicos interactivos con DeluxeMenus, optimización de tick rates en paper-world.yml, balanceo económico y configuración de rangos y tiendas.",
      techLogos: [
        { name: "LuckPerms", icon: <ShieldCheck size={13} strokeWidth={2} /> },
        { name: "DeluxeMenus", icon: <Layers size={13} strokeWidth={2} /> },
        { name: "Optimización", icon: <Zap size={13} strokeWidth={2} /> },
        { name: "Velocity / Bungee", icon: <Server size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "bots",
      icon: <Bot size={18} strokeWidth={1.8} />,
      title: "Bots de Discord",
      shortDesc: "Bots personalizados en JavaScript y Node.js con Discord.js v14.",
      fullDetails: "Hago bots de Discord totalmente personalizados adaptados a las necesidades de tu servidor: sistemas de tickets interactivos con botones y modales, paneles de verificación anti-raid, sincronización de rangos de Minecraft con Discord y logs detallados.",
      techLogos: [
        { name: "Discord.js v14", icon: <Bot size={13} strokeWidth={2} /> },
        { name: "Node.js", icon: <Server size={13} strokeWidth={2} /> },
        { name: "Slash Commands", icon: <Terminal size={13} strokeWidth={2} /> },
        { name: "Webhooks", icon: <Globe size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "python",
      icon: <Terminal size={18} strokeWidth={1.8} />,
      title: "Python",
      shortDesc: "Automatizaciones, scripting y desarrollo de herramientas.",
      fullDetails: "Uso Python para programar scripts de automatización, herramientas de gestión interna para servidores, análisis de datos, bots automáticos y procesamiento por lotes. Código estructurado, eficiente y preparado para ejecutarse en entornos Linux y Windows.",
      techLogos: [
        { name: "Python 3", icon: <Terminal size={13} strokeWidth={2} /> },
        { name: "Scripting", icon: <Code2 size={13} strokeWidth={2} /> },
        { name: "Automation", icon: <Cpu size={13} strokeWidth={2} /> },
        { name: "APIs", icon: <Globe size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "javascript",
      icon: <Code2 size={18} strokeWidth={1.8} />,
      title: "JavaScript",
      shortDesc: "Desarrollo frontend interactivo y lógica de bots.",
      fullDetails: "Dominio de JavaScript moderno (ES6+): funciones asíncronas (async/await), manejo del DOM, promesas, llamadas a APIs REST y desarrollo de aplicaciones web interactivas y dinámicas.",
      techLogos: [
        { name: "JavaScript", icon: <Code2 size={13} strokeWidth={2} /> },
        { name: "ES6+", icon: <FileCode size={13} strokeWidth={2} /> },
        { name: "Async/Await", icon: <Zap size={13} strokeWidth={2} /> },
        { name: "REST APIs", icon: <Globe size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "portafolios",
      icon: <Laptop size={18} strokeWidth={1.8} />,
      title: "Portafolios Web",
      shortDesc: "Páginas web profesionales para developers y creadores.",
      fullDetails: "Hago portafolios web completos desde cero con diseño moderno, elegante y minimalista. Incluyo reproductores de música integrados estilo Spotify o con pistas relajantes, animaciones fluidas, formulario de contacto, enlaces a redes sociales y compatibilidad total con ordenadores, tablets y teléfonos móviles.",
      techLogos: [
        { name: "React", icon: <Code2 size={13} strokeWidth={2} /> },
        { name: "HTML5", icon: <Globe size={13} strokeWidth={2} /> },
        { name: "CSS3", icon: <SlidersHorizontal size={13} strokeWidth={2} /> },
        { name: "Vite", icon: <Zap size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "tebex",
      icon: <ShoppingCart size={18} strokeWidth={1.8} />,
      title: "Tebex Templates",
      shortDesc: "Plantillas personalizadas y diseño para tiendas Tebex.",
      fullDetails: "Diseño y maqueto templates personalizados para tiendas de Tebex. Creo una estructura visual adaptada a los colores y estética de tu servidor, con categorías claras para rangos, llaves, kits y monedas, mejorando la experiencia de compra de tus jugadores y adaptada a móviles.",
      techLogos: [
        { name: "Tebex API", icon: <ShoppingCart size={13} strokeWidth={2} /> },
        { name: "HTML5", icon: <Globe size={13} strokeWidth={2} /> },
        { name: "CSS3", icon: <SlidersHorizontal size={13} strokeWidth={2} /> },
        { name: "UI Design", icon: <Layers size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "node",
      icon: <Server size={18} strokeWidth={1.8} />,
      title: "Node.js",
      shortDesc: "Entorno de ejecución backend para servidores y bots.",
      fullDetails: "Manejo Node.js para mantener la infraestructura y bots en ejecución continua 24/7 sin caídas. Configuración de paquetes mediante NPM, gestión de dependencias, scripts de arranque automático y conexión a bases de datos.",
      techLogos: [
        { name: "Node.js", icon: <Server size={13} strokeWidth={2} /> },
        { name: "NPM", icon: <BoxPlaceholder size={13} strokeWidth={2} /> },
        { name: "Backend", icon: <Cpu size={13} strokeWidth={2} /> }
      ]
    },
    {
      id: "html5-css3",
      icon: <Globe size={18} strokeWidth={1.8} />,
      title: "HTML5 & CSS3",
      shortDesc: "Maquetación web limpia, responsive y efectos visuales.",
      fullDetails: "Estructura semántica en HTML5 y estilos modernos con CSS3: Flexbox, CSS Grid, variables CSS, efectos de cristal translúcido (glassmorphism) y animaciones optimizadas para carga rápida sin librerías pesadas.",
      techLogos: [
        { name: "HTML5", icon: <Globe size={13} strokeWidth={2} /> },
        { name: "CSS3", icon: <SlidersHorizontal size={13} strokeWidth={2} /> },
        { name: "Flexbox", icon: <Layers size={13} strokeWidth={2} /> },
        { name: "Responsive", icon: <Laptop size={13} strokeWidth={2} /> }
      ]
    }
  ];

  return (
    <div className="mono-about-root animate-fade-in">
      <div className="container mono-about-container">
        
        {/* HERO CENTRADO: TÍTULO, DESCRIPCIÓN Y SKIN 3D ANIMADA */}
        <div className="about-hero-centered">
          <h1 className="mono-title-extrude text-center">
            SOBRE MÍ
          </h1>

          <p className="mono-lead-centered">
            Hola, soy <strong className="text-white">Stormy</strong>. Soy <strong className="text-white">Developer con más de 4 años de experiencia</strong> y <strong className="text-white">Staff Manager con más de 2 años</strong> liderando y estructurando comunidades y servidores.
          </p>

          <div className="mono-text-block-centered">
            <p>
              Como desarrollador creo soluciones digitales completas a medida: programo <strong>bots de Discord</strong> personalizados, desarrollo <strong>plugins de Minecraft</strong> desde cero, realizo <strong>configuraciones enteras de modalidades</strong>, diseño <strong>portafolios y páginas web</strong>, maqueto <strong>templates de Tebex</strong> y construyo como <strong>builder semi-profesional</strong>.
            </p>
            <p>
              Como <strong>Staff Manager</strong> me especializo en estructurar equipos de staff desde cero: redacto normativas oficiales, entreno a moderadores, coordino protocolos de seguridad y resolución de conflictos, asegurando un ambiente sano, profesional y organizado.
            </p>
          </div>

          {/* RENDER SKIN 3D INTERACTIVO CON POSES */}
          <div className="skin-render-section">
            <SkinViewer skinUrl="/skin.png" width={320} height={380} />
          </div>
        </div>

        {/* SECCIÓN DEDICADA: LO QUE OFRECEMOS EN STORMY'S STUDIO */}
        <div className="studio-showcase-section">
          <div className="studio-showcase-header">
            <h2 className="studio-showcase-title">Lo que Ofrecemos en Stormy's Studio</h2>
            <p className="studio-showcase-sub">
              Todos los servicios técnicos, de desarrollo y construcción que realizamos a medida para clientes y comunidades:
            </p>
          </div>

          <div className="studio-services-grid">
            {studioServices.map((srv, i) => (
              <div key={i} className="studio-service-card">
                <div className="service-card-top">
                  <div className="service-icon-box">
                    {srv.icon}
                  </div>
                </div>
                <h3 className="service-card-title">{srv.title}</h3>
                <p className="service-card-desc">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECCIÓN "HABILIDADES" CON FLECHA LIMPIA */}
        <div className="mono-skills-section">
          <div className="mono-section-heading">
            <h2 className="mono-section-title">Habilidades</h2>
            <p className="mono-section-sub">
              Haz clic en cualquiera para ver la explicación detallada y las tecnologías empleadas:
            </p>
          </div>

          <div className="mono-skills-grid">
            {skillsList.map((skill) => (
              <div 
                key={skill.id} 
                className="mono-skill-card interactive"
                onClick={() => setSelectedSkill(skill)}
                role="button"
                tabIndex={0}
              >
                <div className="mono-skill-top">
                  <div className="mono-skill-icon-bubble">
                    {skill.icon}
                  </div>
                  <div className="mono-skill-arrow-btn">
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                  </div>
                </div>
                <h3 className="mono-skill-title">{skill.title}</h3>
                <p className="mono-skill-desc">{skill.shortDesc}</p>
                
                <div className="mono-skill-mini-tags">
                  {skill.techLogos.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="mono-mini-chip">
                      <span className="chip-logo">{t.icon}</span>
                      <span>{t.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* MODAL DETALLADO */}
      {selectedSkill && (
        <div className="skill-modal-backdrop animate-fade-in" onClick={() => setSelectedSkill(null)}>
          <div className="skill-modal-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="skill-modal-close-btn"
              onClick={() => setSelectedSkill(null)}
              aria-label="Cerrar modal"
            >
              <X size={18} />
            </button>

            <div className="skill-modal-header">
              <div className="modal-title-row">
                <div className="modal-icon-bubble">
                  {selectedSkill.icon}
                </div>
                <div>
                  <span className="skill-modal-tag">Detalles del Servicio</span>
                  <h2 className="skill-modal-title">{selectedSkill.title}</h2>
                </div>
              </div>
            </div>

            <div className="skill-modal-body">
              <p className="skill-modal-text">{selectedSkill.fullDetails}</p>
              
              <div className="skill-modal-tags-wrap">
                <span className="modal-tags-title">Tecnologías & Entornos Empleados:</span>
                <div className="modal-tags-list">
                  {selectedSkill.techLogos.map((tech, i) => (
                    <span key={i} className="modal-tech-pill">
                      <span className="modal-pill-icon">{tech.icon}</span>
                      <span className="modal-pill-name">{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="skill-modal-footer">
              <button 
                className="btn-mono btn-mono-white"
                style={{ width: '100%' }}
                onClick={() => setSelectedSkill(null)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Icono auxiliar para Box
function BoxPlaceholder({ size = 13, strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
      <path d="m3.3 7 8.7 5 8.7-5"/>
      <path d="M12 22V12"/>
    </svg>
  );
}
