import { startConstellationBackground } from './constellation.js';
import { PROJECTS } from './projectsData.js';

// Lista de trabajo dinámica (arranca con los 17 preconfigurados)
let ALL_PROJECTS = [...PROJECTS];

const I18N = {
  es: {
    'nav.projects': 'Proyectos',
    'nav.pillars': 'Especialidades',
    'hero.pill': 'INGENIERÍA DE SOFTWARE · GRÁFICOS GPU · IA',
    'hero.prefix': 'Construyo sistemas desde cero: desde',
    'hero.hl1': 'agujeros negros en GLSL',
    'hero.mid': 'hasta',
    'hero.hl2': 'motores SQL e IA local',
    'hero.sub': 'Soy Jesús. Desarrollo simulaciones físicas en GPU, motores de bases de datos, computación cuántica visual, herramientas de ciberseguridad y experiencias 3D que corren directo en el navegador.',
    'hero.cta': 'Explorar proyectos desarrollados',
    'hero.ctaGh': 'Ver perfil de GitHub',
    'stats.repos': 'Repositorios Públicos',
    'stats.stars': 'Estrellas GitHub',
    'stats.demos': 'Demos Vivas en GPU / Web',
    'stats.templates': 'Plantillas genéricas',
    'pillars.t1': 'WebGL2, GLSL & Three.js',
    'pillars.d1': 'Raytracing relativista de Schwarzschild, solvers Navier-Stokes en framebuffers ping-pong y física orbital N-Body.',
    'pillars.t2': 'Motores, Compiladores & Algoritmos',
    'pillars.d2': 'Lexers/Parsers SQL propios, Árboles B+, simuladores cuánticos complejos, Binary Min-Heaps y layouts Treemap.',
    'pillars.t3': 'Edge AI, WebRTC & Seguridad',
    'pillars.d3': 'Modelos ONNX en Web Workers, MediaPipe en WASM, audio binaural HRTF P2P, defensa anti-SSRF y análisis CVE.',
    'sec.title': 'Laboratorio de Proyectos',
    'cat.all': 'Todos',
    'cat.gpu': 'GPU & Gráficos 3D',
    'cat.cs': 'Sistemas & Ciencia',
    'cat.ai': 'IA & Multimodal',
    'cat.web': 'Seguridad & Web',
    'footer.role': 'Ingeniería de Software, Gráficos y Sistemas'
  },
  en: {
    'nav.projects': 'Projects',
    'nav.pillars': 'Expertise',
    'hero.pill': 'SOFTWARE ENGINEERING · GPU GRAPHICS · EDGE AI',
    'hero.prefix': 'I engineer systems from scratch: from',
    'hero.hl1': 'GLSL black holes',
    'hero.mid': 'to',
    'hero.hl2': 'SQL engines & local AI',
    'hero.sub': 'I am Jesús. I build GPU physics simulations, database engines, visual quantum computing, cybersecurity tools, and 3D experiences that run directly in the browser.',
    'hero.cta': 'Explore engineered projects',
    'hero.ctaGh': 'View GitHub Profile',
    'stats.repos': 'Public Repositories',
    'stats.stars': 'GitHub Stars',
    'stats.demos': 'Live GPU / Web Demos',
    'stats.templates': 'Generic templates',
    'pillars.t1': 'WebGL2, GLSL & Three.js',
    'pillars.d1': 'Schwarzschild relativistic raytracing, ping-pong FBO Navier-Stokes fluid solvers, and N-Body orbital physics.',
    'pillars.t2': 'Engines, Compilers & Algorithms',
    'pillars.d2': 'Custom SQL Lexer/AST parsers, live B+ Trees, complex quantum statevectors, Binary Min-Heaps, and Treemap layouts.',
    'pillars.t3': 'Edge AI, WebRTC & Security',
    'pillars.d3': 'Web Worker ONNX inference, WASM MediaPipe vision, binaural HRTF P2P audio, Anti-SSRF guards, and CVE scanning.',
    'sec.title': 'Engineering Lab',
    'cat.all': 'All',
    'cat.gpu': 'GPU & 3D Graphics',
    'cat.cs': 'Systems & Science',
    'cat.ai': 'AI & Multimodal',
    'cat.web': 'Security & Web',
    'footer.role': 'Software, Graphics & Systems Engineering'
  }
};

const bgCanvas = document.getElementById('bg-canvas');
startConstellationBackground(bgCanvas);

