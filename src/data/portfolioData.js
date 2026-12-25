/**
 * DATA STORE — Portafolio Personal y Profesional de Stormy
 * Actualizado con el orden exacto de trayectoria, webs oficiales y tags unificados.
 */

export const personalInfo = {
  name: "Stormy",
  role: "Developer / Staff Manager",
  experienceYears: "Más de 4 años",
  headline: "Desarrollo de bots, paneles de VPS custom, webs, configuraciones, plugins y templates.",
  shortBio:
    "Desarrollador y Staff Manager con más de 4 años de experiencia en desarrollo y más de 2 años en gestión de equipos. Domino JavaScript, Python, HTML, Node.js, CSS y Pterodactyl. Creo paneles de VPS custom, bots de Discord, portafolios, páginas web, plugins y templates de Tebex a través de Stormy's Studio.",
  about: {
    paragraphs: [
      "Soy Stormy, desarrollador y gestor técnico. Tengo amplios conocimientos en JavaScript, Python, HTML, Node.js, CSS y Pterodactyl.",
      "A lo largo de mi trayectoria he liderado infraestructuras en comunidades como SoloLegends, Ghostly, MineCore y MineGhoul, además de fundar Stormy's Studio, donde realizo paneles de VPS custom, bots de Discord avanzados, portafolios, páginas web y templates de Tebex."
    ]
  },
  contact: {
    discord: "stormydev",
    email: "stormyoficial.es@gmail.com",
    status: "Disponible para proyectos & consultoría"
  }
};

/**
 * TRAYECTORIA EN ORDEN EXACTO SOLICITADO:
 * 1. SoloLegends.net — Admin (Enlace: SoloLegends)
 * 2. Ghostly — Sr-Admin (Enlace: Ghostly)
 * 3. MineCore — Dueño (Enlace: MineCore -> minecore.us)
 * 4. MineGhoul — Dueño (Enlace: MineGhoul -> mineghoul.us)
 * 5. Stormy's Studio — Dueño (Enlace: Stormy's Studio)
 */
export const trajectoryList = [
  {
    id: "sololegends",
    name: "SoloLegends",
    role: "Admin",
    description: "Administración general de la network, soporte directo a la comunidad, moderación de usuarios y control del servidor.",
    logoImg: "/servers/sololegends.png",
    logoText: "SL",
    linkText: "SoloLegends",
    link: "https://sololegends.net"
  },
  {
    id: "ghostly",
    name: "Ghostly",
    role: "Sr-Admin",
    description: "Supervisión del equipo de staff y moderación, gestión de reportes y sanciones, y coordinación de la seguridad interna del servidor.",
    logoImg: "/servers/ghostly.png",
    logoText: "GH",
    linkText: "Ghostly",
    link: "https://ghostly.live"
  },
  {
    id: "minecore",
    name: "MineCore",
    role: "Dueño",
    description: "Creación y gestión completa del servidor de Minecraft, configuración de modalidades de juego, eventos y comunidad.",
    logoImg: "/servers/minecore.png",
    logoText: "MC",
    linkText: "MineCore",
    link: "https://minecore.us"
  },
  {
    id: "mineghoul",
    name: "MineGhoul",
    role: "Dueño",
    description: "Servidor propio temático con modalidades exclusivas, combate personalizado, gestión económica y organización comunitaria.",
    logoImg: "/servers/mineghoul.png",
    logoText: "MG",
    linkText: "MineGhoul",
    link: "https://mineghoul.us"
  },
  {
    id: "stormys-studio",
    name: "Stormy's Studio",
    role: "Dueño",
    description: "Mi estudio propio donde desarrollo bots de Discord a medida, configuraciones completas, plugins, builds, páginas web y templates de Tebex para clientes.",
    logoImg: "",
    logoText: "S",
    linkText: "Stormy's Studio",
    link: "https://stormy.dev"
  },
  {
    id: "bloommc",
    name: "BloomMC",
    role: "Dueño",
    description: "Dueño oficial del servidor, encargado de la dirección general, gestión de modalidades y desarrollo de la comunidad.",
    logoImg: "/servers/bloommc.png",
    logoText: "BM",
    linkText: "BloomMC",
    link: "https://bloommc.es"
  },
  {
    id: "minehock",
    name: "MineHock",
    role: "Operador",
    description: "Operador del servidor y desarrollador encargado de crear su bot de Discord personalizado a medida.",
    logoImg: "/servers/minehock.png",
    logoText: "MH",
    linkText: "MineHock",
    link: "https://minehuck.us"
  }
];

