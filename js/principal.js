/* =============================================================
   CYBERLAB · js/principal.js
   Lógica común de la plataforma (Integrante 4 · estructura e integración)

   Qué hace este archivo
     1. CONFIG ......... datos de la plataforma y de los 4 módulos
                         (único lugar para cambiar títulos, temas o nombres)
     2. Progreso ....... puntos, módulos completados e insignias
                         (se guardan en localStorage, solo en este navegador)
     3. Interfaz ....... encabezado, pie, avisos y ventana de resultados
     4. Inicio ......... panel principal (index.html)
     5. Módulo ......... contenedor de cada módulo (modulos/moduloN.html)
                         y comunicación con el contenido de cada integrante

   Los integrantes NO editan este archivo: su contenido se comunica
   con la plataforma mediante js/puente.js (ver LEEME.md).
   ============================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. CONFIGURACIÓN
     --------------------------------------------------------- */
  const CONFIG = {
    nombre: 'CYBERLAB',
    lema: 'Aprende a proteger tu mundo digital',
    publico: 'Estudiantes de 10.º a 12.º grado',
    curso: 'Proyecto Final · Informática Educativa',
    institucion: 'Universidad de Panamá',
    // PENDIENTE: escribir los nombres reales del equipo
    equipo: ['Integrante 1', 'Integrante 2', 'Integrante 3', 'Integrante 4'],

    claveAlmacen: 'cyberlab.progreso.v1',
    puntosPorActividad: 20,   // si la actividad no indica sus propios puntos
    puntosPorModulo: 50,      // bono al completar un módulo
    niveles: [
      { desde: 0, nombre: 'Novato digital' },
      { desde: 60, nombre: 'Aprendiz' },
      { desde: 180, nombre: 'Defensor' },
      { desde: 300, nombre: 'Guardián' }
    ],

    modulos: [
      {
        numero: 1,
        titulo: 'Detecta las amenazas digitales',
        corto: 'Amenazas',
        icono: 'bi-envelope-exclamation',
        resumen: 'Reconoce mensajes fraudulentos, suplantaciones de identidad y enlaces sospechosos antes de caer en la trampa.',
        temas: ['Qué es la ciberseguridad', 'Phishing y mensajes fraudulentos', 'Suplantación de identidad', 'Sitios web y enlaces sospechosos'],
        actividad: 'Detector de phishing: analiza mensajes ficticios y encuentra las señales de engaño.',
        autor: 'Integrante 1 · Pedagogía y contenido',
        insignia: { id: 'modulo-1', nombre: 'Detective digital', icono: 'bi-search' }
      },
      {
        numero: 2,
        titulo: 'Protege tus cuentas',
        corto: 'Cuentas',
        icono: 'bi-shield-lock',
        resumen: 'Crea contraseñas difíciles de adivinar, activa la verificación en dos pasos y mantén tus accesos bajo control.',
        temas: ['Creación de contraseñas seguras', 'Autenticación multifactor (MFA)', 'Protección de cuentas personales', 'Recuperación y seguridad de accesos'],
        actividad: 'Simulador de seguridad de cuentas: desafío de contraseñas y activación de MFA.',
        autor: 'Integrante 2 · Desarrollo interactivo',
        insignia: { id: 'modulo-2', nombre: 'Guardián de cuentas', icono: 'bi-key-fill' }
      },
      {
        numero: 3,
        titulo: 'Cuida tu identidad digital',
        corto: 'Identidad',
        icono: 'bi-fingerprint',
        resumen: 'Descubre qué dice de ti tu huella digital y decide con criterio qué compartir en redes sociales.',
        temas: ['Datos personales y privacidad', 'Huella digital', 'Configuración de privacidad', 'Riesgos de compartir información en redes sociales'],
        actividad: 'Situaciones ficticias: decide qué información es seguro compartir.',
        autor: 'Integrante 3 · Privacidad y recursos',
        insignia: { id: 'modulo-3', nombre: 'Identidad protegida', icono: 'bi-person-check-fill' }
      },
      {
        numero: 4,
        titulo: 'Aprende a reaccionar ante un ciberataque',
        corto: 'Reacciona',
        icono: 'bi-life-preserver',
        resumen: 'Aprende qué hacer, paso a paso, cuando una cuenta ha sido comprometida y cómo reportar el incidente.',
        temas: ['Qué hacer ante una cuenta comprometida', 'Reconocimiento de actividades sospechosas', 'Reporte de incidentes', 'Medidas básicas de recuperación y prevención'],
        actividad: 'Caso simulado: ayuda a recuperar una cuenta que ha sido comprometida.',
        autor: 'Integrante 4 · Integración y evaluación',
        insignia: { id: 'modulo-4', nombre: 'Respuesta rápida', icono: 'bi-lightning-charge-fill' }
      }
    ]
  };

  const PAGINA = document.body.dataset.pagina || 'inicio';   // "inicio" | "modulo"
  const RAIZ = document.body.dataset.raiz || '.';            // "." en index, ".." en modulos/
  const ruta = (destino) => `${RAIZ}/${destino}`;

  function esc(texto) {
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  /* ---------------------------------------------------------
     2. PROGRESO DEL ESTUDIANTE
     --------------------------------------------------------- */
  const almacen = {
    memoria: null, // respaldo si el navegador bloquea localStorage
    leer() {
      try {
        const texto = localStorage.getItem(CONFIG.claveAlmacen);
        if (texto) return JSON.parse(texto);
      } catch (e) { /* sin acceso a localStorage */ }
      return this.memoria;
    },
    escribir(datos) {
      this.memoria = datos;
      try { localStorage.setItem(CONFIG.claveAlmacen, JSON.stringify(datos)); } catch (e) { /* idem */ }
    },
    borrar() {
      this.memoria = null;
      try { localStorage.removeItem(CONFIG.claveAlmacen); } catch (e) { /* idem */ }
    }
  };

  function cargarProgreso() {
    const p = Object.assign({ alias: '', puntos: 0, modulos: {}, insignias: {} }, almacen.leer() || {});
    CONFIG.modulos.forEach((m) => {
      p.modulos[m.numero] = Object.assign({ visitado: false, completado: false, actividades: {} }, p.modulos[m.numero]);
    });
    return p;
  }

  let progreso = cargarProgreso();

  function guardar() {
    progreso.actualizado = new Date().toISOString();
    almacen.escribir(progreso);
    refrescar();
  }

  const ESTADOS = {
    pendiente: { texto: 'No iniciado', icono: 'bi-circle' },
    curso: { texto: 'En curso', icono: 'bi-hourglass-split' },
    completado: { texto: 'Completado', icono: 'bi-check-circle-fill' }
  };

  function estadoModulo(numero) {
    const m = progreso.modulos[numero];
    if (m.completado) return 'completado';
    if (m.visitado || Object.keys(m.actividades).length) return 'curso';
    return 'pendiente';
  }

  function etiquetaEstado(numero) {
    const e = estadoModulo(numero);
    return `<span class="cl-estado cl-estado--${e}"><i class="bi ${ESTADOS[e].icono}" aria-hidden="true"></i>${ESTADOS[e].texto}</span>`;
  }

  const modulosCompletados = () => CONFIG.modulos.filter((m) => progreso.modulos[m.numero].completado).length;

  function nivel(puntos) {
    let actual = CONFIG.niveles[0];
    let siguiente = null;
    CONFIG.niveles.forEach((n, i) => {
      if (puntos >= n.desde) { actual = n; siguiente = CONFIG.niveles[i + 1] || null; }
    });
    return { actual, siguiente };
  }

  function catalogoInsignias() {
    const lista = [
      { id: 'primer-paso', nombre: 'Primer paso', descripcion: 'Entraste a tu primer módulo.', icono: 'bi-flag-fill' },
      { id: 'identidad-secreta', nombre: 'Identidad secreta', descripcion: 'Elegiste un alias en vez de tu nombre real.', icono: 'bi-incognito' },
      ...CONFIG.modulos.map((m) => Object.assign({ descripcion: `Completaste el Módulo ${m.numero}.` }, m.insignia)),
      { id: 'mision-cumplida', nombre: 'Misión cumplida', descripcion: 'Completaste los cuatro módulos.', icono: 'bi-trophy-fill' }
    ];
    // Insignias especiales que otorgan los integrantes desde sus actividades
    Object.keys(progreso.insignias).forEach((id) => {
      if (!lista.some((i) => i.id === id)) lista.push(Object.assign({ id, especial: true }, progreso.insignias[id]));
    });
    return lista;
  }

  function otorgarInsignia(def) {
    if (!def || !def.id || progreso.insignias[def.id]) return false;
    progreso.insignias[def.id] = {
      nombre: String(def.nombre || 'Insignia especial').slice(0, 40),
      descripcion: String(def.descripcion || '').slice(0, 120),
      icono: /^bi-[a-z0-9-]+$/.test(def.icono || '') ? def.icono : 'bi-award-fill',
      fecha: new Date().toISOString()
    };
    notificar(`¡Nueva insignia: ${progreso.insignias[def.id].nombre}!`, 'logro', 'bi-award-fill');
    return true;
  }

  function registrarActividad(numero, datos) {
    const m = progreso.modulos[numero];
    if (!m) return;
    const id = String(datos.id || 'actividad').slice(0, 60);
    let puntos = Number(datos.puntos);
    if (!Number.isFinite(puntos)) {
      const total = Number(datos.total);
      const puntaje = Number(datos.puntaje);
      puntos = total > 0 && Number.isFinite(puntaje)
        ? CONFIG.puntosPorActividad * Math.min(1, Math.max(0, puntaje / total))
        : CONFIG.puntosPorActividad;
    }
    puntos = Math.round(Math.min(Math.max(puntos, 0), 200));

    // Solo cuenta la mejor puntuación de cada actividad (repetir no infla los puntos)
    const anterior = m.actividades[id];
    const mejor = anterior ? Math.max(anterior.puntos, puntos) : puntos;
    const ganados = mejor - (anterior ? anterior.puntos : 0);
    m.actividades[id] = {
      puntos: mejor,
      puntaje: datos.puntaje ?? null,
      total: datos.total ?? null,
      intentos: (anterior ? anterior.intentos : 0) + 1,
      fecha: new Date().toISOString()
    };
    m.visitado = true;
    if (ganados > 0) {
      progreso.puntos += ganados;
      notificar(`+${ganados} puntos`, 'puntos', 'bi-star-fill');
    }
    guardar();
  }

  function completarModulo(numero) {
    const m = progreso.modulos[numero];
    if (!m || m.completado) return;
    m.completado = true;
    m.visitado = true;
    progreso.puntos += CONFIG.puntosPorModulo;
    notificar(`¡Módulo ${numero} completado! +${CONFIG.puntosPorModulo} puntos`, 'exito', 'bi-check-circle-fill');
    const def = CONFIG.modulos.find((x) => x.numero === numero);
    otorgarInsignia(Object.assign({ descripcion: `Completaste el Módulo ${numero}.` }, def.insignia));
    if (modulosCompletados() === CONFIG.modulos.length) {
      otorgarInsignia(catalogoInsignias().find((i) => i.id === 'mision-cumplida'));
    }
    guardar();
  }

  /* ---------------------------------------------------------
     3. INTERFAZ COMÚN
     --------------------------------------------------------- */
  function pintarEncabezado() {
    const cont = document.getElementById('cl-encabezado');
    if (!cont) return;
    const actual = PAGINA === 'modulo' ? Number(document.body.dataset.modulo) : 0;
    const enlaces = CONFIG.modulos.map((m) => `
      <li class="nav-item">
        <a class="nav-link" href="${ruta(`modulos/modulo${m.numero}.html`)}"${m.numero === actual ? ' aria-current="page"' : ''}>
          <span class="cl-nav-num" aria-hidden="true">${m.numero}</span>${esc(m.corto)}<span class="visually-hidden">: Módulo ${m.numero}</span>
        </a>
      </li>`).join('');

    cont.innerHTML = `
      <a class="cl-saltar" href="#contenido-principal">Saltar al contenido</a>
      <nav class="navbar navbar-expand-lg navbar-dark cl-navbar" aria-label="Navegación principal">
        <div class="container">
          <a class="navbar-brand cl-marca" href="${ruta('index.html')}">
            <img src="${ruta('recursos/imagenes/logo.svg')}" alt="" width="32" height="32">CYBER<span>LAB</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#cl-menu"
                  aria-controls="cl-menu" aria-expanded="false" aria-label="Abrir menú">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="cl-menu">
            <ul class="navbar-nav me-auto">
              <li class="nav-item">
                <a class="nav-link" href="${ruta('index.html')}"${PAGINA === 'inicio' ? ' aria-current="page"' : ''}>Inicio</a>
              </li>
              ${enlaces}
            </ul>
            <a class="cl-chip-puntos" href="${ruta('index.html#logros')}">
              <i class="bi bi-star-fill" aria-hidden="true"></i><span data-cl="puntos">0</span> pts
              <span class="visually-hidden">— ver mis logros</span>
            </a>
          </div>
        </div>
      </nav>`;
  }

  function pintarPie() {
    const cont = document.getElementById('cl-pie');
    if (!cont) return;
    cont.innerHTML = `
      <div class="container">
        <div class="row g-4">
          <div class="col-md-5">
            <p class="cl-marca mb-2">CYBER<span>LAB</span></p>
            <p class="mb-0">${esc(CONFIG.lema)}. Plataforma educativa de ciberseguridad para ${esc(CONFIG.publico.toLowerCase())}.</p>
          </div>
          <div class="col-md-4">
            <p class="cl-pie-titulo">Proyecto</p>
            <p class="mb-0">${esc(CONFIG.curso)}<br>${esc(CONFIG.institucion)}</p>
          </div>
          <div class="col-md-3">
            <p class="cl-pie-titulo">Equipo</p>
            <ul class="list-unstyled mb-0">${CONFIG.equipo.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
          </div>
        </div>
        <p class="cl-pie-nota">
          Todos los mensajes, personajes y casos de esta plataforma son ficticios y tienen fines educativos.
          Nunca escribas aquí contraseñas ni datos personales reales.
        </p>
      </div>`;
  }

  function notificar(texto, tipo, icono) {
    let zona = document.getElementById('cl-toasts');
    if (!zona) {
      zona = document.createElement('div');
      zona.id = 'cl-toasts';
      zona.className = 'cl-toasts';
      zona.setAttribute('role', 'status');
      zona.setAttribute('aria-live', 'polite');
      document.body.appendChild(zona);
    }
    const aviso = document.createElement('div');
    aviso.className = `cl-toast cl-toast--${tipo || 'info'}`;
    aviso.innerHTML = `<i class="bi ${icono || 'bi-info-circle-fill'}" aria-hidden="true"></i><span></span>`;
    aviso.querySelector('span').textContent = texto;
    zona.appendChild(aviso);
    setTimeout(() => {
      aviso.classList.add('cl-toast--sale');
      setTimeout(() => aviso.remove(), 350);
    }, 4200);
  }

  function mostrarResultado(datos) {
    const d = datos || {};
    const tipo = ['exito', 'error', 'info'].includes(d.tipo) ? d.tipo : 'info';
    const iconos = { exito: 'bi-check-lg', error: 'bi-x-lg', info: 'bi-info-lg' };

    if (!window.bootstrap) { notificar(d.titulo || d.mensaje || '', tipo === 'error' ? 'error' : 'info'); return; }

    let el = document.getElementById('cl-modal-resultado');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cl-modal-resultado';
      el.className = 'modal fade';
      el.tabIndex = -1;
      el.setAttribute('aria-labelledby', 'cl-modal-titulo');
      el.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content text-center p-3">
            <div class="modal-body">
              <div class="cl-resultado-icono" aria-hidden="true"><i class="bi"></i></div>
              <h2 class="h4 fw-bold" id="cl-modal-titulo"></h2>
              <p class="mb-2" data-cl="mensaje"></p>
              <p class="cl-resultado-puntos mb-0" data-cl="puntos-resultado"></p>
            </div>
            <div class="modal-footer border-0 justify-content-center pt-0">
              <button type="button" class="btn btn-cl px-4" data-bs-dismiss="modal">Continuar</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(el);
    }
    el.querySelector('.modal-content').className = `modal-content text-center p-3 cl-resultado--${tipo}`;
    el.querySelector('.cl-resultado-icono i').className = `bi ${iconos[tipo]}`;
    el.querySelector('#cl-modal-titulo').textContent = d.titulo || 'Resultado';
    el.querySelector('[data-cl="mensaje"]').textContent = d.mensaje || '';
    el.querySelector('[data-cl="puntos-resultado"]').textContent = d.puntos ? `+${d.puntos} puntos` : '';
    window.bootstrap.Modal.getOrCreateInstance(el).show();
  }

  /* Vuelve a dibujar lo que depende del progreso */
  function refrescar() {
    document.querySelectorAll('[data-cl="puntos"]').forEach((el) => { el.textContent = progreso.puntos; });
    if (PAGINA === 'inicio') {
      pintarPanel();
      pintarModulos();
      pintarInsignias();
      actualizarBotonContinuar();
    }
    if (PAGINA === 'modulo') {
      const estado = document.querySelector('[data-cl="estado-modulo"]');
      if (estado) estado.innerHTML = etiquetaEstado(Number(document.body.dataset.modulo));
    }
  }

  /* ---------------------------------------------------------
     4. INICIO (index.html)
     --------------------------------------------------------- */
  function pintarPanel() {
    const cont = document.getElementById('cl-panel');
    if (!cont) return;
    const hechos = modulosCompletados();
    const total = CONFIG.modulos.length;
    const porcentaje = Math.round((hechos / total) * 100);
    const { actual, siguiente } = nivel(progreso.puntos);
    const catalogo = catalogoInsignias();
    const ganadas = catalogo.filter((i) => progreso.insignias[i.id]).length;

    cont.innerHTML = `
      <div class="d-flex align-items-center gap-3 mb-4">
        <div class="cl-avatar" aria-hidden="true"><i class="bi bi-person-badge"></i></div>
        <div class="flex-grow-1">
          <p class="cl-panel-etiqueta mb-0">Panel del agente</p>
          <p class="h5 mb-0">Hola, agente${progreso.alias ? ` <strong>${esc(progreso.alias)}</strong>` : ''}</p>
        </div>
        <a class="cl-panel-enlace" href="#perfil">${progreso.alias ? 'Cambiar alias' : 'Elegir alias'}</a>
      </div>

      <div class="d-flex justify-content-between small mb-1">
        <span>Progreso general</span><span>${hechos} de ${total} módulos</span>
      </div>
      <div class="progress cl-progreso" role="progressbar" aria-label="Progreso general"
           aria-valuenow="${porcentaje}" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-bar" style="width: ${porcentaje}%"></div>
      </div>

      <div class="row g-2 text-center my-3">
        <div class="col-4"><div class="cl-dato"><span class="cl-dato-num">${progreso.puntos}</span><span class="cl-dato-txt">puntos</span></div></div>
        <div class="col-4"><div class="cl-dato"><span class="cl-dato-num cl-dato-num--texto">${esc(actual.nombre)}</span><span class="cl-dato-txt">nivel</span></div></div>
        <div class="col-4"><div class="cl-dato"><span class="cl-dato-num">${ganadas}/${catalogo.length}</span><span class="cl-dato-txt">insignias</span></div></div>
      </div>
      <p class="cl-panel-nota">${siguiente
        ? `Te faltan <strong>${siguiente.desde - progreso.puntos} puntos</strong> para el nivel ${esc(siguiente.nombre)}.`
        : '¡Alcanzaste el nivel máximo!'}</p>

      <ul class="cl-checklist">${CONFIG.modulos.map((m) => {
        const e = estadoModulo(m.numero);
        return `
        <li class="cl-checklist-item--${e}">
          <a href="${ruta(`modulos/modulo${m.numero}.html`)}">
            <i class="bi ${ESTADOS[e].icono}" aria-hidden="true"></i>
            <span>${m.numero}. ${esc(m.titulo)}</span>
            <span class="visually-hidden">(${ESTADOS[e].texto})</span>
          </a>
        </li>`;
      }).join('')}</ul>`;
  }

  function pintarModulos() {
    const cont = document.getElementById('cl-lista-modulos');
    if (!cont) return;
    cont.innerHTML = CONFIG.modulos.map((m) => {
      const e = estadoModulo(m.numero);
      const boton = { completado: 'Repasar', curso: 'Continuar', pendiente: 'Entrar al módulo' }[e];
      return `
      <div class="col-md-6 col-xl-3">
        <article class="cl-card cl-modulo-card cl-m${m.numero}">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="cl-modulo-icono" aria-hidden="true"><i class="bi ${m.icono}"></i></div>
            ${etiquetaEstado(m.numero)}
          </div>
          <p class="cl-eyebrow cl-eyebrow--modulo mb-1">Módulo ${m.numero}</p>
          <h3 class="h5 fw-bold">${esc(m.titulo)}</h3>
          <p class="small text-secondary">${esc(m.resumen)}</p>
          <ul class="cl-temas">${m.temas.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <a class="btn btn-cl-modulo mt-auto" href="${ruta(`modulos/modulo${m.numero}.html`)}">
            ${boton}<span class="visually-hidden">: Módulo ${m.numero}</span>
            <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
          </a>
        </article>
      </div>`;
    }).join('');
  }

  function pintarInsignias() {
    const cont = document.getElementById('cl-lista-insignias');
    if (!cont) return;
    cont.innerHTML = catalogoInsignias().map((i) => {
      const ganada = Boolean(progreso.insignias[i.id]);
      const clases = ['cl-insignia', ganada ? 'cl-insignia--ganada' : 'cl-insignia--bloqueada', i.especial ? 'cl-insignia--especial' : ''].join(' ');
      return `
      <div class="col-6 col-sm-4 col-xl-3">
        <div class="${clases}">
          ${ganada ? '' : '<i class="bi bi-lock-fill cl-insignia-candado" aria-hidden="true"></i>'}
          <div class="cl-insignia-icono" aria-hidden="true"><i class="bi ${i.icono || 'bi-award-fill'}"></i></div>
          <p class="cl-insignia-nombre">${esc(i.nombre)}</p>
          <p class="cl-insignia-desc">${esc(i.descripcion)}</p>
          <span class="visually-hidden">${ganada ? 'Obtenida' : 'Bloqueada'}</span>
        </div>
      </div>`;
    }).join('');
  }

  function actualizarBotonContinuar() {
    const boton = document.getElementById('cl-btn-continuar');
    if (!boton) return;
    const pendiente = CONFIG.modulos.find((m) => !progreso.modulos[m.numero].completado);
    const empezo = CONFIG.modulos.some((m) => estadoModulo(m.numero) !== 'pendiente');
    if (!pendiente) {
      boton.href = '#logros';
      boton.innerHTML = 'Ver mis logros <i class="bi bi-trophy ms-1" aria-hidden="true"></i>';
    } else {
      boton.href = ruta(`modulos/modulo${pendiente.numero}.html`);
      boton.innerHTML = `${empezo ? 'Continuar' : 'Comenzar'}: Módulo ${pendiente.numero} <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>`;
    }
  }

  function validarAlias(alias) {
    if (alias.length < 3) return 'Usa al menos 3 caracteres.';
    if (alias.includes('@')) return 'Eso parece un correo. Usa un alias que no revele tus datos.';
    if (/\d{6,}/.test(alias)) return 'Tiene muchos números seguidos (¿un teléfono o una cédula?). Evita datos personales.';
    if (!/^[\p{L}\p{N} _.-]+$/u.test(alias)) return 'Usa solo letras, números, espacios, guiones o puntos.';
    return '';
  }

  function prepararPerfil() {
    const form = document.getElementById('cl-form-alias');
    const campo = document.getElementById('cl-alias');
    const ayuda = document.getElementById('cl-alias-ayuda');
    if (form && campo && ayuda) {
      campo.value = progreso.alias;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const alias = campo.value.trim();
        const error = validarAlias(alias);
        campo.classList.toggle('is-invalid', Boolean(error));
        ayuda.className = `small mt-2 mb-0 ${error ? 'text-danger' : 'text-success'}`;
        if (error) { ayuda.textContent = error; return; }
        progreso.alias = alias;
        otorgarInsignia(catalogoInsignias().find((i) => i.id === 'identidad-secreta'));
        guardar();
        ayuda.textContent = `Listo, agente ${alias}. Tu alias quedó guardado en este navegador.`;
      });
    }

    // Reiniciar en dos clics (sin ventanas emergentes)
    const reiniciar = document.getElementById('cl-btn-reiniciar');
    if (reiniciar) {
      const textoOriginal = reiniciar.innerHTML;
      let confirmando = null;
      reiniciar.addEventListener('click', () => {
        if (!confirmando) {
          reiniciar.innerHTML = '¿Seguro? Haz clic otra vez para borrar todo';
          reiniciar.classList.replace('btn-outline-secondary', 'btn-danger');
          confirmando = setTimeout(() => {
            reiniciar.innerHTML = textoOriginal;
            reiniciar.classList.replace('btn-danger', 'btn-outline-secondary');
            confirmando = null;
          }, 4000);
          return;
        }
        clearTimeout(confirmando);
        confirmando = null;
        almacen.borrar();
        progreso = cargarProgreso();
        if (campo) campo.value = '';
        reiniciar.innerHTML = textoOriginal;
        reiniciar.classList.replace('btn-danger', 'btn-outline-secondary');
        refrescar();
        notificar('Progreso reiniciado.', 'info', 'bi-arrow-counterclockwise');
      });
    }
  }

  /* ---------------------------------------------------------
     5. PÁGINA DE MÓDULO (modulos/moduloN.html)
     --------------------------------------------------------- */
  function pintarModulo() {
    const numero = Number(document.body.dataset.modulo);
    const m = CONFIG.modulos.find((x) => x.numero === numero);
    const main = document.getElementById('contenido-principal');
    if (!m || !main) return;

    const anterior = CONFIG.modulos.find((x) => x.numero === numero - 1);
    const siguiente = CONFIG.modulos.find((x) => x.numero === numero + 1);
    document.title = `Módulo ${numero} · ${m.titulo} — CYBERLAB`;

    main.innerHTML = `
      <section class="cl-modulo-hero cl-m${numero}">
        <div class="container">
          <nav aria-label="Ruta de navegación">
            <ol class="breadcrumb cl-migas">
              <li class="breadcrumb-item"><a href="${ruta('index.html')}">Inicio</a></li>
              <li class="breadcrumb-item"><a href="${ruta('index.html#modulos')}">Módulos</a></li>
              <li class="breadcrumb-item active" aria-current="page">Módulo ${numero}</li>
            </ol>
          </nav>
          <div class="d-flex align-items-center gap-3 mb-3">
            <div class="cl-modulo-icono cl-modulo-icono--grande" aria-hidden="true"><i class="bi ${m.icono}"></i></div>
            <div>
              <p class="cl-eyebrow mb-1">Módulo ${numero} de ${CONFIG.modulos.length}</p>
              <h1 class="h2 fw-bold mb-0">${esc(m.titulo)}</h1>
            </div>
          </div>
          <p class="lead cl-modulo-resumen">${esc(m.resumen)}</p>
          <ul class="cl-chips" aria-label="Temas del módulo">${m.temas.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="cl-modulo-meta">
            <span data-cl="estado-modulo"></span>
            <span><i class="bi bi-controller" aria-hidden="true"></i>${esc(m.actividad)}</span>
            <span><i class="bi bi-people" aria-hidden="true"></i>Elaborado por: ${esc(m.autor)}</span>
          </div>
        </div>
      </section>

      <section class="container cl-modulo-cuerpo cl-m${numero}" aria-label="Contenido del módulo">
        <div class="cl-marco-zona" id="cl-marco-zona">
          <div class="cl-marco-cargando" id="cl-marco-cargando">
            <div class="spinner-border" aria-hidden="true"></div>
            <span>Cargando el contenido del módulo…</span>
          </div>
        </div>

        <nav class="cl-nav-modulos" aria-label="Navegación entre módulos">
          ${anterior
            ? `<a class="cl-nav-modulo" href="modulo${anterior.numero}.html"><i class="bi bi-arrow-left" aria-hidden="true"></i><span><small>Anterior</small>Módulo ${anterior.numero} · ${esc(anterior.titulo)}</span></a>`
            : `<a class="cl-nav-modulo" href="${ruta('index.html')}"><i class="bi bi-house" aria-hidden="true"></i><span><small>Volver</small>Panel principal</span></a>`}
          ${siguiente
            ? `<a class="cl-nav-modulo cl-nav-modulo--sig" href="modulo${siguiente.numero}.html"><span><small>Siguiente</small>Módulo ${siguiente.numero} · ${esc(siguiente.titulo)}</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>`
            : `<a class="cl-nav-modulo cl-nav-modulo--sig" href="${ruta('index.html#logros')}"><span><small>Final</small>Ver mis logros</span><i class="bi bi-trophy" aria-hidden="true"></i></a>`}
        </nav>
      </section>`;

    // Registrar la visita
    progreso.modulos[numero].visitado = true;
    otorgarInsignia(catalogoInsignias().find((i) => i.id === 'primer-paso'));
    guardar();

    cargarContenido(numero, m);
  }

  /* El contenido de cada integrante se carga en un <iframe>.
     Así cada quien trabaja en su propia carpeta sin romper los estilos
     ni el código de los demás, y funciona incluso abriendo el archivo
     con doble clic (sin servidor). */
  function cargarContenido(numero, m) {
    const zona = document.getElementById('cl-marco-zona');
    const cargando = document.getElementById('cl-marco-cargando');
    const marco = document.createElement('iframe');
    let conPuente = false;

    marco.className = 'cl-marco';
    marco.title = `Contenido del Módulo ${numero}: ${m.titulo}`;
    marco.src = ruta(`integrantes/modulo${numero}/contenido.html`);

    const ocultarCarga = () => { cargando.hidden = true; };

    // Mensajes que envía js/puente.js desde el contenido del integrante
    window.addEventListener('message', (evento) => {
      if (evento.source !== marco.contentWindow) return;        // solo nuestro iframe
      const msg = evento.data;
      if (!msg || msg.cyberlab !== true || typeof msg.tipo !== 'string') return;
      const d = msg.datos || {};
      conPuente = true;

      switch (msg.tipo) {
        case 'listo':
          ocultarCarga();
          break;
        case 'altura':
          marco.style.height = `${Math.max(240, Math.ceil(Number(d.altura) || 0))}px`;
          break;
        case 'actividad':
          registrarActividad(numero, d);
          break;
        case 'completarModulo':
          completarModulo(numero);
          break;
        case 'insignia':
          if (otorgarInsignia({ id: `m${numero}-${String(d.id || '').slice(0, 40)}`, nombre: d.nombre, icono: d.icono, descripcion: d.descripcion })) guardar();
          break;
        case 'notificar':
          notificar(String(d.mensaje || '').slice(0, 160), d.tipo === 'error' ? 'error' : 'info');
          break;
        case 'resultado':
          mostrarResultado(d);
          break;
        case 'desplazar': {
          const y = marco.getBoundingClientRect().top + window.scrollY + (Number(d.y) || 0) - 84;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          break;
        }
        default:
          break;
      }
    });

    marco.addEventListener('load', () => {
      ocultarCarga();
      // Respaldo por si el contenido no incluye js/puente.js
      setTimeout(() => {
        if (conPuente) return;
        try {
          marco.style.height = `${marco.contentDocument.documentElement.scrollHeight}px`;
        } catch (e) {
          marco.style.height = '1400px';
        }
        console.warn(`[CYBERLAB] El contenido del Módulo ${numero} no cargó js/puente.js: la altura no se ajustará sola y no se registrarán puntos.`);
      }, 1500);
    });

    zona.appendChild(marco);
  }

  /* ---------------------------------------------------------
     INICIO DE LA APLICACIÓN
     --------------------------------------------------------- */
  function iniciar() {
    pintarEncabezado();
    pintarPie();
    if (PAGINA === 'inicio') prepararPerfil();
    if (PAGINA === 'modulo') pintarModulo();
    refrescar();
  }

  // Si el estudiante tiene la plataforma abierta en otra pestaña, sincroniza
  window.addEventListener('storage', (e) => {
    if (e.key === CONFIG.claveAlmacen) { progreso = cargarProgreso(); refrescar(); }
  });

  // Acceso para páginas futuras de la plataforma (p. ej., evaluación final)
  window.CyberLabPlataforma = {
    config: CONFIG,
    obtenerProgreso: () => JSON.parse(JSON.stringify(progreso)),
    registrarActividad,
    completarModulo,
    otorgarInsignia: (def) => { if (otorgarInsignia(def)) guardar(); },
    notificar,
    mostrarResultado
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