const ghReposEl = document.getElementById('gh-repos');
const ghStarsEl = document.getElementById('gh-stars');
const liveDemosEl = document.getElementById('live-demos-count');
const projectsCountEl = document.getElementById('projects-count');
const projectSearchEl = document.getElementById('project-search');
const categoryBtns = document.querySelectorAll('.cat-btn');
const projectsGridEl = document.getElementById('projects-grid');

const btnLang = document.getElementById('btn-lang');
const btnCmdK = document.getElementById('btn-cmd-k');
const cmdModal = document.getElementById('cmd-modal');
const cmdBackdrop = document.getElementById('cmd-backdrop');
const cmdInput = document.getElementById('cmd-input');
const cmdResults = document.getElementById('cmd-results');

const cliOutput = document.getElementById('cli-output');
const cliForm = document.getElementById('cli-form');
const cliInput = document.getElementById('cli-input');

const modal = document.getElementById('project-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalContent = document.getElementById('modal-content');

const state = {
  lang: 'es',
  category: 'all',
  query: ''
};

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'className') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (v !== null && v !== undefined) node.setAttribute(k, v);
  }
  for (const child of children) {
    if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else if (child) node.appendChild(child);
  }
  return node;
}

function updateStatsCounters() {
  const liveCount = ALL_PROJECTS.filter((p) => p.liveUrl).length;
  if (liveDemosEl) liveDemosEl.textContent = String(liveCount);

  const isEs = state.lang === 'es';
  const ctaBtn = document.querySelector('[data-i18n="hero.cta"]');
  if (ctaBtn) {
    ctaBtn.textContent = isEs
      ? `Explorar los ${ALL_PROJECTS.length} proyectos`
      : `Explore all ${ALL_PROJECTS.length} projects`;
  }
}

function applyLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'es';
  document.documentElement.lang = state.lang;
  const dict = I18N[state.lang];

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });

  projectSearchEl.placeholder =
    state.lang === 'es'
      ? 'Filtrar por nombre o tecnología...'
      : 'Filter by name or stack...';

  btnLang.textContent = state.lang === 'es' ? 'ES → EN' : 'EN → ES';
  updateStatsCounters();
  renderProjects();
}

function openModal(proj) {
  const copy = proj[state.lang] || proj.es;
  const isEs = state.lang === 'es';

  const actions = [
    el('a', {
      className: 'btn btn-ghost',
      href: proj.repoUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
      text: isEs ? 'Ver código en GitHub' : 'View Code on GitHub'
    })
  ];

  if (proj.liveUrl) {
    actions.unshift(
      el('a', {
        className: 'btn btn-primary',
        href: proj.liveUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: isEs ? 'Abrir Demo en Vivo' : 'Launch Live Demo'
      })
    );
  }

  modalContent.replaceChildren(
    el('span', {
      className: `proj-badge ${proj.flagship ? 'flagship' : ''}`,
      text: proj.flagship ? (isEs ? 'PROYECTO INSIGNIA' : 'FLAGSHIP') : proj.category.toUpperCase()
    }),
    el('h2', { id: 'modal-title', text: proj.name }),
    el('div', { className: 'modal-block' }, [
      el('strong', { text: isEs ? '¿Para qué sirve?' : 'What does it solve?' }),
      el('p', { text: copy.purpose })
    ]),
    el('div', { className: 'modal-block' }, [
      el('strong', { text: isEs ? 'Arquitectura e Ingeniería' : 'Architecture & Engineering' }),
      el('p', { text: copy.architecture })
    ]),
    el(
      'div',
      { className: 'tag-row' },
      proj.stack.map((t) => el('span', { className: 'tech-tag', text: t }))
    ),
    el('div', { className: 'proj-actions' }, actions)
  );

  modal.classList.remove('hidden');
  modalBackdrop.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
  modalBackdrop.classList.add('hidden');
}

