export interface Proyecto {
  id: string;
  titulo: string;
  titulo_en?: string;
  fechaInicio: string;
  fechaFin: string;
  descripcion: string;
  descripcion_en?: string;
  contenidoLargo: string;
  contenidoLargo_en?: string;
  tecnologias: string[];
  categoria: 'Web' | 'Videojuegos' | 'Multimedia';
  urlExterna: string;
  videoUrl?: string;
  imagenUrl?: string;
  imagenDetalleUrl?: string;
  canvaUrl?: string;
  figmaUrl?: string;
  bitacoraUrl?: string;
  enProceso?: boolean;
}

export const proyectos: Proyecto[] = [
    {
      id: "todo-list",
      titulo: "Gestor de Tareas Full Stack",
      titulo_en: "Full Stack Task Manager",
      fechaInicio: "2026-01",
      fechaFin: "2026-01",
      descripcion: "Aplicación de productividad con persistencia de datos y lógica de tipado estricto.",
      descripcion_en: "Productivity app with data persistence and strict typing logic.",
      contenidoLargo: "Desarrollo integral de una aplicación de tareas utilizando el stack React + Vite. Implementé una base de datos PostgreSQL en Render para la persistencia, utilizando consultas SQL para la manipulación de la información. El proyecto destaca por su arquitectura limpia en TypeScript y una interfaz optimizada con TailwindCSS, priorizando la experiencia de usuario (UX) y el rendimiento.",
      contenidoLargo_en: "End-to-end development of a task application using the React + Vite stack. I implemented a PostgreSQL database on Render for persistence, using SQL queries for data manipulation. The project stands out for its clean TypeScript architecture and an optimized UI with TailwindCSS, prioritizing user experience (UX) and performance.",
      tecnologias: ["TypeScript", "React", "PostgreSQL", "Node.js", "Express", "TailwindCSS", "SQL", "Vite"],
      categoria: 'Web',
      urlExterna: "https://todolist-18e7.onrender.com/",
      videoUrl: "/proyectos/to-do.mp4",
      imagenUrl: "/proyectos/todo-list.png"
    },
    {
      id: "runner-vr",
      titulo: "Hora Pico: Unity VR Mobile",
      titulo_en: "Rush Hour: Unity Mobile VR",
      fechaInicio: "2025-09",
      fechaFin: "2025-12",
      descripcion: "Videojuego inmersivo de realidad virtual que captura el caos urbano de intentar tomar el último colectivo.",
      descripcion_en: "Immersive VR game capturing the urban chaos of trying to catch the last bus.",
      contenidoLargo: "Desarrollo de un videojuego de realidad virtual (VR) para móviles con una mecánica de 'Endless Runner' en 3D. El jugador asume el rol de un niño que debe sortear obstáculos urbanos, autos y peatones en cuatro carriles dinámicos para alcanzar la parada antes de que el colectivo se retire. Implementé un sistema de colisiones preciso y una arquitectura de sonido espacial que incluye alertas de proximidad y feedback sonoro de pasos. La banda sonora fue generada mediante Suno AI para lograr una atmósfera frenética y envolvente. El proyecto destaca por su diseño de entorno urbano y la integración de inputs físicos para una experiencia inmersiva total.",
      contenidoLargo_en: "Mobile Virtual Reality (VR) game development featuring a 3D 'Endless Runner' mechanic. Players take on the role of a child navigating urban obstacles, cars, and pedestrians across four dynamic lanes to reach the bus stop on time. I implemented a precise collision system and spatial audio architecture, including proximity alerts and footstep sound feedback. The soundtrack was generated using Suno AI to create a frantic and immersive atmosphere. The project stands out for its urban environment design and the integration of physical inputs for a complete immersive experience.",
      tecnologias: ["Unity 3D", "C#", "OSC", "Mobile VR", "Suno AI"],
      bitacoraUrl: "https://cherry-halloumi-3aa.notion.site/Hora-pico-Bit-cora-2a387ae1d566802fa823f963f5a055de?pvs=14",
      categoria: 'Videojuegos',
      urlExterna: "",
      videoUrl: "/proyectos/VR.mp4",
      imagenUrl: "/proyectos/runner-vr.png"
    },
    {
      id: "win98",
      titulo: "OS Interactivo: Historia de la IA",
      titulo_en: "Interactive OS: History of AI",
      fechaInicio: "2025-09",
      fechaFin: "2025-09",
      descripcion: "Sistema operativo simulado en la web que funciona como una infografía interactiva sobre la evolución de la IA.",
      descripcion_en: "Simulated web operating system acting as an interactive infographic on the evolution of AI.",
      contenidoLargo: "Desarrollo de una infografía interactiva con estética de Windows 98 que explora el origen y el impacto de la Inteligencia Artificial. Programé un sistema de ventanas funcional utilizando JavaScript Vanilla, permitiendo una navegación no lineal a través de aplicaciones simuladas: un Explorador de Archivos para la cronología histórica, un Internet Explorer para el análisis de ChatGPT, un Vlog/Chat para el debate sobre autoría, y una instancia de Paint para la reflexión sobre el arte generado por máquinas. El proyecto incluye un Bloc de Notas para interacción de usuarios, demostrando un manejo avanzado de la manipulación del DOM y la gestión de estados de interfaz sin frameworks externos.",
      contenidoLargo_en: "Development of an interactive infographic with a Windows 98 aesthetic exploring the origins and impact of Artificial Intelligence. I programmed a functional window system using Vanilla JavaScript, allowing non-linear navigation through simulated applications: a File Explorer for historical chronology, an Internet Explorer for ChatGPT analysis, a Vlog/Chat for the authorship debate, and a Paint instance for reflection on machine-generated art. The project includes a Notepad for user interaction, demonstrating advanced DOM manipulation and interface state management without external frameworks.",
      tecnologias: ["JavaScript", "HTML", "CSS", "UX/UI Design"],
      categoria: 'Web',
      urlExterna: "https://valenyuge.github.io/infografia-taller/inicio.html",
      videoUrl: "/proyectos/Infografia-Windows.mp4",
      imagenUrl: "/proyectos/win98.png",
      figmaUrl: "https://embed.figma.com/slides/0MrmBkCXCZ4qg5SctYO4mA/TP3-Memoria-Descriptiva?node-id=1-29&embed-host=share"
    },
    {
      id: "influencers-ia",
      titulo: "InfluencIA: Instalación Física",
      titulo_en: "InfluencIA: Physical Installation",
      fechaInicio: "2025-09",
      fechaFin: "2025-12",
      descripcion: "Instalación multimedia con Arduino y Unity que explora el fenómeno de las influencers IA mediante hardware personalizado.",
      descripcion_en: "Multimedia installation with Arduino and Unity exploring the AI influencer phenomenon.",
      contenidoLargo: "Desarrollo integral de InfluencIA, una instalación interactiva física con lógica en Unity. El sistema permite una navegación no lineal mediante el escaneo de códigos QR reales vinculados a objetos físicos. Implementé una interfaz controlada por un potenciómetro programado en Arduino para la interacción con carruseles de datos y comparativas gráficas. La experiencia incluye un módulo de trivia gamificado con una 'ruleta aleatoria' y un sistema de feedback pedagógico. Programé la comunicación serial para integrar los sensores físicos y diseñé un flujo de usuario circular que permite reiniciar la instalación automáticamente para el siguiente usuario.",
      contenidoLargo_en: "NComprehensive development of InfluencIA, a physical interactive installation powered by Unity. The system allows non-linear navigation through real-world QR code scanning linked to physical objects. I implemented a user interface controlled by an Arduino-programmed potentiometer for interacting with data carousels and graphical comparisons. The experience features a gamified trivia module with a 'random roulette' and a pedagogical feedback system. I programmed serial communication to integrate physical sensors and designed a circular user flow that automatically resets the installation for the next user.",
      tecnologias: ["Unity", "Arduino", "C#", "OSC", "Physical Interaction"],
      categoria: 'Multimedia',
      urlExterna: "",
      videoUrl: "/proyectos/influencia.mp4",
      imagenUrl: "/proyectos/influencers-ia.png",
      figmaUrl: "https://embed.figma.com/slides/LDxUXS9EZQ4gYKyfLzNSpl/Memoria-InfluencIA?node-id=1-735&embed-host=share"
    },
    {
      id: "redisenio-gato",
      titulo: "Rediseño 'El Gato y la Caja'",
      titulo_en: "'El Gato y la Caja' Redesign",
      fechaInicio: "2025-06",
      fechaFin: "2025-08",
      descripcion: "Rediseño de plataforma informativa mediante metodologías de Design Thinking y UX Research.",
      descripcion_en: "Digital news platform redesign using Design Thinking and UX Research methodologies.",
      contenidoLargo: "Proyecto de rediseño integral para el medio 'El Gato y la Caja' desarrollado bajo la metodología de Diseño Centrado en el Usuario (DCU). El proceso incluyó etapas de Benchmarking, creación de User Personas y Arquitectura de la Información mediante Card Sorting para optimizar el flujo de navegación. Desarrollé una propuesta de valor que incluye el rediseño de la Home, secciones específicas y notas de profundidad, enfocándome en la legibilidad y jerarquías visuales. La implementación funcional se realizó con HTML, CSS y JavaScript, logrando un sistema de diseño consistente y escalable para una experiencia de lectura fluida en desktop.",
      contenidoLargo_en: "Comprehensive redesign project for 'El Gato y la Caja' news outlet, developed under User-Centered Design (UCD) methodology. The process involved Benchmarking, User Personas creation, and Information Architecture through Card Sorting to optimize navigation flow. I developed a value proposition that includes a redesigned Home, specific sections, and in-depth articles, focusing on readability and visual hierarchy. The functional implementation was built with HTML, CSS, and JavaScript, achieving a consistent and scalable design system for a seamless desktop reading experience.",
      tecnologias: ["JavaScript", "HTML", "CSS", "Figma", "UX/UI Design", "Information Architecture"],
      categoria: 'Web',
      urlExterna: "https://valenyuge.github.io/UI-UXRedesignforSciencePlatform/index.html",
      videoUrl: "/proyectos/elgatoylacaja.mp4",
      imagenUrl: "/proyectos/redisenio-gato.png",
      figmaUrl: "https://embed.figma.com/deck/It7Ypl2xf2cKbyq1BfZBJm/Memoria-EGYLC?node-id=1-48&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share"
    },
    {
      id: "audio-reactiva",
      titulo: "Voice Brush: Arte Generativo",
      titulo_en: "Voice Brush: Generative Art",
      fechaInicio: "2025-04",
      fechaFin: "2025-08",
      descripcion: "Experiencia de arte generativo controlada por voz que deforma grillas algorítmicas en tiempo real.",
      descripcion_en: "Voice-controlled generative art experience that deforms algorithmic grids in real-time.",
      contenidoLargo: "Desarrollo de una experiencia web de arte generativo que reinterpreta las grillas de cuadrados de Vera Molnar. Utilizando la Web Audio API, programé un analizador de frecuencias que distingue entre tonos graves y agudos para controlar la deformación y el dibujo de la grilla en diferentes ejes (horizontal/vertical). Implementé lógica de detección de transitorios para reconocer aplausos (reinicio aleatorio de la obra) y silbidos (sistema de 'undo' o borrado progresivo). Todo el renderizado se realizó mediante Canvas API, permitiendo una performance fluida mientras el usuario interactúa mediante la voz o sonidos ambientales.",
      contenidoLargo_en: "Development of a generative art web experience reinterpreting Vera Molnar's square grids. Using the Web Audio API, I programmed a frequency analyzer that distinguishes between bass and treble tones to control the deformation and drawing of the grid on different axes. I implemented transient detection logic to recognize claps (random work reset) and whistles (progressive 'undo' or erasing system). All rendering was done via Canvas API, allowing fluid performance while the user interacts through voice or ambient sounds.",
      tecnologias: ["Web Audio API", "JavaScript", "Generative Art"],
      categoria: 'Multimedia',
      urlExterna: "https://valenyuge.github.io/WebAudio-ReactiveExperience/index.html",
      videoUrl: "/proyectos/obra-sonido.mp4",
      imagenUrl: "/proyectos/audio-reactiva.png"
    },
    {
      id: "endless-runner-js",
      titulo: "Vanilla JS Runner & Web",
      titulo_en: "Vanilla JS Runner & Web",
      fechaInicio: "2024-09",
      fechaFin: "2024-11",
      descripcion: "Motor de juego 2D desarrollado desde cero en JS puro y plataforma web desplegada en Neocities.",
      descripcion_en: "2D game engine developed from scratch in Vanilla JS and web platform deployed on Neocities.",
      contenidoLargo: "Desarrollo de un videojuego 'Endless Runner' utilizando exclusivamente JavaScript puro (Vanilla JS), sin motores externos. Programé desde cero el Game Loop, la lógica de detección de colisiones AABB y el sistema de gravedad. El proyecto se presenta en una plataforma web diseñada para contextualizar la obra, incluyendo la fundamentación narrativa, un carrusel interactivo de assets y una galería multimedia. El sitio fue desplegado en Neocities, integrando el juego mediante una arquitectura de navegación fluida que conecta la landing page con la instancia ejecutable del juego.",
      contenidoLargo_en: "Development of an 'Endless Runner' video game using exclusively Vanilla JavaScript, without external engines. I programmed the Game Loop, AABB collision detection logic, and gravity system from scratch. The project is presented on a web platform designed to contextualize the work, including the narrative foundation, an interactive asset carousel, and a multimedia gallery. The site was deployed on Neocities, integrando el juego mediante una arquitectura de navegación fluida que conecta la landing page con la playable instance of the game.",
      tecnologias: ["JavaScript", "HTML", "CSS", "Neocities", "Game Logic"],
      categoria: 'Videojuegos',
      urlExterna: "https://valenyuge.neocities.org/",
      videoUrl: "/proyectos/runner-html.mp4",
      imagenUrl: "/proyectos/endless-runner-js.png"
    },
    {
      id: "arcade-versus",
      titulo: "Arcade: Amargados 1v1",
      titulo_en: "Amargados Arcade 1v1",
      fechaInicio: "2024-09",
      fechaFin: "2024-12",
      descripcion: "Instalación interactiva con controladores físicos hackeados y lógica de ritmo en Unity.",
      descripcion_en: "Interactive installation with hacked physical controllers and rhythm logic in Unity.",
      contenidoLargo: "Desarrollo integral de una experiencia de arcade física 1v1 con estética 2D. El proyecto incluyó la creación de un controlador personalizado mediante el desensamblaje y mapeo de un teclado para accionar 6 botones arcade físicos. Dentro de Unity, programé el Game Manager central que coordina el sistema de puntuación por 'timing' (ritmo), un temporizador de 90 segundos y eventos climáticos dinámicos (neblina, viento). Implementé la lógica de colisiones para los 'power-ups' (Alfajor especial) y sincronicé las animaciones de los personajes mediante eventos de código para generar una respuesta visual inmediata al input físico.",
      contenidoLargo_en: "Full development of a 1v1 physical arcade experience with 2D aesthetics. The project involved creating a custom controller by disassembling and mapping a keyboard to trigger 6 physical arcade buttons. Inside Unity, I programmed the central Game Manager to coordinate the timing-based scoring system, a 90-second timer, and dynamic weather events (fog, wind). I implemented collision logic for power-ups (special Alfajor) and synchronized character animations with code events to provide immediate visual feedback to physical inputs.",
      tecnologias: ["Unity", "C#", "Hardware Hacking", "Game Design"],
      categoria: 'Videojuegos',
      urlExterna: "",
      videoUrl: "/proyectos/amargados.mp4",
      imagenUrl: "/proyectos/arcade-versus.png"
    },
    {
      id: "landing-vorterix",
      titulo: "Landing Page 'Vorterix'",
      titulo_en: "'Vorterix' Landing Page",
      fechaInicio: "2025-04",
      fechaFin: "2025-05",
      descripcion: "Maquetación Pixel Perfect con enfoque en conversión y fidelidad visual de marca.",
      descripcion_en: "Pixel Perfect layout focused on conversion and brand visual fidelity.",
      contenidoLargo: "Desarrollo de una landing page de alto impacto para Vorterix, partiendo de un diseño original en Figma. El desafío principal fue lograr una maquetación Pixel Perfect que respetara la estética cruda y técnica del medio. Implementé una estructura Full Responsive utilizando metodologías modernas de CSS (Flexbox y Grid) y JavaScript para la validación de formularios de captura de datos en el lado del cliente. Me enfoqué en la optimización de activos visuales para garantizar una carga rápida sin perder calidad de imagen.",
      contenidoLargo_en: "High-impact landing page development for Vorterix, based on an original Figma design. The main challenge was achieving a Pixel Perfect layout that respected the brand's raw and technical aesthetics. I implemented a Full Responsive structure using modern CSS methodologies (Flexbox and Grid) and JavaScript for client-side data capture form validation. I focused on visual asset optimization to ensure fast loading times without compromising image quality.",
      tecnologias: ["JavaScript", "HTML", "CSS", "Figma", "UX/UI Design"],
      categoria: 'Web',
      urlExterna: "https://valenyuge.github.io/vorterix/index.html",
      videoUrl: "/proyectos/vorterix.mp4",
      imagenUrl: "/proyectos/landing-vorterix.png",
      canvaUrl: "https://www.canva.com/design/DAGoab_G6qE/OuNi1EX8LkiOvj41jqFICQ/view?embed"
    },
    {
      id: "oniria",
      titulo: "Oniria - Vagari",
      titulo_en: "Oniria - Vagari",
      fechaInicio: "2026-09",
      fechaFin: "2026-11",
      descripcion: "Experiencia web interactiva e inmersiva desarrollada para Grupo Oniria.",
      descripcion_en: "Interactive and immersive web experience developed for Grupo Oniria.",
      contenidoLargo: "Desarrollo de la plataforma web interactiva Vagari para Grupo Oniria. La experiencia cuenta con una cuidada dirección de arte, navegación fluida, animaciones dinámicas con Framer Motion, diseño responsivo optimizado con TailwindCSS y arquitectura en React.",
      contenidoLargo_en: "Development of the interactive web platform Vagari for Grupo Oniria. Featuring curated art direction, smooth navigation, dynamic animations using Framer Motion, responsive design with TailwindCSS, and React architecture.",
      tecnologias: ["React", "TailwindCSS", "Framer Motion", "Vite", "JavaScript"],
      categoria: 'Web',
      urlExterna: "https://oniria2026.github.io/Vagari/",
      imagenUrl: "/proyectos/oniria.png",
      imagenDetalleUrl: "/proyectos/oniria-detalle.png"
    },
    {
      id: "club-tolosano",
      titulo: "Club Tolosano",
      titulo_en: "Club Tolosano",
      fechaInicio: "2026-06",
      fechaFin: "2026-08",
      descripcion: "Sitio web para el club de fútbol Tolosano desarrollado exclusivamente en HTML, CSS y JavaScript.",
      descripcion_en: "Website for Tolosano football club developed exclusively with HTML, CSS, and JavaScript.",
      contenidoLargo: "Diseño y desarrollo del sitio web para el club de fútbol Tolosano, construido desde cero utilizando exclusivamente HTML5 semántico, CSS3 y JavaScript puro (Vanilla JS). Enfoque en rendimiento óptimo, accesibilidad, identidad visual del club y compatibilidad multidispositivo sin librerías externas.",
      contenidoLargo_en: "Design and development of the website for Tolosano football club, built from scratch using exclusively semantic HTML5, CSS3, and Vanilla JavaScript. Focused on optimal performance, accessibility, club visual identity, and cross-device compatibility without external libraries.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      categoria: 'Web',
      urlExterna: "https://valenyuge.github.io/Maquetacion/index.html",
      imagenUrl: "/proyectos/club-tolosano.png"
    },
    {
      id: "mapping-aquiles",
      titulo: "Mapping Interactivo: Mito de Aquiles",
      titulo_en: "Interactive Mapping: Myth of Achilles",
      fechaInicio: "2026-09",
      fechaFin: "2026-11",
      descripcion: "Software de projection mapping en Processing controlado vía OSC desde JavaScript, con calibración física sobre objetos en escena en tiempo real.",
      descripcion_en: "Projection mapping software in Processing controlled via OSC from JavaScript, with real-time physical calibration onto staged objects.",
      contenidoLargo: "Desarrollo de una aplicación de projection mapping interactivo en Processing, calibrada físicamente sobre los objetos montados en escena mediante un editor de polígonos y vértices en tiempo real. El sistema funciona de forma secuencial a partir de un puntero en JavaScript que captura el movimiento desde un teléfono vía ZIGSIM y se comunica por OSC, permitiendo disparar y ordenar la proyección según dónde apunte el usuario. El proyecto destaca por la integración directa entre el desarrollo de software, la calibración física en sala y la interacción en tiempo real.",
      contenidoLargo_en: "Development of an interactive projection mapping application in Processing, physically calibrated onto staged objects using a real-time polygon and vertex editor. The system operates sequentially from a JavaScript pointer that captures motion from a smartphone via ZIGSIM and communicates over OSC, allowing projections to be triggered and sequenced based on where the user points. The project stands out for the direct integration between software development, on-site physical calibration, and real-time interaction.",
      tecnologias: ["Processing", "JavaScript", "OSC", "Projection Mapping", "Node.js"],
      categoria: 'Multimedia',
      urlExterna: "",
      videoUrl: "/proyectos/mitoaquiles.mp4",
      imagenUrl: "/proyectos/mapping-aquiles.png"
    },
    {
      id: "aislin-ruya",
      titulo: "Aislin Ruya: Instalación Interactiva",
      titulo_en: "Aislin Ruya: Interactive Installation",
      fechaInicio: "2026-04",
      fechaFin: "2026-07",
      descripcion: "Instalación física multisensorial centrada en un teléfono antiguo, con lógica en Arduino, iluminación NeoPixel reactiva y sistema de audio dual.",
      descripcion_en: "Multisensory physical installation centered on a vintage telephone, powered by Arduino logic, reactive NeoPixel lighting, and a dual audio system.",
      contenidoLargo: "Desarrollo del software de control y colaboración en el armado de hardware para una instalación física multisensorial centrada en un teléfono antiguo. Programé la lógica en Arduino integrando un sensor de proximidad PIR, un encoder rotatorio vinculado al disco de marcado, un anillo LED NeoPixel de 24 píxeles y dos módulos reproductores DFPlayer Mini para gestionar de forma independiente el audio ambiente y el auricular telefónico. El proyecto destaca por la sincronización en tiempo real entre sensores físicos, iluminación reactiva y narrativa sonora inmersiva.",
      contenidoLargo_en: "Development of the control software and hardware assembly collaboration for a multisensory physical installation centered around a vintage telephone. I programmed the Arduino logic integrating a PIR proximity sensor, a rotary encoder linked to the rotary dial, a 24-pixel NeoPixel LED ring, and two DFPlayer Mini modules to independently manage ambient audio and the handset speaker. The project stands out for its real-time synchronization between physical sensors, reactive lighting, and immersive sound storytelling.",
      tecnologias: ["Arduino", "C++", "Electrónica", "NeoPixel", "Sensores"],
      categoria: 'Multimedia',
      urlExterna: "",
      imagenUrl: "/proyectos/aislin-ruya.jpg"
    },
    {
      id: "vagari-instalacion",
      titulo: "Vagari: Instalación Interactiva",
      titulo_en: "Vagari: Interactive Installation",
      fechaInicio: "2026-09",
      fechaFin: "2026-11",
      descripcion: "Instalación espacial interactiva de 2×2 m con proyecciones, detección NFC/RFID en ESP32, iluminación RGB y mapeo en TouchDesigner vinculado a sonido y visuales.",
      descripcion_en: "2×2 m interactive spatial installation featuring projections, NFC/RFID detection on ESP32, RGB lighting, and TouchDesigner mapping linked to sound and visuals.",
      contenidoLargo: "Desarrollo íntegro del software de control y mapeo en TouchDesigner, diseño y armado de electrónica en dupla, y participación en la construcción e instalación de la estructura central de la puerta y el montaje espacial de una instalación interactiva de 2×2 m para el evento Vagari de Oniria. Programé en solitario el firmware del ESP32 para gestionar cuatro lectores RFID/NFC y controlar tiras LED RGB mediante MOSFETs, enviando señales OSC hacia TouchDesigner para realizar el mapeo y vincular cada tag NFC con su respectiva proyección y sonido. El proyecto se completó con detección de movimiento por Kinect sobre la proyección, consolidando un recorrido inmersivo desde el umbral físico hasta la respuesta audiovisual.",
      contenidoLargo_en: "Full development of the control and mapping software in TouchDesigner, electronics design and assembly in pairs, and participation in building and installing the central door structure and spatial setup of a 2×2 m interactive installation for Oniria's Vagari event. I solely programmed the ESP32 firmware to manage four RFID/NFC readers and control RGB LED strips via MOSFETs, sending OSC signals to TouchDesigner to handle mapping and link each NFC tag with its corresponding projection and audio. The project was completed with Kinect motion detection over the projection, consolidating an immersive journey from the physical threshold to the audiovisual response.",
      tecnologias: ["TouchDesigner", "ESP32", "OSC", "RFID/NFC", "Kinect"],
      categoria: 'Multimedia',
      urlExterna: "",
      imagenUrl: "/proyectos/vagari-instalacion.png"
    }
  ];
