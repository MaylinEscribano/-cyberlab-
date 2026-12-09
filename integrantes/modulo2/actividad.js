/* =============================================================
   MÓDULO 2 · Actividades interactivas
   Todo el contenido ingresado por el estudiante es temporal y local.
   ============================================================= */
(function () {
  'use strict';

  const zona = document.getElementById('m2-actividad');
  if (!zona) {
    throw new Error('No se encontró el contenedor #m2-actividad del Módulo 2.');
  }

  const cyberLab = window.CyberLab;
  if (!cyberLab) {
    throw new Error('CyberLab no está disponible. Comprueba que puente.js se cargue antes de actividad.js.');
  }

  const progreso = {
    simulador: false,
    mfa: false,
    evaluacion: false,
    moduloCompletado: false
  };

  function crear(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function crearIcono(nombre) {
    const icono = crear('i', `bi ${nombre}`);
    icono.setAttribute('aria-hidden', 'true');
    return icono;
  }

  function crearTarjeta(id, titulo, descripcion) {
    const tarjeta = crear('section', 'm2-actividad-card');
    tarjeta.id = id;
    tarjeta.setAttribute('aria-labelledby', `${id}-titulo`);

    const encabezado = crear('h3', '', titulo);
    encabezado.id = `${id}-titulo`;
    tarjeta.append(encabezado, crear('p', '', descripcion));
    return tarjeta;
  }

  const estadoModulo = crear('section', 'm2-progreso');
  estadoModulo.setAttribute('aria-labelledby', 'm2-progreso-titulo');
  const tituloProgreso = crear('h3', '', 'Tu progreso en este módulo');
  tituloProgreso.id = 'm2-progreso-titulo';
  const listaProgreso = crear('ul');
  const elementosProgreso = {};
  [
    ['simulador', 'Simulador de contraseñas'],
    ['mfa', 'Escenario de MFA'],
    ['evaluacion', 'Evaluación final']
  ].forEach(([clave, nombre]) => {
    const elemento = crear('li', '', `${nombre}: pendiente`);
    elementosProgreso[clave] = { elemento, nombre };
    listaProgreso.appendChild(elemento);
  });
  const estadoTexto = crear('p', 'm2-estado mb-0', 'Completa las tres actividades; la evaluación se aprueba con 4 de 5 respuestas correctas.');
  estadoTexto.id = 'm2-progreso-estado';
  estadoTexto.setAttribute('role', 'status');
  estadoTexto.setAttribute('aria-live', 'polite');
  estadoModulo.append(tituloProgreso, listaProgreso, estadoTexto);
  zona.appendChild(estadoModulo);

  function actualizarProgreso() {
    Object.keys(elementosProgreso).forEach((clave) => {
      const elemento = elementosProgreso[clave];
      elemento.elemento.textContent = `${elemento.nombre}: ${progreso[clave] ? 'completado' : 'pendiente'}`;
    });

    const todoListo = progreso.simulador && progreso.mfa && progreso.evaluacion;
    if (todoListo && !progreso.moduloCompletado) {
      progreso.moduloCompletado = true;
      cyberLab.completarModulo();
      estadoTexto.textContent = '¡Módulo completado! Terminaste el simulador, el escenario de MFA y aprobaste la evaluación.';
      return;
    }

    if (todoListo) {
      estadoTexto.textContent = '¡Módulo completado! Terminaste todas las actividades requeridas.';
    }
  }

  /* ---------- 1. Simulador educativo de contraseñas ---------- */
  const tarjetaPassword = crearTarjeta(
    'm2-simulador',
    '1. Simulador educativo de contraseñas',
    'Revisa dos señales básicas: longitud y patrones obvios. Este ejercicio no calcula una puntuación criptográfica ni consulta bases de datos de filtraciones.'
  );
  const avisoPassword = crear('p', 'small text-body-secondary', 'Usa únicamente una contraseña inventada. No escribas ninguna contraseña real. Lo que ingreses no se almacena ni se envía.');
  const formularioPassword = crear('form', 'm2-password-form');
  formularioPassword.noValidate = true;

  const etiquetaPassword = crear('label', 'form-label fw-semibold', 'Contraseña ficticia para practicar');
  etiquetaPassword.htmlFor = 'm2-password-input';
  const campoPassword = crear('input', 'form-control m2-password-input');
  campoPassword.id = 'm2-password-input';
  campoPassword.name = 'm2-password-demo';
  campoPassword.type = 'text';
  campoPassword.maxLength = 128;
  campoPassword.autocomplete = 'off';
  campoPassword.autocapitalize = 'off';
  campoPassword.spellcheck = false;
  campoPassword.setAttribute('aria-describedby', 'm2-password-ayuda');

  const ayudaPassword = crear('span', 'form-text', 'Puedes escribir una frase completamente ficticia de al menos 16 caracteres.');
  ayudaPassword.id = 'm2-password-ayuda';

  const accionesPassword = crear('div', 'm2-password-actions');
  const botonEvaluar = crear('button', 'btn btn-cl-modulo', 'Evaluar ejemplo ficticio');
  botonEvaluar.type = 'submit';
  const botonEjemplo = crear('button', 'btn btn-outline-secondary', 'Cargar ejemplo inventado');
  botonEjemplo.type = 'button';
  accionesPassword.append(botonEvaluar, botonEjemplo);
  formularioPassword.append(etiquetaPassword, campoPassword, ayudaPassword, accionesPassword);

  const resultadoPassword = crear('div', 'm2-password-result');
  resultadoPassword.hidden = true;
  resultadoPassword.setAttribute('aria-live', 'polite');
  resultadoPassword.setAttribute('aria-atomic', 'true');

  botonEjemplo.addEventListener('click', () => {
    campoPassword.value = 'brisa-cobre-tulipan-orbita';
    campoPassword.focus();
    resultadoPassword.hidden = true;
  });

  function revisarPassword(valor) {
    const longitud = Array.from(valor).length;
    const normalizada = valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const patronComun = /(password|contrasena|qwerty|admin|welcome|bienvenido|abc123|123456)/i.test(normalizada);
    const secuenciaPredecible = /(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|asdf|zxcv)/i.test(normalizada);
    const repeticion = /^(.)\1+$/u.test(valor) || /(.)\1{3,}/u.test(valor);

    return [
      {
        nombre: 'Tiene al menos 16 caracteres.',
        cumple: longitud >= 16
      },
      {
        nombre: 'No contiene patrones repetidos o muy comunes.',
        cumple: !patronComun && !secuenciaPredecible && !repeticion
      }
    ];
  }

  formularioPassword.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const valor = campoPassword.value;
    if (!valor.trim()) {
      resultadoPassword.replaceChildren(crear('p', 'mb-0', 'Escribe una contraseña inventada o carga el ejemplo ficticio para probar el simulador.'));
      resultadoPassword.hidden = false;
      campoPassword.focus();
      return;
    }

    const criterios = revisarPassword(valor);
    const puntaje = criterios.filter((criterio) => criterio.cumple).length;
    const encabezado = crear('h4', '', `Resultado educativo: ${puntaje} de ${criterios.length} señales`);
    const listaCriterios = crear('ul', 'm2-criterios');
    criterios.forEach((criterio) => {
      const estado = criterio.cumple ? 'Cumple' : 'Puedes mejorar';
      const clase = criterio.cumple ? 'm2-criterio m2-criterio--cumple' : 'm2-criterio m2-criterio--mejorar';
      listaCriterios.appendChild(crear('li', clase, `${estado}: ${criterio.nombre}`));
    });

    const nota = crear(
      'p',
      'mb-0',
      'Este resultado es orientativo: no puede saber si reutilizas la clave ni comprobar si aparece en filtraciones. Usa claves únicas y un gestor de contraseñas; no copies el ejemplo para una cuenta.'
    );
    resultadoPassword.replaceChildren(encabezado, listaCriterios, nota);
    resultadoPassword.hidden = false;
    progreso.simulador = true;
    cyberLab.registrarActividad('m2-simulador', { puntaje, total: criterios.length });
    actualizarProgreso();
  });

  tarjetaPassword.append(avisoPassword, formularioPassword, resultadoPassword);
  zona.appendChild(tarjetaPassword);

  /* ---------- 2. Escenario de autenticación multifactor ---------- */
  const tarjetaMfa = crearTarjeta(
    'm2-escenario-mfa',
    '2. Escenario: una solicitud que no iniciaste',
    'Situación ficticia: recibes en tu dispositivo una solicitud para aprobar un inicio de sesión, pero tú no estás intentando entrar.'
  );
  const preguntaMfa = crear('p', 'fw-semibold', '¿Qué respuesta protege mejor la cuenta?');
  preguntaMfa.id = 'm2-pregunta-mfa';
  const opcionesMfa = crear('div', 'cl-opciones m2-opciones');
  opcionesMfa.setAttribute('role', 'group');
  opcionesMfa.setAttribute('aria-labelledby', preguntaMfa.id);

  const respuestaMfa = crear('p', 'm2-estado');
  respuestaMfa.id = 'm2-respuesta-mfa';
  respuestaMfa.setAttribute('role', 'status');
  respuestaMfa.setAttribute('aria-live', 'polite');

  const reintentarMfa = crear('button', 'btn btn-outline-secondary btn-sm');
  reintentarMfa.type = 'button';
  reintentarMfa.textContent = 'Intentar de nuevo';
  reintentarMfa.hidden = true;

  const opcionesEscenario = [
    {
      texto: 'Aprobar la solicitud para dejar de recibir avisos.',
      correcta: false,
      explicacion: 'No apruebes una solicitud que no iniciaste. La aprobación podría permitir que otra persona entre.'
    },
    {
      texto: 'Compartir el código con quien dice ser soporte técnico.',
      correcta: false,
      explicacion: 'Nunca compartas códigos de verificación. El soporte legítimo no necesita que le entregues el código para entrar por ti.'
    },
    {
      texto: 'Rechazarla, no compartir códigos y revisar la cuenta desde el sitio o la aplicación oficial.',
      correcta: true,
      explicacion: 'Correcto. Rechaza la solicitud inesperada. Desde un dispositivo confiable, entra por el canal oficial, cambia la contraseña si sospechas que está expuesta y revisa las sesiones activas.'
    }
  ];

  function reiniciarMfa() {
    opcionesMfa.querySelectorAll('button').forEach((boton) => {
      boton.disabled = false;
      boton.classList.remove('cl-opcion--correcta', 'cl-opcion--incorrecta');
    });
    respuestaMfa.textContent = '';
    reintentarMfa.hidden = true;
    const primeraOpcion = opcionesMfa.querySelector('button');
    if (primeraOpcion) primeraOpcion.focus();
  }

  opcionesEscenario.forEach((opcion) => {
    const boton = crear('button', 'cl-opcion', opcion.texto);
    boton.type = 'button';
    boton.addEventListener('click', () => {
      opcionesMfa.querySelectorAll('button').forEach((otro) => { otro.disabled = true; });
      boton.classList.add(opcion.correcta ? 'cl-opcion--correcta' : 'cl-opcion--incorrecta');
      respuestaMfa.textContent = opcion.explicacion;
      cyberLab.registrarActividad('m2-escenario-mfa', { puntaje: opcion.correcta ? 1 : 0, total: 1 });
      cyberLab.mostrarResultado({
        titulo: opcion.correcta ? '¡Decisión segura!' : 'Piénsalo de nuevo',
        mensaje: opcion.explicacion,
        tipo: opcion.correcta ? 'exito' : 'info'
      });

      if (opcion.correcta) {
        progreso.mfa = true;
        reintentarMfa.hidden = true;
        actualizarProgreso();
      } else {
        reintentarMfa.hidden = false;
      }
    });
    opcionesMfa.appendChild(boton);
  });

  reintentarMfa.addEventListener('click', reiniciarMfa);
  tarjetaMfa.append(preguntaMfa, opcionesMfa, respuestaMfa, reintentarMfa);
  zona.appendChild(tarjetaMfa);

  /* ---------- 3. Evaluación final ---------- */
  const tarjetaEvaluacion = crearTarjeta(
    'm2-evaluacion',
    '3. Evaluación final',
    'Responde las cinco preguntas. Necesitas acertar al menos cuatro para aprobar. Si no lo logras al primer intento, revisa la retroalimentación y vuelve a intentarlo.'
  );
  const formularioEvaluacion = crear('form', 'm2-evaluacion-form');
  formularioEvaluacion.noValidate = true;

  const preguntas = [
    {
      id: 'contrasenas',
      pregunta: '¿Qué práctica protege mejor tus distintas cuentas?',
      opciones: [
        { texto: 'Usar una contraseña larga y diferente en cada cuenta.', correcta: true },
        { texto: 'Usar la misma contraseña para no olvidarla.', correcta: false },
        { texto: 'Añadir el año actual al nombre de usuario.', correcta: false }
      ],
      explicacion: 'Las claves únicas limitan el daño si una cuenta se ve comprometida; un gestor puede ayudarte a recordarlas.'
    },
    {
      id: 'factores',
      pregunta: '¿Cuál es un ejemplo de dos factores de categorías distintas?',
      opciones: [
        { texto: 'Una contraseña y un PIN.', correcta: false },
        { texto: 'Una contraseña y una confirmación en un dispositivo registrado.', correcta: true },
        { texto: 'Dos contraseñas distintas.', correcta: false }
      ],
      explicacion: 'La contraseña es algo que sabes; el dispositivo registrado es algo que tienes.'
    },
    {
      id: 'solicitud',
      pregunta: 'Te llega una solicitud MFA inesperada. ¿Qué debes hacer?',
      opciones: [
        { texto: 'Aprobarla para evitar que vuelva a aparecer.', correcta: false },
        { texto: 'Rechazarla y revisar la cuenta desde el canal oficial.', correcta: true },
        { texto: 'Enviar el código a quien te lo pida.', correcta: false }
      ],
      explicacion: 'Rechaza solicitudes que no iniciaste y nunca compartas códigos de verificación.'
    },
    {
      id: 'recuperacion',
      pregunta: '¿Cómo conviene guardar los códigos de respaldo de una cuenta?',
      opciones: [
        { texto: 'Publicarlos en una nota para encontrarlos fácilmente.', correcta: false },
        { texto: 'Guardarlos en un lugar privado y seguro, separado de la sesión que protegen.', correcta: true },
        { texto: 'Enviarlos a cualquier persona que ofrezca ayuda.', correcta: false }
      ],
      explicacion: 'Los códigos de respaldo son confidenciales: guárdalos en un lugar seguro y no los compartas.'
    },
    {
      id: 'enlaces',
      pregunta: 'Un mensaje inesperado te pide iniciar sesión mediante un enlace. ¿Cuál es la opción más segura?',
      opciones: [
        { texto: 'Abrir el enlace y escribir la contraseña rápidamente.', correcta: false },
        { texto: 'Entrar por tu cuenta a la aplicación o dirección oficial y revisar allí.', correcta: true },
        { texto: 'Responder con tu contraseña para confirmar que eres tú.', correcta: false }
      ],
      explicacion: 'Evita iniciar sesión desde enlaces inesperados; usa el sitio o la aplicación oficial.'
    }
  ];

  const retroalimentaciones = [];
  preguntas.forEach((pregunta, indicePregunta) => {
    const grupo = crear('fieldset', 'm2-evaluacion-pregunta');
    const leyenda = crear('legend', '', `${indicePregunta + 1}. ${pregunta.pregunta}`);
    grupo.appendChild(leyenda);
    const retro = crear('p', 'm2-evaluacion-retro');
    retro.id = `m2-retro-${pregunta.id}`;
    retro.hidden = true;
    retroalimentaciones.push(retro);

    pregunta.opciones.forEach((opcion, indiceOpcion) => {
      const idOpcion = `m2-respuesta-${pregunta.id}-${indiceOpcion}`;
      const etiqueta = crear('label', 'm2-evaluacion-opcion');
      const radio = crear('input', 'form-check-input');
      radio.type = 'radio';
      radio.name = pregunta.id;
      radio.id = idOpcion;
      radio.value = String(indiceOpcion);
      radio.setAttribute('aria-describedby', retro.id);
      const textoOpcion = crear('span', '', opcion.texto);
      etiqueta.htmlFor = idOpcion;
      etiqueta.append(radio, textoOpcion);
      grupo.appendChild(etiqueta);
    });

    grupo.appendChild(retro);
    formularioEvaluacion.appendChild(grupo);
  });

  const estadoEvaluacion = crear('p', 'm2-estado');
  estadoEvaluacion.id = 'm2-estado-evaluacion';
  estadoEvaluacion.setAttribute('role', 'status');
  estadoEvaluacion.setAttribute('aria-live', 'polite');

  const botonEvaluacion = crear('button', 'btn btn-cl-modulo mt-2', 'Revisar respuestas');
  botonEvaluacion.type = 'submit';
  formularioEvaluacion.append(estadoEvaluacion, botonEvaluacion);
  formularioEvaluacion.addEventListener('change', () => {
    if (progreso.evaluacion) return;
    retroalimentaciones.forEach((retro) => { retro.hidden = true; });
  });

  formularioEvaluacion.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const sinResponder = preguntas.find((pregunta) => !formularioEvaluacion.querySelector(`input[name="${pregunta.id}"]:checked`));
    if (sinResponder) {
      estadoEvaluacion.textContent = 'Responde todas las preguntas antes de revisar.';
      formularioEvaluacion.querySelector(`input[name="${sinResponder.id}"]`).focus();
      return;
    }

    let puntaje = 0;
    preguntas.forEach((pregunta) => {
      const seleccion = formularioEvaluacion.querySelector(`input[name="${pregunta.id}"]:checked`);
      const opcionElegida = pregunta.opciones[Number(seleccion.value)];
      const correcta = pregunta.opciones.find((opcion) => opcion.correcta);
      const retro = document.getElementById(`m2-retro-${pregunta.id}`);
      if (opcionElegida.correcta) {
        puntaje += 1;
        retro.textContent = `Correcto. ${pregunta.explicacion}`;
      } else {
        retro.textContent = `La opción más segura es: ${correcta.texto} ${pregunta.explicacion}`;
      }
      retro.hidden = false;
    });

    const aprobada = puntaje >= 4;
    cyberLab.registrarActividad('m2-evaluacion', { puntaje, total: preguntas.length });
    estadoEvaluacion.textContent = `Resultado: ${puntaje} de ${preguntas.length}. ${aprobada ? 'Evaluación aprobada.' : 'Necesitas al menos 4 aciertos; revisa la retroalimentación e inténtalo otra vez.'}`;
    cyberLab.mostrarResultado({
      titulo: aprobada ? '¡Evaluación aprobada!' : 'Sigue practicando',
      mensaje: `${estadoEvaluacion.textContent} ${preguntaSiguiente(puntaje)}`,
      tipo: aprobada ? 'exito' : 'info'
    });

    if (aprobada) {
      progreso.evaluacion = true;
      formularioEvaluacion.querySelectorAll('input').forEach((radio) => { radio.disabled = true; });
      botonEvaluacion.disabled = true;
      botonEvaluacion.textContent = 'Evaluación aprobada';
      actualizarProgreso();
    }
  });

  function preguntaSiguiente(puntaje) {
    return puntaje === preguntas.length
      ? '¡Excelente! Ya puedes aplicar estas recomendaciones.'
      : 'Recuerda proteger tus cuentas con claves únicas, MFA y recuperación segura.';
  }

  tarjetaEvaluacion.appendChild(formularioEvaluacion);
  zona.appendChild(tarjetaEvaluacion);
})();
