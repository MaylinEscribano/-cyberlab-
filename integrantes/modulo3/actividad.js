/* =============================================================
   MÓDULO 3 · actividad.js — Integrante 3 (Privacidad y recursos)
   -------------------------------------------------------------
   ESTO ES UN EJEMPLO: muestra cómo se conecta una actividad con
   la plataforma. Reemplázalo por tu actividad real
   (¿Qué es seguro compartir?), pero conserva estas llamadas:

     CyberLab.registrarActividad('id', { puntaje, total });
     CyberLab.mostrarResultado({ titulo, mensaje, tipo });
     CyberLab.completarModulo();   // cuando el estudiante termine

   Todas las funciones están explicadas en LEEME.md (API CyberLab).
   ============================================================= */
(function () {
  'use strict';

  /* ---------- Datos del ejemplo (todo es ficticio) ---------- */
  const EJEMPLO = {
    id: 'ejemplo-compartir',
    contexto: 'Vas a publicar una foto en tu perfil público.',
    mensaje: null,
    pregunta: '¿Cuál de estas publicaciones es la más segura?',
    opciones: [
      {
        texto: 'Una foto con el uniforme y el nombre de tu colegio a la vista',
        correcta: false,
        explicacion: 'Revela dónde estás casi todos los días. Con ese dato, un desconocido puede ubicarte.'
      },
      {
        texto: 'Una foto de tu boleto de avión con el código de reserva',
        correcta: false,
        explicacion: 'Con el código de reserva otra persona puede ver o cambiar tu vuelo, y además anuncias que tu casa estará sola.'
      },
      {
        texto: 'Una foto del atardecer, sin ubicación ni etiquetas',
        correcta: true,
        explicacion: '¡Correcto! Comparte momentos, no datos: sin ubicación, nombres completos ni documentos.'
      }
    ]
  };

  /* ---------- Dibujar la actividad ---------- */
  const zona = document.getElementById('m3-actividad');
  if (!zona) return;

  // Creamos los elementos con textContent: el texto nunca se interpreta como HTML
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  zona.appendChild(crear('p', '', EJEMPLO.contexto));

  if (EJEMPLO.mensaje) {
    const burbuja = crear('div', 'cl-mensaje-simulado');
    const remitente = crear('div', 'cl-mensaje-remitente');
    const icono = crear('i', 'bi bi-chat-dots');
    icono.setAttribute('aria-hidden', 'true');
    remitente.append(icono, crear('span', '', EJEMPLO.mensaje.remitente), crear('span', 'cl-ficticio', 'FICTICIO'));
    burbuja.append(remitente, crear('p', 'mb-0', EJEMPLO.mensaje.texto));
    zona.appendChild(burbuja);
  }

  const pregunta = crear('p', 'fw-semibold mb-2', EJEMPLO.pregunta);
  pregunta.id = 'm3-pregunta';
  zona.appendChild(pregunta);

  const opciones = crear('div', 'cl-opciones');
  opciones.setAttribute('role', 'group');
  opciones.setAttribute('aria-labelledby', 'm3-pregunta');
  zona.appendChild(opciones);

  const reintentar = crear('button', 'btn btn-outline-secondary btn-sm', 'Intentar de nuevo');
  reintentar.type = 'button';
  reintentar.hidden = true;
  zona.appendChild(reintentar);

  EJEMPLO.opciones.forEach((opcion) => {
    const boton = crear('button', 'cl-opcion', opcion.texto);
    boton.type = 'button';
    boton.addEventListener('click', () => responder(opcion, boton));
    opciones.appendChild(boton);
  });

  /* ---------- Responder ---------- */
  function responder(opcion, boton) {
    opciones.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    boton.classList.add(opcion.correcta ? 'cl-opcion--correcta' : 'cl-opcion--incorrecta');

    // 1) Registrar el resultado: la plataforma calcula y guarda los puntos
    CyberLab.registrarActividad(EJEMPLO.id, { puntaje: opcion.correcta ? 1 : 0, total: 1 });

    // 2) Retroalimentación para el estudiante
    CyberLab.mostrarResultado({
      titulo: opcion.correcta ? '¡Correcto!' : 'Revisa esto',
      mensaje: opcion.explicacion,
      tipo: opcion.correcta ? 'exito' : 'error'
    });

    // 3) Completar el módulo. En tu actividad real, llámalo cuando
    //    el estudiante termine todo lo que pide tu módulo.
    if (opcion.correcta) CyberLab.completarModulo();
    else reintentar.hidden = false;
  }

  reintentar.addEventListener('click', () => {
    opciones.querySelectorAll('button').forEach((b) => {
      b.disabled = false;
      b.classList.remove('cl-opcion--correcta', 'cl-opcion--incorrecta');
    });
    reintentar.hidden = true;
    opciones.querySelector('button').focus();
  });
})();
