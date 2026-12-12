/**
 * Catálogo oficial bilingüe (ES / EN) de Jesús (jmanuelric8-max)
 */

export const PROJECTS = [
  {
    id: 'gargantua',
    name: 'Gargantua GLSL',
    category: 'gpu',
    flagship: true,
    es: {
      shortDesc: 'Raytracer relativista de un agujero negro en tiempo real (estilo Interstellar) sin librerías 3D.',
      purpose: 'Simula cómo la gravedad extrema dobla la luz de las estrellas y el plasma del disco de acreción según la Relatividad General de Einstein.',
      architecture: 'Fragment Shaders GLSL ES 3.00 con integración geodésica adaptativa en métrica de Schwarzschild, efecto Doppler relativista y Bloom HDR de 4 pasadas.'
    },
    en: {
      shortDesc: 'Real-time relativistic black hole raytracer (Interstellar-inspired) with zero 3D libraries.',
      purpose: 'Simulates how extreme gravity bends starlight and accretion disk plasma under Einstein’s General Relativity.',
      architecture: 'Pure GLSL ES 3.00 fragment shaders integrating Schwarzschild photon geodesics, relativistic Doppler beaming, and a 4-pass HDR Bloom pipeline.'
    },
    stack: ['WebGL2', 'GLSL ES 3.00', 'FBO Bloom', 'ACES'],
    liveUrl: 'https://jmanuelric8-max.github.io/gargantua-glsl/',
    repoUrl: 'https://github.com/jmanuelric8-max/gargantua-glsl'
  },
  {
    id: 'repoverse',
    name: 'RepoVerse 3D',
    category: 'cs',
    flagship: true,
    es: {
      shortDesc: 'Convierte cualquier repositorio público de GitHub en una Metrópolis Cyberpunk 3D navegable.',
      purpose: 'Permite entender al instante la arquitectura de proyectos grandes viendo carpetas como barrios, archivos como rascacielos y leyendo su código real en vivo.',
      architecture: 'GitHub Trees & Commits API + algoritmo BSP Treemap propio + Three.js InstancedMesh (1 draw call) + vuelo automático de cámara.'
    },
    en: {
      shortDesc: 'Transforms any public GitHub repository into a navigable 3D cyberpunk metropolis.',
      purpose: 'Visualizes codebase architecture at a glance—folders become districts, files become skyscrapers, and clicking any building streams live source code.',
      architecture: 'GitHub Trees & Commits API, custom BSP Treemap layout, single-draw-call Three.js InstancedMesh, and fly-to file search.'
    },
    stack: ['Three.js', 'InstancedMesh', 'GitHub API', 'Treemap'],
    liveUrl: 'https://jmanuelric8-max.github.io/repoverse-3d/',
    repoUrl: 'https://github.com/jmanuelric8-max/repoverse-3d'
  },
  {
    id: 'quantumlab',
    name: 'QuantumLab 3D',
    category: 'cs',
    flagship: true,
    es: {
      shortDesc: 'Simulador visual de computación cuántica de 3 Qubits con Esferas de Bloch 3D y Teletransportación.',
      purpose: 'Permite diseñar circuitos cuánticos, entender la superposición y el entrelazamiento sin acceso a una computadora cuántica física.',
      architecture: 'Simulador de amplitudes complejas (2³ estados) con traza parcial para matrices de densidad reducida, medición Monte Carlo (1,024 shots) y HDR Bloom.'
    },
    en: {
      shortDesc: 'Visual 3-qubit quantum computer simulator with 3D Bloch Spheres and Quantum Teleportation.',
      purpose: 'Lets anyone compose quantum circuits and visually explore superposition, entanglement, and wave-function collapse in the browser.',
      architecture: 'Complex statevector engine (2³ amplitudes) with partial trace reduced density matrices, 1,024-shot Monte Carlo sampling, and Three.js HDR Bloom.'
    },
    stack: ['Quantum Math', 'Three.js', 'Complex Algebra'],
    liveUrl: 'https://jmanuelric8-max.github.io/quantumlab-3d/',
    repoUrl: 'https://github.com/jmanuelric8-max/quantumlab-3d'
  },
  {
    id: 'bplus',
    name: 'BPlusStudio',
    category: 'cs',
    flagship: true,
    es: {
      shortDesc: 'Motor de base de datos con Lexer/Parser SQL propio y Árbol B+ animado en tiempo real.',
      purpose: 'Muestra por dentro cómo MySQL o PostgreSQL organizan índices, dividen nodos al llenarse y buscan datos en O(log n) en pocos saltos.',
      architecture: 'Tokenizador y Parser AST SQL desde cero + Árbol B+ con Splits, Borrow/Merge y punteros horizontales next renderizado en Canvas HiDPI.'
    },
    en: {
      shortDesc: 'Database internals engine featuring a custom SQL Lexer/Parser and live animated B+ Tree.',
      purpose: 'Acts as a live X-ray of how relational databases index rows, split full pages, and run O(log n) lookups and range scans.',
      architecture: 'Custom SQL tokenizer & AST parser + full B+ Tree with splits, borrow/merge rebalancing, and sequential leaf pointers on HiDPI Canvas.'
    },
    stack: ['SQL Lexer/AST', 'B+ Tree', 'Canvas HiDPI', 'ES6+'],
    liveUrl: 'https://jmanuelric8-max.github.io/bplus-studio/',
    repoUrl: 'https://github.com/jmanuelric8-max/bplus-studio'
  },
  {
    id: 'voxroom',
    name: 'VoxRoom 3D',
    category: 'web',
    flagship: true,
    es: {
      shortDesc: 'Sala virtual multijugador con Audio Espacial Binaural HRTF y comunicación P2P sin servidor.',
      purpose: 'Demuestra cómo las salas virtuales 3D ubican cada voz y sonido en 360 grados según la posición y orientación de tu avatar.',
      architecture: 'Web Audio API (AudioListener + PannerNode HRTF), BroadcastChannel multi-pestaña, WebRTC DataChannels/Audio serverless y Three.js.'
    },
    en: {
      shortDesc: 'Serverless multiplayer 3D virtual lounge with binaural HRTF spatial audio and WebRTC P2P.',
      purpose: 'Demonstrates 360-degree 3D positional audio where voices and sonic pings pan and attenuate dynamically as avatars walk.',
      architecture: 'Web Audio HRTF panning, BroadcastChannel multi-tab sync, serverless WebRTC DataChannels/Audio streams, and Three.js.'
    },
    stack: ['WebRTC P2P', 'Web Audio HRTF', 'Three.js', 'BroadcastChannel'],
    liveUrl: 'https://jmanuelric8-max.github.io/voxroom-3d/',
    repoUrl: 'https://github.com/jmanuelric8-max/voxroom-3d'
  },
  {
    id: 'navierflow',
    name: 'NavierFlow GPU',
    category: 'gpu',
    flagship: true,
    es: {
      shortDesc: 'Simulador de fluidos Navier-Stokes 2D acelerado en GPU con Túnel de Viento y obstáculos.',
      purpose: 'Simula humo, tinta y corrientes chocando contra obstáculos sólidos para estudiar vórtices aerodinámicos en tiempo real.',
      architecture: '8 Fragment Shaders GLSL con framebuffers ping-pong RGBA16F, confinamiento de vorticidad, proyección de presión Jacobi y sombreado 3D.'
    },
    en: {
      shortDesc: 'GPU-accelerated 2D Navier-Stokes fluid dynamics solver with Wind Tunnel & solid obstacles.',
      purpose: 'Simulates fluids colliding with user-drawn walls to showcase real-time aerodynamics and von Kármán vortex streets.',
      architecture: '8 GLSL fragment shaders with RGBA16F ping-pong FBOs, vorticity confinement, Jacobi pressure solver, and 3D specular shading.'
    },
    stack: ['WebGL2', 'Navier-Stokes', 'GLSL Shaders', 'RGBA16F'],
    liveUrl: 'https://jmanuelric8-max.github.io/navierflow-gpu/',
    repoUrl: 'https://github.com/jmanuelric8-max/navierflow-gpu'
  },
  {
    id: 'neuralvault',
    name: 'NeuralVault AI',
    category: 'ai',
    flagship: false,
    es: {
      shortDesc: 'Estudio de Inteligencia Artificial 100% local en el navegador: Visión y NLP Zero-Shot sin nube.',
      purpose: 'Detecta objetos en fotos y clasifica textos en categorías libres sin enviar ningún dato a servidores externos ni usar API Keys.',
      architecture: 'Transformers.js v3 + ONNX Runtime dentro de un Web Worker aislado con modelos YOLOS-Tiny, DistilBERT y DeBERTa-v3 cacheados offline.'
    },
    en: {
      shortDesc: '100% client-side AI studio for zero-egress Object Detection and Zero-Shot NLP offline.',
      purpose: 'Detects objects in photos and classifies arbitrary text into custom categories strictly inside browser memory.',
      architecture: 'Transformers.js v3 + ONNX Runtime inside an isolated Web Worker running YOLOS-Tiny, DistilBERT, and DeBERTa-v3 with Cache API inspection.'
    },
    stack: ['ONNX Runtime', 'Transformers.js', 'Web Workers', 'Cache API'],
    liveUrl: 'https://jmanuelric8-max.github.io/neuralvault-ai/',
    repoUrl: 'https://github.com/jmanuelric8-max/neuralvault-ai'
  },
  {
    id: 'holowave',
    name: 'HoloWave AI',
    category: 'ai',
    flagship: false,
    es: {
      shortDesc: 'Universo 3D de 3,500 partículas y sintetizador musical controlado por gestos de las manos.',
      purpose: 'Convierte movimientos de manos (o cursor) en música armónica cuantizada y esculturas de partículas cósmicas.',
      architecture: 'MediaPipe HandLandmarker (21 puntos por mano en WASM), Three.js con morphing Galaxia/Esfera/Onda y sintetizador DSP Web Audio con FFT.'
    },
    en: {
      shortDesc: '3,500-particle 3D universe and spatial music synthesizer driven by AI hand gestures.',
      purpose: 'Turns mid-air hand gestures (or cursor input) into quantized harmonic music and morphing 3D particle sculptures.',
      architecture: 'MediaPipe HandLandmarker (21 3D landmarks in WASM), Three.js Galaxy/Sphere/Wave morphing, and Web Audio DSP synth with FFT spectrum.'
    },
    stack: ['MediaPipe AI', 'Three.js', 'Web Audio DSP', 'WASM'],
    liveUrl: 'https://jmanuelric8-max.github.io/holowave-ai/',
    repoUrl: 'https://github.com/jmanuelric8-max/holowave-ai'
  },
  {
    id: 'cyberpersona',
    name: 'CyberPersona 3D',
    category: 'ai',
    flagship: false,
    es: {
      shortDesc: 'Clon holográfico 3D de 478 puntos faciales, 52 expresiones ARKit y modulador de voz Cyborg.',
      purpose: 'Proyecta una malla holográfica interactiva con estética J.A.R.V.I.S. que imita gestos faciales y emite ondas sónicas al hablar.',
      architecture: 'MediaPipe FaceLandmarker + tesselación facial completa en Three.js HDR Bloom + Ring Modulator de voz en Web Audio API.'
    },
    en: {
      shortDesc: '478-point 3D holographic facial clone with 52 ARKit blendshapes and Cyborg Voice DSP.',
      purpose: 'Projects a J.A.R.V.I.S.-style 3D hologram mirroring real-time facial muscles and emitting 3D sonic waves when speaking.',
      architecture: 'MediaPipe FaceLandmarker, full facial tessellation in Three.js HDR Bloom, and Web Audio Ring Modulator voice FX.'
    },
    stack: ['FaceLandmarker', '52 Blendshapes', 'Three.js', 'Voice DSP'],
    liveUrl: 'https://jmanuelric8-max.github.io/cyberpersona-3d/',
    repoUrl: 'https://github.com/jmanuelric8-max/cyberpersona-3d'
  },
  {
    id: 'gravitylab',
    name: 'GravityLab 3D',
    category: 'gpu',
    flagship: false,
    es: {
      shortDesc: 'Simulador astrofísico N-Body con estelas orbitales 3D, colisiones reales y lanzador Slingshot.',
      purpose: 'Permite lanzar planetas o estrellas al espacio para observar órbitas estables, sistemas binarios y fusiones gravitacionales.',
      architecture: 'Integrador Velocity Verlet para conservar energía orbital, colisiones con conservación de momento lineal y Raycasting sobre el plano orbital.'
    },
    en: {
      shortDesc: 'N-Body astrophysics simulator featuring 3D orbital trails, collisions, and a slingshot launcher.',
      purpose: 'Lets users launch planets and stars to explore stable orbits, binary star systems, and gravitational mergers.',
      architecture: 'Velocity Verlet integration for orbital energy conservation, momentum-conserving collisions, and orbital-plane Raycasting.'
    },
    stack: ['Three.js', 'Velocity Verlet', 'HDR Bloom', 'Raycaster'],
    liveUrl: 'https://jmanuelric8-max.github.io/gravitylab-3d/',
    repoUrl: 'https://github.com/jmanuelric8-max/gravitylab-3d'
  },
  {
    id: 'algoforge',
    name: 'AlgoForge',
    category: 'cs',
    flagship: false,
    es: {
      shortDesc: 'Visualizador de algoritmos de grafos y laberintos a 60 FPS con Modo Carrera Dual.',
      purpose: 'Compara cara a cara cómo A*, Dijkstra, BFS y DFS exploran rutas y esquivan tráfico pesado en tiempo real.',
      architecture: 'Binary Min-Heap propio en O(log V), grafos en TypedArrays, generador de laberintos Recursive Backtracker y exportación JSON.'
    },
    en: {
      shortDesc: '60 FPS graph pathfinding and procedural maze engine with Split-Screen Dual Race mode.',
      purpose: 'Benchmarks A*, Dijkstra, BFS, and DFS side by side across weighted terrain and generated mazes.',
      architecture: 'Custom O(log V) Binary Min-Heap, TypedArray graph memory, Recursive Backtracker mazes, and JSON map serialization.'
    },
    stack: ['MinHeap', 'A* / Dijkstra', 'TypedArrays', 'Canvas 2D'],
    liveUrl: 'https://jmanuelric8-max.github.io/algoforge/',
    repoUrl: 'https://github.com/jmanuelric8-max/algoforge'
  },
  {
    id: 'aegis',
    name: 'Aegis Security Auditor',
    category: 'web',
    flagship: false,
    es: {
      shortDesc: 'Auditor Full-Stack de ciberseguridad web, certificados TLS, DNS y vulnerabilidades CVE.',
      purpose: 'Evalúa la seguridad real de cualquier dominio y escanea manifiestos package.json / requirements.txt contra OSV.dev de Google.',
      architecture: 'Node.js + Express endurecido con Helmet CSP, guardia Anti-SSRF (bloqueo de IPs privadas), Cloudflare DoH API, OSV.dev y reportes Markdown.'
    },
    en: {
      shortDesc: 'Full-Stack web security, TLS, DNS-over-HTTPS, and OSV.dev CVE dependency auditor.',
      purpose: 'Evaluates live domain security headers, TLS certificates, and scans package manifests for real CVEs.',
      architecture: 'Hardened Node.js + Express with Helmet CSP, Anti-SSRF IP guard, Cloudflare 1.1.1.1 DoH, Google OSV.dev, and Markdown export.'
    },
    stack: ['Node.js', 'Express', 'Anti-SSRF', 'OSV.dev / DoH'],
    liveUrl: null,
    repoUrl: 'https://github.com/jmanuelric8-max/aegis-security-auditor'
  },
  {
    id: 'kinetik',
    name: 'KINETIK Store',
    category: 'web',
    flagship: false,
    es: {
      shortDesc: 'Catálogo e-commerce responsivo de hardware minimalista con carrito persistente y WhatsApp.',
      purpose: 'Tienda web ligera sin base de datos con búsqueda instantánea, vista rápida en modal y orden directa a WhatsApp.',
      architecture: 'HTML5 semántico, CSS Grid moderno, catálogo JSON externo, renderizado seguro DOM sin innerHTML y persistencia en localStorage.'
    },
    en: {
      shortDesc: 'Responsive minimalist hardware e-commerce catalog with persistent cart & WhatsApp checkout.',
      purpose: 'Lightweight serverless storefront featuring live filtering, accessible quick-view modal, and formatted WhatsApp orders.',
      architecture: 'Semantic HTML5, modern CSS Grid, external JSON catalog, XSS-safe DOM rendering, and localStorage persistence.'
    },
    stack: ['HTML5', 'CSS3 Grid', 'Vanilla JS', 'localStorage'],
    liveUrl: 'https://jmanuelric8-max.github.io/kinetik-store/',
    repoUrl: 'https://github.com/jmanuelric8-max/kinetik-store'
  }
];