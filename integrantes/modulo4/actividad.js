/* =============================================================
   MÓDULO 4 · actividad.js — Integrante 4 (Integración y evaluación)
   -------------------------------------------------------------
   Pensado para adolescentes: poco texto, mucha interacción.

   1. Lección interactiva
        · Tarjetas que se voltean (temas 1 y 3)
        · Juego "¿Normal o sospechoso?"  → registrarActividad('juego-senales')
        · Juego "¿Mito o realidad?"      → registrarActividad('mito-realidad')
   2. Misión "Recupera la cuenta de Leo" (5 candados)
        → registrarActividad('mision-cuenta-comprometida') + completarModulo()
   3. Evaluación final: 12 preguntas, una a la vez, nota de 1.0 a 5.0
        → registrarActividad('evaluacion-final')

   Todo el contenido es ficticio. El texto se inserta con
   textContent (nunca como HTML).
   ============================================================= */
(function () {
  'use strict';

  /* =========================================================
     UTILIDADES
     ========================================================= */
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined && texto !== null) el.textContent = texto;
    return el;
  }

  function icono(clase) {
    const i = crear('i', `bi ${clase}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
  }

  function boton(clase, texto) {
    const b = crear('button', clase, texto);
    b.type = 'button';
    return b;
  }

  // Mezcla una copia del arreglo (para que la respuesta correcta no esté siempre en el mismo lugar)
  function mezclar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  // Desplaza hasta un elemento. Dentro de la plataforma el contenido no tiene
  // barra propia: un enlace interno hace que puente.js pida el desplazamiento.
  function irA(id) {
    const enlace = document.createElement('a');
    enlace.href = `#${id}`;
    enlace.hidden = true;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
  }

  // Línea corta de retroalimentación (✓ / ✗ + texto)
  function retro(bien, texto) {
    const p = crear('p', `m4-retro ${bien ? 'm4-retro--bien' : 'm4-retro--mal'}`);
    p.append(icono(bien ? 'bi-check-circle-fill' : 'bi-x-circle-fill'), crear('span', '', texto));
    return p;
  }

  /* =========================================================
     1. LECCIÓN INTERACTIVA
     ========================================================= */

  /* ---------- Tarjetas que se voltean ---------- */
  document.querySelectorAll('.m4-tarjeta').forEach((t) => {
    t.addEventListener('click', () => {
      const volteada = t.classList.toggle('m4-tarjeta--volteada');
      t.setAttribute('aria-pressed', String(volteada));
    });
  });

  /* ---------- Juego: ¿Normal o sospechoso? ---------- */
  const SENALES = [
    { app: 'SocialApp', icono: 'bi-shield-exclamation', texto: 'Código de verificación: 482 913', hora: '3:12 a. m.', sospechoso: true, explicacion: 'No lo pediste: alguien tiene tu clave y está intentando entrar.' },
    { app: 'SocialApp', icono: 'bi-person-plus', texto: 'Ana (tu compañera) comenzó a seguirte', hora: '4:30 p. m.', sospechoso: false, explicacion: 'Normal: es alguien que conoces.' },
    { app: 'Correo', icono: 'bi-envelope-exclamation', texto: 'Tu correo de recuperación cambió a l.e.o.09@mail-x.com', hora: '3:15 a. m.', sospechoso: true, explicacion: 'Si tú no lo cambiaste, el intruso quiere quedarse con tu cuenta.' },
    { app: 'SocialApp', icono: 'bi-phone', texto: 'Nuevo inicio de sesión: tu celular nuevo · Panamá', hora: 'Ahora', sospechoso: false, explicacion: 'Normal si eres tú estrenando celular. Igual revisa estos avisos.' },
    { app: 'SocialApp', icono: 'bi-send', texto: 'Enviaste a 48 contactos: “Gané $500, entra aquí 👉”', hora: '3:20 a. m.', sospechoso: true, explicacion: 'Tú no lo enviaste: el atacante usa tu cuenta para engañar a tus amigos.' },
    { app: 'Tienda de apps', icono: 'bi-arrow-down-circle', texto: 'Actualización disponible para SocialApp', hora: '9:00 a. m.', sospechoso: false, explicacion: 'Normal: actualizar desde la tienda oficial te protege.' }
  ];

  const zonaSenales = document.getElementById('m4-juego-senales');
  if (zonaSenales) iniciarJuegoSenales(zonaSenales);

  function iniciarJuegoSenales(zona) {
    let n = 0;
    let aciertos = 0;

    function pintar() {
      zona.replaceChildren();
      if (n === SENALES.length) { terminar(); return; }
      const s = SENALES[n];

      zona.appendChild(crear('span', 'm4-contador', `${n + 1} / ${SENALES.length}`));

      const notif = crear('div', 'm4-notif');
      const cab = crear('div', 'm4-notif-cab');
      cab.append(icono(s.icono), crear('strong', '', s.app), crear('span', 'm4-notif-hora', s.hora), crear('span', 'cl-ficticio', 'FICTICIO'));
      notif.append(cab, crear('p', 'mb-0', s.texto));
      zona.appendChild(notif);

      const botones = crear('div', 'm4-dos-botones');
      const normal = boton('m4-btn-decision m4-btn-decision--normal');
      normal.append(icono('bi-check-lg'), ' Normal');
      const sosp = boton('m4-btn-decision m4-btn-decision--sosp');
      sosp.append(icono('bi-flag-fill'), ' Sospechoso');
      botones.append(normal, sosp);
      zona.appendChild(botones);

      function responder(eligioSospechoso) {
        const bien = eligioSospechoso === s.sospechoso;
        if (bien) aciertos += 1;
        normal.disabled = true;
        sosp.disabled = true;
        (eligioSospechoso ? sosp : normal).classList.add(bien ? 'm4-elegido--bien' : 'm4-elegido--mal');
        zona.appendChild(retro(bien, `${bien ? '¡Bien! ' : 'Ojo: '}${s.explicacion}`));
        const sig = boton('btn btn-cl btn-sm mt-2', n + 1 < SENALES.length ? 'Siguiente' : 'Ver resultado');
        sig.addEventListener('click', () => { n += 1; pintar(); });
        zona.appendChild(sig);
        sig.focus();
      }
      normal.addEventListener('click', () => responder(false));
      sosp.addEventListener('click', () => responder(true));
    }

    function terminar() {
      CyberLab.registrarActividad('juego-senales', { puntaje: aciertos, total: SENALES.length });
      const fin = crear('div', 'm4-mini-fin');
      fin.append(
        crear('span', 'm4-mini-fin-num', `${aciertos}/${SENALES.length}`),
        crear('p', 'mb-2', aciertos === SENALES.length ? '¡Ojo de detective! No se te escapó ninguna.' : 'Recuerda: códigos que no pediste y cambios que no hiciste = alerta.')
      );
      const otra = boton('btn btn-outline-secondary btn-sm', 'Jugar otra vez');
      otra.addEventListener('click', () => { n = 0; aciertos = 0; pintar(); });
      fin.appendChild(otra);
      zona.appendChild(fin);
    }

    pintar();
  }

  /* ---------- Juego: ¿Mito o realidad? ---------- */
  const MITOS = [
    { texto: 'Si ya cambié la contraseña, no necesito activar MFA.', realidad: false, explicacion: 'Mito. Si tu clave se vuelve a filtrar, la MFA es lo que frena al intruso.' },
    { texto: 'Tu correo es la llave de todas tus cuentas.', realidad: true, explicacion: 'Realidad. Desde tu correo se recuperan las demás: protégelo primero.' },
    { texto: 'Usar la misma clave en todo es seguro si es difícil.', realidad: false, explicacion: 'Mito. Si se filtra una vez, abren todas tus cuentas.' },
    { texto: 'Actualizar el celular y las apps también es protegerte.', realidad: true, explicacion: 'Realidad. Las actualizaciones cierran fallas que usan los atacantes.' }
  ];

  const zonaMitos = document.getElementById('m4-juego-mitos');
  if (zonaMitos) iniciarMitos(zonaMitos);

  function iniciarMitos(zona) {
    let respondidas = 0;
    let aciertos = 0;

    MITOS.forEach((m) => {
      const fila = crear('div', 'm4-mito');
      fila.appendChild(crear('p', 'm4-mito-texto', `“${m.texto}”`));
      const botones = crear('div', 'm4-dos-botones');
      const mito = boton('m4-btn-decision m4-btn-decision--sosp', 'Mito');
      const real = boton('m4-btn-decision m4-btn-decision--normal', 'Realidad');
      botones.append(mito, real);
      fila.appendChild(botones);
      zona.appendChild(fila);

      function responder(eligioRealidad) {
        const bien = eligioRealidad === m.realidad;
        if (bien) aciertos += 1;
        respondidas += 1;
        mito.disabled = true;
        real.disabled = true;
        (eligioRealidad ? real : mito).classList.add(bien ? 'm4-elegido--bien' : 'm4-elegido--mal');
        fila.appendChild(retro(bien, m.explicacion));
        if (respondidas === MITOS.length) {
          CyberLab.registrarActividad('mito-realidad', { puntaje: aciertos, total: MITOS.length });
          CyberLab.notificar(`Mito o realidad: ${aciertos}/${MITOS.length}`);
        }
      }
      mito.addEventListener('click', () => responder(false));
      real.addEventListener('click', () => responder(true));
    });
  }

  /* =========================================================
     2. MISIÓN: RECUPERA LA CUENTA DE LEO
     ========================================================= */
  const SALAS = [
    {
      modulo: 'Módulo 1 · Amenazas',
      titulo: '¿Por dónde entró el atacante?',
      contexto: 'Ayer Leo recibió esto. Uno le robó la clave.',
      mensajes: [
        { remitente: 'Profe Ruiz', texto: 'Mañana traigan la maqueta de ciencias.' },
        { remitente: 'SocialApp Soporte', texto: 'Tu cuenta será ELIMINADA hoy. Verifica aquí: socialapp-verificar.top/login' },
        { remitente: 'Mamá', texto: '¿Ya saliste del cole? Te espero en la parada.' }
      ],
      pregunta: '¿Cuál fue el engaño?',
      tipo: 'unica',
      opciones: [
        { texto: 'Profe Ruiz', correcta: false, explicacion: 'Recordatorio normal: no pide datos.' },
        { texto: 'SocialApp Soporte', correcta: true, explicacion: 'Urgencia + dominio falso (.top) = phishing.' },
        { texto: 'Mamá', correcta: false, explicacion: 'Contacto conocido y no pide nada.' }
      ]
    },
    {
      modulo: 'Módulo 4 · Señales',
      titulo: 'Encuentra al intruso',
      contexto: 'Leo revisa “Dispositivos conectados”.',
      registro: [
        { dispositivo: 'Celular de Leo', lugar: 'Panamá', hora: 'Hoy 7:10 a. m.' },
        { dispositivo: 'Laptop de Leo', lugar: 'Panamá', hora: 'Ayer 6:45 p. m.' },
        { dispositivo: 'Windows desconocido', lugar: 'Otro país', hora: 'Hoy 3:12 a. m.' }
      ],
      pregunta: '¿Cuál es el intruso?',
      tipo: 'unica',
      opciones: [
        { texto: 'Celular de Leo', correcta: false, explicacion: 'Es suyo, en su país y a hora normal.' },
        { texto: 'Laptop de Leo', correcta: false, explicacion: 'Es su computadora, desde donde vive.' },
        { texto: 'Windows desconocido', correcta: true, explicacion: 'Dispositivo raro + otro país + 3 a. m. = intruso.' }
      ]
    },
    {
      modulo: 'Módulo 2 · Cuentas',
      titulo: 'Saca al intruso',
      contexto: 'Elige las 3 acciones correctas.',
      pregunta: 'Marca 3 y presiona “Comprobar”.',
      tipo: 'multiple',
      explicacionCorrecta: 'Clave nueva + cerrar sesiones + MFA = intruso fuera.',
      opciones: [
        { texto: 'Clave nueva, larga y única', correcta: true },
        { texto: 'Cerrar todas las sesiones', correcta: true },
        { texto: 'Activar MFA', correcta: true },
        { texto: 'Cambiar la clave desde el enlace del mensaje', correcta: false, explicacion: 'Ese enlace es del atacante. Entra siempre por la app oficial.' },
        { texto: 'Usar esa misma clave nueva en todas sus cuentas', correcta: false, explicacion: 'Una sola filtración abriría todas.' },
        { texto: 'Eliminar la cuenta', correcta: false, explicacion: 'Pierde la evidencia y no protege sus otras cuentas.' }
      ]
    },
    {
      modulo: 'Módulo 3 · Identidad',
      titulo: '¿Qué quedó expuesto?',
      contexto: 'El atacante vio el perfil público de Leo.',
      pregunta: '¿Qué debe ocultar primero?',
      tipo: 'unica',
      opciones: [
        { texto: 'Sus fotos con el perro', correcta: false, explicacion: 'Riesgo bajo: no sirven para suplantarlo.' },
        { texto: 'Su fecha de nacimiento y su teléfono', correcta: true, explicacion: 'Con eso pueden suplantarlo o intentar recuperar sus cuentas.' },
        { texto: 'Su usuario de un videojuego', correcta: false, explicacion: 'Mejor si no lo comparte, pero no es lo más urgente.' }
      ]
    },
    {
      modulo: 'Módulo 4 · Reporte',
      titulo: 'Reporta el incidente',
      contexto: 'El atacante les pidió dinero a sus contactos.',
      pregunta: '¿Qué hace Leo ahora?',
      tipo: 'unica',
      opciones: [
        { texto: 'Le escribe al atacante para que pare', correcta: false, explicacion: 'Nunca se negocia con el atacante.' },
        { texto: 'Capturas + reportar + avisar a contactos + contarle a un adulto', correcta: true, explicacion: 'Evidencia, reporte y apoyo: así se cierra el caso.' },
        { texto: 'Cambia su foto de perfil para que noten que volvió', correcta: false, explicacion: 'Sus contactos seguirían expuestos al fraude.' }
      ]
    }
  ];

  const zonaMision = document.getElementById('m4-actividad');
  if (zonaMision) iniciarMision(zonaMision);

  function iniciarMision(zona) {
    let actual = 0;
    let alPrimerIntento = 0;
    let fallosEnSala = 0;

    const candados = crear('ol', 'm4-candados');
    candados.setAttribute('aria-label', 'Progreso de la misión');
    SALAS.forEach(() => candados.appendChild(crear('li', 'm4-candado')));

    const sala = crear('div', 'm4-sala');
    sala.id = 'm4-mision';
    sala.setAttribute('aria-live', 'polite');
    zona.append(candados, sala);

    function actualizarCandados() {
      [...candados.children].forEach((li, i) => {
        const abierto = i < actual;
        li.className = `m4-candado${abierto ? ' m4-candado--abierto' : ''}${i === actual ? ' m4-candado--actual' : ''}`;
        li.replaceChildren(
          icono(abierto ? 'bi-unlock-fill' : 'bi-lock-fill'),
          crear('span', 'visually-hidden', `Candado ${i + 1}: ${abierto ? 'abierto' : 'cerrado'}`)
        );
      });
    }

    function pintarSala() {
      const datos = SALAS[actual];
      fallosEnSala = 0;
      actualizarCandados();
      sala.replaceChildren();

      sala.append(
        crear('span', 'm4-sala-modulo', `Candado ${actual + 1} · ${datos.modulo}`),
        crear('h3', 'm4-sala-titulo', datos.titulo),
        crear('p', 'mb-2', datos.contexto)
      );

      if (datos.mensajes) {
        datos.mensajes.forEach((m) => {
          const burbuja = crear('div', 'cl-mensaje-simulado');
          const remitente = crear('div', 'cl-mensaje-remitente');
          remitente.append(icono('bi-chat-dots'), crear('span', '', m.remitente), crear('span', 'cl-ficticio', 'FICTICIO'));
          burbuja.append(remitente, crear('p', 'mb-0', m.texto));
          sala.appendChild(burbuja);
        });
      }

      if (datos.registro) {
        const envoltura = crear('div', 'table-responsive');
        const tabla = crear('table', 'table m4-registro mb-3');
        const thead = crear('thead');
        const cabecera = crear('tr');
        ['Dispositivo', 'Lugar', 'Acceso'].forEach((t) => {
          const th = crear('th', '', t);
          th.scope = 'col';
          cabecera.appendChild(th);
        });
        thead.appendChild(cabecera);
        const tbody = crear('tbody');
        datos.registro.forEach((r) => {
          const fila = crear('tr');
          fila.append(crear('td', '', r.dispositivo), crear('td', '', r.lugar), crear('td', '', r.hora));
          tbody.appendChild(fila);
        });
        tabla.append(crear('caption', 'visually-hidden', 'Dispositivos conectados a la cuenta de Leo (ficticio)'), thead, tbody);
        envoltura.appendChild(tabla);
        sala.appendChild(envoltura);
      }

      const idPregunta = `m4-pregunta-${actual}`;
      const pregunta = crear('p', 'fw-semibold mb-2', datos.pregunta);
      pregunta.id = idPregunta;
      sala.appendChild(pregunta);

      const opciones = crear('div', 'cl-opciones');
      opciones.setAttribute('role', 'group');
      opciones.setAttribute('aria-labelledby', idPregunta);
      sala.appendChild(opciones);

      if (datos.tipo === 'multiple') pintarMultiple(datos, opciones);
      else pintarUnica(datos, opciones);

      if (actual > 0) irA('m4-mision');
    }

    function pintarUnica(datos, opciones) {
      const pista = crear('div');
      opciones.after(pista);
      mezclar(datos.opciones).forEach((opcion) => {
        const b = boton('cl-opcion', opcion.texto);
        b.addEventListener('click', () => {
          if (opcion.correcta) {
            opciones.querySelectorAll('button').forEach((x) => { x.disabled = true; });
            b.classList.add('cl-opcion--correcta');
            pista.remove();
            abrirCandado(opcion.explicacion);
          } else {
            fallosEnSala += 1;
            b.disabled = true;
            b.classList.add('cl-opcion--incorrecta');
            pista.replaceChildren(retro(false, `${opcion.explicacion} Intenta otra vez.`));
          }
        });
        opciones.appendChild(b);
      });
    }

    function pintarMultiple(datos, opciones) {
      const elegidas = new Set();
      const lista = mezclar(datos.opciones);

      const fila = crear('div', 'd-flex align-items-center gap-3');
      const comprobar = boton('btn btn-cl', 'Comprobar');
      const contador = crear('span', 'small text-muted', '0/3 elegidas');
      fila.append(comprobar, contador);
      const pista = crear('div');
      opciones.after(fila, pista);

      const botones = lista.map((opcion, i) => {
        const b = boton('cl-opcion m4-opcion-multiple');
        b.setAttribute('aria-pressed', 'false');
        b.append(icono('bi-square m4-marca'), crear('span', '', opcion.texto));
        b.addEventListener('click', () => {
          if (elegidas.has(i)) elegidas.delete(i); else elegidas.add(i);
          const activa = elegidas.has(i);
          b.setAttribute('aria-pressed', String(activa));
          b.classList.toggle('m4-opcion--elegida', activa);
          b.classList.remove('cl-opcion--incorrecta');
          b.querySelector('.m4-marca').className = `bi ${activa ? 'bi-check-square-fill' : 'bi-square'} m4-marca`;
          contador.textContent = `${elegidas.size}/3 elegidas`;
        });
        opciones.appendChild(b);
        return b;
      });

      comprobar.addEventListener('click', () => {
        const malas = [...elegidas].filter((i) => !lista[i].correcta);
        const faltan = lista.filter((o, i) => o.correcta && !elegidas.has(i)).length;

        if (!malas.length && !faltan) {
          botones.forEach((b, i) => {
            b.disabled = true;
            if (lista[i].correcta) b.classList.add('cl-opcion--correcta');
          });
          fila.remove();
          pista.remove();
          abrirCandado(datos.explicacionCorrecta);
          return;
        }

        fallosEnSala += 1;
        malas.forEach((i) => botones[i].classList.add('cl-opcion--incorrecta'));
        const texto = malas.length
          ? lista[malas[0]].explicacion
          : `Te falta${faltan > 1 ? 'n' : ''} ${faltan}.`;
        pista.replaceChildren(retro(false, texto));
      });
    }

    function abrirCandado(explicacion) {
      if (fallosEnSala === 0) alPrimerIntento += 1;
      actual += 1;
      actualizarCandados();

      const aviso = crear('div', 'm4-acierto');
      aviso.append(icono('bi-unlock-fill'), crear('p', 'mb-0', explicacion));
      sala.appendChild(aviso);

      if (actual < SALAS.length) {
        const seguir = boton('btn btn-cl mt-3', 'Siguiente candado ');
        seguir.appendChild(icono('bi-arrow-right'));
        seguir.addEventListener('click', pintarSala);
        sala.appendChild(seguir);
        seguir.focus();
        CyberLab.notificar(`🔓 Candado ${actual} abierto`);
      } else {
        terminarMision();
      }
    }

    function terminarMision() {
      const total = SALAS.length;
      CyberLab.registrarActividad('mision-cuenta-comprometida', { puntaje: alPrimerIntento, total });
      CyberLab.mostrarResultado({
        titulo: '¡Misión cumplida! 🎉',
        mensaje: `La cuenta de Leo está a salvo. Candados al primer intento: ${alPrimerIntento}/${total}.`,
        tipo: 'exito'
      });
      if (alPrimerIntento === total) {
        CyberLab.otorgarInsignia('mision-perfecta', 'Sangre fría', 'bi-snow2', 'Abriste los 5 candados sin errores.');
      }
      CyberLab.completarModulo();

      const fin = crear('div', 'm4-fin');
      fin.append(
        crear('span', 'm4-mini-fin-num', `${alPrimerIntento}/${total}`),
        crear('p', 'mb-2', 'candados al primer intento. ¿Listo para la evaluación final?')
      );
      const ir = crear('a', 'btn btn-cl', 'Ir a la evaluación');
      ir.href = '#evaluacion';
      const repetir = boton('btn btn-outline-secondary', 'Jugar de nuevo');
      repetir.addEventListener('click', () => { actual = 0; alPrimerIntento = 0; pintarSala(); });
      const acciones = crear('div', 'd-flex flex-wrap gap-2');
      acciones.append(ir, repetir);
      fin.appendChild(acciones);
      sala.appendChild(fin);
    }

    pintarSala();
  }

  /* =========================================================
     3. EVALUACIÓN FINAL (una pregunta a la vez)
     ========================================================= */
  const PREGUNTAS = [
    // Módulo 1
    { modulo: 1, texto: '“Tu cuenta será BLOQUEADA en 2 horas. Verifica aquí: bancoejemplo-verifica.xyz”. ¿La señal más clara de engaño?',
      opciones: ['Usa el logo del banco', 'Urgencia + un dominio que no es el oficial', 'Te llama por tu nombre'], correcta: 1,
      explicacion: 'Presión de tiempo y dominios raros (.xyz) = phishing.' },
    { modulo: 1, texto: 'Un perfil idéntico al de tu amiga te pide dinero urgente. ¿Qué es?',
      opciones: ['Suplantación de identidad', 'Un virus en tu celular', 'Un error de la app'], correcta: 0,
      explicacion: 'Copiar el perfil de alguien para engañar es suplantación.' },
    { modulo: 1, texto: '¿Cuál enlace es sospechoso?',
      opciones: ['https://www.ejemplo.com/ayuda', 'http://ejemp1o-soporte.top/login', 'https://ayuda.ejemplo.com'], correcta: 1,
      explicacion: 'Un “1” en lugar de “l”, extensión .top y pide iniciar sesión.' },
    // Módulo 2
    { modulo: 2, texto: '¿Cuál contraseña es más segura?',
      opciones: ['P@nama2024!', 'tortuga-lluvia-bicicleta-azul', 'Leo2009Leo2009'], correcta: 1,
      explicacion: 'Lo largo gana. Nombres, fechas y países se adivinan fácil.' },
    { modulo: 2, texto: '¿Qué hace la MFA?',
      opciones: ['Cambia tu clave cada mes', 'Bloquea a los desconocidos', 'Pide un código extra además de la clave'], correcta: 2,
      explicacion: 'Aunque sepan tu clave, sin tu código no entran.' },
    { modulo: 2, texto: 'Por WhatsApp: “Te mandé un código de 6 dígitos por error, ¿me lo pasas?”',
      opciones: ['Se lo paso si es mi contacto', 'No se lo paso a nadie', 'Se lo paso y luego cambio la clave'], correcta: 1,
      explicacion: 'Con ese código te roban la cuenta, aunque el mensaje venga de un contacto.' },
    // Módulo 3
    { modulo: 3, texto: 'Tu huella digital es…',
      opciones: ['Solo lo que publicas en público', 'Todo el rastro que dejas: posts, likes, búsquedas', 'La huella con la que desbloqueas el celular'], correcta: 1,
      explicacion: 'Todo cuenta, incluso lo privado o lo que borras.' },
    { modulo: 3, texto: '¿Qué historia es más segura?',
      opciones: ['Selfie con uniforme: “saliendo del cole 😎”', 'Foto en tu casa con ubicación activada', 'Foto de la playa, subida cuando ya volviste'], correcta: 2,
      explicacion: 'Publicar después no revela dónde estás ahora.' },
    { modulo: 3, texto: 'Perfil privado significa que…',
      opciones: ['Nadie ve nada de ti', 'Solo tus seguidores aprobados ven tus posts', 'Ya puedes publicar cualquier dato'], correcta: 1,
      explicacion: 'Tu foto y tu nombre suelen seguir visibles: cuida lo que compartes.' },
    // Módulo 4
    { modulo: 4, texto: 'Tu cuenta publicó algo que no hiciste. ¿Qué haces PRIMERO?',
      opciones: ['Avisar a tus contactos', 'Cambiar la clave y cerrar sesiones', 'Borrar la publicación y seguir'], correcta: 1,
      explicacion: 'Primero recuperas el control; avisar va después.' },
    { modulo: 4, texto: '¿Cuál es señal de un intruso?',
      opciones: ['La app te pide actualizar', 'Un amigo te etiqueta', 'Inicio de sesión desde un dispositivo que no conoces'], correcta: 2,
      explicacion: 'Dispositivo o lugar desconocido = alguien más entró.' },
    { modulo: 4, texto: 'Antes de reportar, ¿qué haces?',
      opciones: ['Borro los mensajes del atacante', 'Guardo capturas como evidencia', 'Bloqueo y me olvido'], correcta: 1,
      explicacion: 'Sin evidencia, el reporte es más difícil de atender.' }
  ];

  const NOMBRES_MODULO = { 1: 'Amenazas', 2: 'Cuentas', 3: 'Identidad', 4: 'Reacciona' };

  const zonaEval = document.getElementById('m4-evaluacion');
  if (zonaEval) iniciarEvaluacion(zonaEval);

  function iniciarEvaluacion(zona) {
    let n = 0;
    let aciertos = 0;
    let porModulo = { 1: 0, 2: 0, 3: 0, 4: 0 };

    const tarjeta = crear('div', 'm4-quiz');
    tarjeta.id = 'm4-quiz';
    tarjeta.setAttribute('aria-live', 'polite');
    zona.appendChild(tarjeta);

    function portada() {
      tarjeta.replaceChildren();
      const p = crear('div', 'm4-quiz-portada');
      p.append(
        icono('bi-clipboard-check m4-quiz-portada-icono'),
        crear('p', 'fw-semibold mb-3', '12 preguntas · unos 5 minutos')
      );
      const empezar = boton('btn btn-cl px-4', 'Empezar');
      empezar.addEventListener('click', () => {
        n = 0;
        aciertos = 0;
        porModulo = { 1: 0, 2: 0, 3: 0, 4: 0 };
        pregunta();
      });
      p.appendChild(empezar);
      tarjeta.appendChild(p);
    }

    function pregunta() {
      const q = PREGUNTAS[n];
      tarjeta.replaceChildren();

      // Barra de progreso
      const barra = crear('div', 'm4-quiz-barra');
      barra.setAttribute('role', 'progressbar');
      barra.setAttribute('aria-valuemin', '0');
      barra.setAttribute('aria-valuemax', String(PREGUNTAS.length));
      barra.setAttribute('aria-valuenow', String(n));
      barra.setAttribute('aria-label', 'Progreso de la evaluación');
      const relleno = crear('span');
      relleno.style.width = `${(n / PREGUNTAS.length) * 100}%`;
      barra.appendChild(relleno);

      const cab = crear('div', 'm4-quiz-cab');
      cab.append(
        crear('span', 'm4-sala-modulo', `Módulo ${q.modulo} · ${NOMBRES_MODULO[q.modulo]}`),
        crear('span', 'm4-contador', `${n + 1} / ${PREGUNTAS.length}`)
      );

      const idQ = `m4-q-${n}`;
      const titulo = crear('p', 'm4-quiz-pregunta', q.texto);
      titulo.id = idQ;

      const opciones = crear('div', 'cl-opciones');
      opciones.setAttribute('role', 'group');
      opciones.setAttribute('aria-labelledby', idQ);

      tarjeta.append(barra, cab, titulo, opciones);

      const botones = mezclar(q.opciones.map((_, i) => i)).map((i) => {
        const b = boton('cl-opcion', q.opciones[i]);
        b.addEventListener('click', () => responder(i, b));
        opciones.appendChild(b);
        return { i, b };
      });

      function responder(i, b) {
        const bien = i === q.correcta;
        if (bien) { aciertos += 1; porModulo[q.modulo] += 1; }
        botones.forEach((x) => {
          x.b.disabled = true;
          if (x.i === q.correcta) x.b.classList.add('cl-opcion--correcta');
        });
        if (!bien) b.classList.add('cl-opcion--incorrecta');
        tarjeta.appendChild(retro(bien, `${bien ? '¡Correcto! ' : ''}${q.explicacion}`));

        const ultima = n + 1 === PREGUNTAS.length;
        const sig = boton('btn btn-cl mt-2', ultima ? 'Ver mi nota ' : 'Siguiente ');
        sig.appendChild(icono(ultima ? 'bi-trophy' : 'bi-arrow-right'));
        sig.addEventListener('click', () => {
          n += 1;
          if (ultima) resultado(); else pregunta();
          irA('m4-quiz');
        });
        tarjeta.appendChild(sig);
        sig.focus();
      }
    }

    function resultado() {
      const total = PREGUNTAS.length;
      const nota = (1 + 4 * (aciertos / total)).toFixed(1);   // escala 1.0 – 5.0
      const aprobado = Number(nota) >= 3;
      const excelente = Number(nota) >= 4.5;
      const mensaje = excelente ? '¡Crack de la ciberseguridad! 🏆'
        : aprobado ? '¡Aprobaste! Repasa lo que fallaste.'
          : 'Aún no. Repasa los módulos en rojo y vuelve a intentarlo.';

      tarjeta.replaceChildren();
      const caja = crear('div', `m4-resultado ${aprobado ? 'm4-resultado--aprobado' : 'm4-resultado--reprobado'}`);
      const cifra = crear('div', 'm4-nota');
      cifra.append(crear('span', 'm4-nota-num', nota), crear('span', 'm4-nota-txt', 'de 5.0'));
      const texto = crear('div', 'm4-resultado-texto');
      texto.append(
        crear('h3', 'h5 fw-bold mb-1', mensaje),
        crear('p', 'mb-2', `${aciertos} de ${total} correctas`)
      );
      const lista = crear('ul', 'm4-por-modulo');
      Object.keys(porModulo).forEach((m) => {
        const clase = porModulo[m] === 3 ? 'm4-por-modulo--ok' : porModulo[m] <= 1 ? 'm4-por-modulo--mal' : '';
        lista.appendChild(crear('li', clase, `M${m} ${NOMBRES_MODULO[m]}: ${porModulo[m]}/3`));
      });
      texto.appendChild(lista);
      caja.append(cifra, texto);

      const repetir = boton('btn btn-outline-secondary mt-3', 'Intentar de nuevo');
      repetir.addEventListener('click', portada);
      tarjeta.append(caja, repetir);

      CyberLab.registrarActividad('evaluacion-final', { puntaje: aciertos, total });
      CyberLab.mostrarResultado({
        titulo: aprobado ? `¡Aprobaste con ${nota}!` : `Obtuviste ${nota}`,
        mensaje: `${aciertos} de ${total} correctas. ${mensaje}`,
        tipo: aprobado ? 'exito' : 'error'
      });
      if (excelente) {
        CyberLab.otorgarInsignia('evaluacion-experta', 'Experto CYBERLAB', 'bi-mortarboard-fill', 'Sacaste 4.5 o más en la evaluación final.');
      }
    }

    portada();
  }
})();
