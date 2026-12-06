/* =============================================================
   MÓDULO 1 · actividad.js — Integrante 1 (Pedagogía y contenido)
   -------------------------------------------------------------
   ESTO ES UN EJEMPLO: muestra cómo se conecta una actividad con
   la plataforma. Reemplázalo por tu actividad real
   (Detector de phishing), pero conserva estas llamadas:

     CyberLab.registrarActividad('id', { puntaje, total });
     CyberLab.mostrarResultado({ titulo, mensaje, tipo });
     CyberLab.completarModulo();   // cuando el estudiante termine

   Todas las funciones están explicadas en LEEME.md (API CyberLab).
   ============================================================= */
(function () {
  'use strict';

  /* ---------- Datos del ejemplo (todo es ficticio) ---------- */
  const EJEMPLO = {
    id: 'ejemplo-detector',
    contexto: 'Te llega este SMS a las 11:48 p. m.:',
    mensaje: {
      remitente: 'BancoEjemplo',
      texto: 'BancoEjemplo: Detectamos un acceso inusual. Tu cuenta será BLOQUEADA en 2 horas. Verifica tus datos aquí: http://bancoejemplo-verifica.xyz/login'
    },
    pregunta: '¿Qué tipo de mensaje es?',
    opciones: [
      {
        texto: 'Legítimo: el banco me está protegiendo',
        correcta: false,
        explicacion: 'Cuidado: un banco real no te presiona con plazos de horas ni te pide verificar datos desde un enlace. La urgencia y el dominio extraño (.xyz) son señales de phishing.'
      },
      {
        texto: 'Phishing: crea urgencia y usa un enlace sospechoso',
        correcta: true,
        explicacion: '¡Bien detectado! La amenaza de bloqueo busca que actúes sin pensar y el enlace no es el sitio oficial. Ante la duda, escribe tú mismo la dirección oficial o llama al banco.'
      }
    ]
  };

  /* ---------- Dibujar la actividad ---------- */
  const zona = document.getElementById('m1-actividad');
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
  pregunta.id = 'm1-pregunta';
  zona.appendChild(pregunta);

  const opciones = crear('div', 'cl-opciones');
  opciones.setAttribute('role', 'group');
  opciones.setAttribute('aria-labelledby', 'm1-pregunta');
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