export const categories = [
  "Todos",
  "Bots de Discord",
  "Minecraft Plugins & Configs",
  "Web & Portafolios",
  "VPS & Pterodactyl",
  "Tebex Templates"
];

export const projectsList = [
  {
    id: "discord-bot-tickets",
    title: "Sistema de Tickets & Verificación",
    client: "Cliente para Servidor de Rol",
    category: "Bots de Discord",
    tags: ["Discord.js", "Node.js", "Modales", "Transcripts"],
    description: "Bot automatizado con botones interactivos, selección de motivos mediante menús desplegables, transcripción HTML de conversaciones y cierre programado.",
    features: ["Panel de botones interactivo", "Transcripciones automáticas enviadas por DM", "Soporte multi-categoría", "Logs completos de staff"]
  },
  {
    id: "minecraft-practice-core",
    title: "Core Practice PvP Custom",
    client: "Network Competitiva",
    category: "Minecraft Plugins & Configs",
    tags: ["Java", "PaperMC", "MySQL", "Kits"],
    description: "Plugin de duelos 1v1 y 2v2 con matchmaking por ELO, inventarios editables, sistema de colas rápidas y optimización de cero delay.",
    features: ["Sistema de ELO persistente en MySQL", "Arenas dinámicas y auto-regenerables", "Editor visual de kits", "Modo espectador fluido"]
  },
  {
    id: "pterodactyl-custom-theme",
    title: "Panel Pterodactyl Monocromático",
    client: "Hosting Privado",
    category: "VPS & Pterodactyl",
    tags: ["Linux", "Ubuntu", "Pterodactyl", "CSS Custom"],
    description: "Instalación completa de nodo Wings con securización SSL, panel Pterodactyl con diseño oscuro personalizado y optimización de memoria.",
    features: ["Tema oscuro minimalista", "Optimización de Wings y Docker", "Respaldos programados", "Reglas de Firewall UFW avanzadas"]
  },
  {
    id: "tebex-storefront",
    title: "Template Tebex Moderno",
    client: "Servidor BoxPvP",
    category: "Tebex Templates",
    tags: ["HTML5", "CSS3", "Tebex API", "Responsive"],
    description: "Maquetación integral de tienda web con categorías para rangos, monedas y llaves, diseño visual adaptado a móvil y modal de checkout limpio.",
    features: ["Diseño 100% responsive", "Cards de productos con efectos hover", "Avisos de ofertas temporales", "Fácil edición de colores"]
  },
  {
    id: "portfolio-creator",
    title: "Portafolio Web con Reproductor",
    client: "Creador de Contenido",
    category: "Web & Portafolios",
    tags: ["React", "Vite", "Audio API", "Glassmorphism"],
    description: "Sitio web interactivo estilo Guns.lol con reproductor musical flotante, soporte de vídeo de fondo, dock de navegación y enlaces a redes.",
    features: ["Música continua entre pestañas", "Visor de estado de Discord", "Dock flotante interactivo", "Contador de visitas único"]
  },
  {
    id: "discord-security-bot",
    title: "Bot de Moderación & Anti-Raid",
    client: "Comunidad de Gaming (10k miembros)",
    category: "Bots de Discord",
    tags: ["Discord.js", "AutoMod", "Filtros", "Seguridad"],
    description: "Sistema de protección con detección de enlaces no autorizados, detección de spam por velocidad de envío y cuarentena automática de cuentas sospechosas.",
    features: ["Filtro de palabras prohibidas con regex", "Cuarentena automática", "Comandos slash (/ban, /mute, /warn)", "Historial de sanciones por usuario"]
  }
];

export const skillsData = [
  { name: "JavaScript", category: "Lenguajes", level: 90 },
  { name: "Python", category: "Lenguajes", level: 85 },
  { name: "HTML5 / CSS3", category: "Web", level: 95 },
  { name: "Node.js", category: "Backend", level: 88 },
  { name: "Pterodactyl / VPS", category: "Sistemas", level: 92 },
  { name: "Discord.js", category: "Bots", level: 95 },
  { name: "Tebex Templates", category: "Diseño & Ecommerce", level: 90 },
  { name: "Plugins Spigot/Paper", category: "Minecraft", level: 85 },
  { name: "Construcción (Builds)", category: "Minecraft", level: 88 },
  { name: "Staff Management", category: "Liderazgo", level: 95 }
];