function renderProjects() {
  const q = state.query.trim().toLowerCase();
  const isEs = state.lang === 'es';

  const filtered = ALL_PROJECTS.filter((p) => {
    const copy = p[state.lang] || p.es;
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      copy.shortDesc.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  projectsCountEl.textContent = isEs
    ? `Mostrando ${filtered.length} de ${ALL_PROJECTS.length} proyectos desarrollados`
    : `Showing ${filtered.length} of ${ALL_PROJECTS.length} engineered projects`;

  if (!filtered.length) {
    projectsGridEl.replaceChildren(
      el('p', {
        className: 'muted',
        text: isEs ? 'Ningún proyecto coincide con esa búsqueda.' : 'No projects match your filter.'
      })
    );
    return;
  }

  const cards = filtered.map((proj) => {
    const copy = proj[state.lang] || proj.es;
    const title = el('h3', { text: proj.name });
    title.addEventListener('click', () => openModal(proj));

    const detailsBtn = el('button', {
      type: 'button',
      className: 'btn btn-ghost',
      text: isEs ? 'Arquitectura' : 'Architecture'
    });
    detailsBtn.addEventListener('click', () => openModal(proj));

    const actions = [];
    if (proj.liveUrl) {
      actions.push(
        el('a', {
          className: 'btn btn-primary',
          href: proj.liveUrl,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: isEs ? 'Demo en vivo' : 'Live Demo'
        })
      );
    }
    actions.push(
      el('a', {
        className: 'btn btn-ghost',
        href: proj.repoUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: 'GitHub'
      }),
      detailsBtn
    );

    return el('article', { className: 'proj-card' }, [
      el('div', { className: 'proj-top' }, [
        el('span', {
          className: `proj-badge ${proj.flagship ? 'flagship' : ''}`,
          text: proj.flagship ? '★ FLAGSHIP' : proj.category.toUpperCase()
        })
      ]),
      title,
      el('p', { className: 'proj-desc', text: copy.shortDesc }),
      el(
        'div',
        { className: 'tag-row' },
        proj.stack.map((t) => el('span', { className: 'tech-tag', text: t }))
      ),
      el('div', { className: 'proj-actions' }, actions)
    ]);
  });

  projectsGridEl.replaceChildren(...cards);
}

// Terminal Interactiva
function printCli(text, cls = '') {
  const line = document.createElement('div');
  line.className = `cli-line ${cls}`;
  line.textContent = text;
  cliOutput.appendChild(line);
  while (cliOutput.children.length > 40) cliOutput.removeChild(cliOutput.firstChild);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

function runCliCommand(raw) {
  const clean = raw.trim();
  if (!clean) return;
  printCli(`$ ${clean}`, 'cmd');

  const parts = clean.toLowerCase().split(/\s+/);
  const cmd = parts[0];
  const arg = parts.slice(1).join(' ');

  if (cmd === 'help') {
    printCli('Comandos: whoami, projects, skills, open <proyecto>, lang <es|en>, clear', 'ok');
    return;
  }

  if (cmd === 'whoami') {
    printCli('Jesús (jmanuelric8-max) · Software, GPU Shaders, Systems & Edge AI Engineer.', 'ok');
    return;
  }

  if (cmd === 'skills') {
    printCli('Core: WebGL2/GLSL, Three.js, JS/Node, SQL Parsers, B+ Trees, Quantum Math, ONNX, AppSec.', 'ok');
    return;
  }

  if (cmd === 'projects') {
    printCli(ALL_PROJECTS.map((p) => p.id).join(' · '), 'ok');
    return;
  }

  if (cmd === 'lang') {
    if (arg === 'en' || arg === 'es') {
      applyLanguage(arg);
      printCli(`Idioma cambiado a: ${arg.toUpperCase()}`, 'ok');
    } else {
      printCli('Uso: lang es | lang en', 'err');
    }
    return;
  }

  if (cmd === 'open') {
    const found = ALL_PROJECTS.find(
      (p) => p.id.includes(arg) || p.name.toLowerCase().includes(arg)
    );
    if (!found) {
      printCli(`No encontré "${arg}". Escribe "projects" para ver nombres.`, 'err');
      return;
    }
    printCli(`Abriendo arquitectura de ${found.name}...`, 'ok');
    openModal(found);
    return;
  }

  if (cmd === 'clear') {
    cliOutput.replaceChildren();
    return;
  }

  printCli(`Comando no reconocido: "${cmd}". Escribe "help".`, 'err');
}

cliForm.addEventListener('submit', (e) => {
  e.preventDefault();
  runCliCommand(cliInput.value);
  cliInput.value = '';
});

// Paleta de Comandos Ctrl+K
function openCmdPalette() {
  cmdModal.classList.remove('hidden');
  cmdBackdrop.classList.remove('hidden');
  cmdInput.value = '';
  renderCmdResults('');
  cmdInput.focus();
}

function closeCmdPalette() {
  cmdModal.classList.add('hidden');
  cmdBackdrop.classList.add('hidden');
}

function renderCmdResults(query) {
  const q = query.trim().toLowerCase();
  const matches = ALL_PROJECTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  ).slice(0, 7);

  const items = matches.map((p) => {
    const btn = el('button', { type: 'button', className: 'cmd-item' }, [
      document.createTextNode(p.name),
      el('span', { text: p.liveUrl ? 'DEMO EN VIVO ↗' : 'GITHUB ↗' })
    ]);
    btn.addEventListener('click', () => {
      closeCmdPalette();
      openModal(p);
    });
    return el('li', {}, [btn]);
  });

  cmdResults.replaceChildren(...items);
}

cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
btnCmdK.addEventListener('click', openCmdPalette);
cmdBackdrop.addEventListener('click', closeCmdPalette);

btnLang.addEventListener('click', () => {
  applyLanguage(state.lang === 'es' ? 'en' : 'es');
});

// AUTODESCUBRIMIENTO EN TIEMPO REAL CON GITHUB API (OPCIÓN 2)
async function syncProjectsWithGitHub() {
  try {
    const res = await fetch('https://api.github.com/users/jmanuelric8-max/repos?per_page=100&sort=created&direction=desc');
    if (!res.ok) return;
    const repos = await res.json();
    if (!Array.isArray(repos)) return;

    // Actualizar contadores de repos y estrellas
    if (ghReposEl) ghReposEl.textContent = String(repos.length);
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    if (ghStarsEl) ghStarsEl.textContent = String(totalStars);

    const ignoredRepos = new Set(['jmanuelric8-max.github.io', 'jmanuelric8-max', 'jesusrsc-toys']);
    const registeredIds = new Set(ALL_PROJECTS.map((p) => p.id));
    let newProjectsFound = 0;

    repos.forEach((repo) => {
      const slug = repo.name.toLowerCase();
      const isAlreadyRegistered =
        registeredIds.has(slug) ||
        ALL_PROJECTS.some((p) => p.repoUrl && p.repoUrl.toLowerCase().includes(slug));

      // Si subiste un proyecto nuevo a GitHub que aún no está en el catálogo, agrégalo al vuelo
      if (!isAlreadyRegistered && !ignoredRepos.has(slug)) {
        ALL_PROJECTS.push({
          id: slug,
          name: repo.name.replace(/[-_]/g, ' ').toUpperCase(),
          category: 'gpu',
          flagship: false,
          es: {
            shortDesc: repo.description || 'Nuevo proyecto de ingeniería de software y gráficos.',
            purpose: 'Proyecto sincronizado automáticamente desde GitHub API.',
            architecture: 'Desarrollado en JavaScript moderno, Three.js / Canvas y desplegado en GitHub Pages.'
          },
          en: {
            shortDesc: repo.description || 'New software and graphics engineering project.',
            purpose: 'Project automatically discovered via live GitHub API sync.',
            architecture: 'Built with modern JavaScript, Three.js / Canvas, and deployed on GitHub Pages.'
          },
          stack: repo.topics && repo.topics.length ? repo.topics : ['JavaScript', 'WebGL', 'GitHub Pages'],
          liveUrl: `https://jmanuelric8-max.github.io/${repo.name}/`,
          repoUrl: repo.html_url
        });
        registeredIds.add(slug);
        newProjectsFound++;
      }
    });

    if (newProjectsFound > 0) {
      printCli(`GitHub Sync: ¡${newProjectsFound} nuevo(s) proyecto(s) autodescubiertos!`, 'ok');
    }

    updateStatsCounters();
    renderProjects();
  } catch (err) {
    console.warn('Modo offline / límite de GitHub API. Usando catálogo estático:', err);
  }
}

categoryBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.dataset.cat;
    renderProjects();
  });
});

projectSearchEl.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderProjects();
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal.classList.contains('hidden')) openCmdPalette();
    else closeCmdPalette();
  } else if (e.key === 'Escape') {
    closeModal();
    closeCmdPalette();
  }
});

// Inicialización de arranque
applyLanguage('es');
updateStatsCounters();
printCli(`Sistema inicializado. ${ALL_PROJECTS.length} proyectos indexados en memoria.`, 'ok');
printCli('Escribe "help" o prueba "open soundstage".');

// Disparo en segundo plano de sincronización con GitHub API
syncProjectsWithGitHub();