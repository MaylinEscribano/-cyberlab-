/* =============================================================
   MÓDULO 1 · actividad.js — Integrante 1 (Pedagogía y contenido)
   Actividad: Detector de Phishing (3 rondas)
   ============================================================= */
(function () {
  'use strict';

  // Datos de los mensajes simulados
  const mensajes = [
    {
      id: 'msg1',
      remitente: 'Banco Nacional',
      texto: 'Estimado cliente, hemos detectado un cargo sospechoso en su cuenta. Ingrese a este enlace para validar su identidad y evitar el bloqueo: http://banconacional-seguro.xyz/login',
      esFraudulento: true,
      explicacion: '¡Correcto! Los bancos nunca te envían enlaces con dominios extraños (.xyz) ni te presionan a actuar en minutos. Es un intento de Phishing.'
    },
    {
      id: 'msg2',
      remitente: 'Docente de Matemáticas',
      texto: 'Hola, recuerda que la entrega del proyecto es el viernes. Puedes subirlo a la plataforma virtual como siempre. Saludos.',
      esFraudulento: false,
      explicacion: '¡Exacto! No hay urgencia extrema, no pide datos raros y el enlace (implícito en plataforma) es seguro. Es un mensaje legítimo.'
    },
    {
      id: 'msg3',
      remitente: 'Soporte de Instagram',
      texto: 'Tu cuenta ha sido reportada por infringir derechos de autor. Tienes 2 horas para apelar o será eliminada. Haz clic aquí: http://instagrarn-appeal.com',
      esFraudulento: true,
      explicacion: '¡Bien visto! El dominio dice "instagrarn" (con "rn" en vez de "m"). Es una suplantación de identidad clásica para robarte la contraseña.'
    }
  ];

  let indiceActual = 0;
  let aciertos = 0;
  const zona = document.getElementById('m1-actividad');
  if (!zona) return;

  // Función auxiliar para crear elementos
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  // Iniciar el juego
  function mostrarMensaje() {
    zona.innerHTML = ''; // Limpiar zona
    
    if (indiceActual >= mensajes.length) {
      finalizarJuego();
      return;
    }

    const data = mensajes[indiceActual];

    // Indicador de progreso
    const progreso = crear('p', 'text-muted small mb-1 fw-bold', `Mensaje ${indiceActual + 1} de ${mensajes.length}`);
    zona.appendChild(progreso);

    // Burbuja del mensaje
    const burbuja = crear('div', 'cl-mensaje-simulado');
    const remitente = crear('div', 'cl-mensaje-remitente');
    const icono = crear('i', 'bi bi-envelope-fill');
    icono.setAttribute('aria-hidden', 'true');
    remitente.append(icono, crear('span', '', data.remitente), crear('span', 'cl-ficticio', 'FICTICIO'));
    
    burbuja.append(remitente, crear('p', 'mb-0 mt-2', data.texto));
    zona.appendChild(burbuja);

    // Botones
    const botonesDiv = crear('div', 'd-flex gap-2 mt-3');
    const btnLegitimo = crear('button', 'btn btn-success px-4', 'Es Legítimo');
    const btnFraudulento = crear('button', 'btn btn-danger px-4', 'Es Fraude');
    
    btnLegitimo.type = 'button';
    btnFraudulento.type = 'button';

    btnLegitimo.addEventListener('click', () => evaluar(data.esFraudulento === false, btnLegitimo, btnFraudulento, data));
    btnFraudulento.addEventListener('click', () => evaluar(data.esFraudulento === true, btnLegitimo, btnFraudulento, data));

    botonesDiv.append(btnLegitimo, btnFraudulento);
    zona.appendChild(botonesDiv);

    // Contenedor para la retroalimentación
    const feedback = crear('div', 'mt-3');
    feedback.id = 'm1-feedback';
    feedback.hidden = true;
    zona.appendChild(feedback);
  }

  // Evaluar respuesta
  function evaluar(esCorrecta, btn1, btn2, data) {
    // Deshabilitar botones
    btn1.disabled = true;
    btn2.disabled = true;

    const feedback = document.getElementById('m1-feedback');
    feedback.hidden = false;

    if (esCorrecta) {
      aciertos++;
      feedback.className = 'alert alert-success mt-3';
      feedback.innerHTML = `<strong>¡Correcto!</strong> ${data.explicacion}`;
    } else {
      feedback.className = 'alert alert-danger mt-3';
      feedback.innerHTML = `<strong>Incorrecto.</strong> ${data.explicacion}`;
    }

    // Botón para siguiente
    const btnSiguiente = crear('button', 'btn btn-cl-modulo mt-3', 'Siguiente mensaje');
    btnSiguiente.type = 'button';
    btnSiguiente.addEventListener('click', () => {
      indiceActual++;
      mostrarMensaje();
    });
    
    feedback.appendChild(btnSiguiente);
  }

  // Finalizar
  function finalizarJuego() {
    const total = mensajes.length;
    
    // 1. Registrar puntos en la plataforma
    CyberLab.registrarActividad('detector-phishing', { puntaje: aciertos, total: total });

    // 2. Mensaje de resultado
    let tipo = aciertos === total ? 'exito' : (aciertos > 0 ? 'info' : 'error');
    let mensaje = `Has acertado ${aciertos} de ${total} mensajes.`;
    
    CyberLab.mostrarResultado({
      titulo: 'Misión completada',
      mensaje: mensaje,
      tipo: tipo
    });

    // 3. Completar el módulo (da los puntos extra y la insignia)
    CyberLab.completarModulo();

    // 4. Mostrar pantalla final en la zona
    zona.innerHTML = `
      <div class="text-center py-4">
        <i class="bi bi-shield-check text-success" style="font-size: 3rem;"></i>
        <h3 class="mt-3">¡Entrenamiento superado!</h3>
        <p class="text-muted">Has identificado <strong>${aciertos} de ${total}</strong> amenazas correctamente.</p>
        <button class="btn btn-outline-secondary mt-2" onclick="window.location.reload()">Volver a intentar</button>
      </div>
    `;
  }

  // Arrancar
  mostrarMensaje();

})();