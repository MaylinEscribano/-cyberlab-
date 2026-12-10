
/* =============================================================
   CYBERLAB - MODULO 3
   Actividad: ¿Lo compartirias?
   Integrante 3 - Privacidad y recursos
   ============================================================= */

(function () {
  'use strict';

  const preguntas = [
    {
      tema: 'Datos personales y privacidad',
      contexto: 'Quieres publicar una fotografia donde aparece tu uniforme escolar y se distingue el nombre de tu colegio.',
      pregunta: '¿Que deberias hacer?',
      opciones: [
        {
          texto: 'Publicarla porque es solamente una fotografia.',
          correcta: false,
          explicacion: 'Una fotografia puede revelar informacion personal. El uniforme y el nombre del colegio pueden ayudar a identificar donde estudias.'
        },
        {
          texto: 'Evitar mostrar informacion que permita identificar tu colegio.',
          correcta: true,
          explicacion: '¡Correcto! Es importante proteger los datos que pueden revelar tu identidad o los lugares que frecuentas.'
        },
        {
          texto: 'Agregar la ubicacion para que tus amigos sepan donde estas.',
          correcta: false,
          explicacion: 'Compartir tu ubicacion puede revelar donde te encuentras y facilitar que otras personas te localicen.'
        }
      ]
    },
    {
      tema: 'Huella digital',
      contexto: 'Encuentras una publicacion antigua de tu perfil que contiene comentarios ofensivos sobre otra persona.',
      pregunta: '¿Que seria lo mas recomendable?',
      opciones: [
        {
          texto: 'Revisarla y eliminarla si es posible.',
          correcta: true,
          explicacion: '¡Muy bien! Lo que publicamos puede permanecer en internet y afectar nuestra reputacion. Revisar nuestras publicaciones ayuda a cuidar nuestra huella digital.'
        },
        {
          texto: 'Ignorarla porque es antigua.',
          correcta: false,
          explicacion: 'Aunque sea antigua, una publicacion puede seguir circulando y afectar la forma en que otras personas nos perciben.'
        },
        {
          texto: 'Compartirla nuevamente.',
          correcta: false,
          explicacion: 'Volver a compartirla aumenta su difusion y puede perjudicar a otras personas y tu propia reputacion digital.'
        }
      ]
    },
    {
      tema: 'Configuracion de privacidad',
      contexto: 'Creas una cuenta nueva en una red social y notas que cualquier persona puede ver tus fotografias y publicaciones.',
      pregunta: '¿Que deberias hacer para proteger tu cuenta?',
      opciones: [
        {
          texto: 'Dejarla publica para conseguir mas seguidores.',
          correcta: false,
          explicacion: 'Un perfil publico permite que personas desconocidas accedan a tus publicaciones e informacion.'
        },
        {
          texto: 'Compartir tu contrasena con tus amigos para que te ayuden.',
          correcta: false,
          explicacion: 'Nunca debes compartir tu contrasena. Es personal y permite acceder a tu cuenta.'
        },
        {
          texto: 'Revisar la configuracion y limitar quien puede ver tu contenido.',
          correcta: true,
          explicacion: '¡Correcto! Configurar la privacidad permite controlar quien puede ver tus publicaciones y comunicarse contigo.'
        }
      ]
    },
    {
      tema: 'Riesgos en redes sociales',
      contexto: 'Una persona desconocida te escribe por una red social y te pregunta tu direccion, numero de telefono y nombre completo.',
      pregunta: '¿Como deberias reaccionar?',
      opciones: [
        {
          texto: 'Responder porque parece una persona amable.',
          correcta: false,
          explicacion: 'No debes confiar automaticamente en desconocidos. Podrian utilizar tus datos para localizarte o contactarte.'
        },
        {
          texto: 'No compartir esos datos y bloquear o reportar la cuenta si es necesario.',
          correcta: true,
          explicacion: '¡Excelente! Proteger tu informacion personal y reportar comportamientos sospechosos ayuda a mantenerte seguro.'
        },
        {
          texto: 'Enviar solamente tu direccion.',
          correcta: false,
          explicacion: 'La direccion es un dato privado. Compartirla con desconocidos puede poner en riesgo tu seguridad.'
        }
      ]
    },
    {
      tema: 'Compartir informacion responsablemente',
      contexto: 'Estas de vacaciones y quieres publicar una fotografia de tu viaje. En ella aparecen tus boletos de avion con el codigo de reserva.',
      pregunta: '¿Cual es la decision mas segura?',
      opciones: [
        {
          texto: 'Publicar la fotografia completa para mostrar el viaje.',
          correcta: false,
          explicacion: 'Los boletos pueden contener codigos y datos de reserva que otras personas podrian utilizar indebidamente.'
        },
        {
          texto: 'Compartirla con todos y agregar las fechas del viaje.',
          correcta: false,
          explicacion: 'Ademas de revelar informacion del viaje, anunciar las fechas puede indicar cuando tu vivienda podria estar vacia.'
        },
        {
          texto: 'Ocultar los datos de los boletos y evitar publicar informacion sensible.',
          correcta: true,
          explicacion: '¡Correcto! Puedes compartir tus experiencias sin exponer codigos, documentos ni informacion que comprometa tu seguridad.'
        }
      ]
    }
  ];

  const zona = document.getElementById('m3-actividad');
  if (!zona) return;

  if (typeof CyberLab === 'undefined') {
    zona.textContent = 'No se pudo conectar con la plataforma CYBERLAB.';
    return;
  }

  let numeroPregunta = 0;
  let puntaje = 0;
  let respondida = false;
  let moduloCompletado = false;

  function crear(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function mostrarProgreso() {
    const progreso = crear('div', 'mb-3');
    const texto = crear(
      'p',
      'fw-semibold mb-2',
      `Situacion ${numeroPregunta + 1} de ${preguntas.length}`
    );

    const barra = crear('div', 'progress');
    barra.setAttribute('role', 'progressbar');
    barra.setAttribute('aria-valuenow', numeroPregunta + 1);
    barra.setAttribute('aria-valuemin', '0');
    barra.setAttribute('aria-valuemax', preguntas.length);

    const relleno = crear('div', 'progress-bar');
    relleno.style.width =
      `${((numeroPregunta + 1) / preguntas.length) * 100}%`;

    barra.appendChild(relleno);
    progreso.append(texto, barra);

    return progreso;
  }

  function mostrarPregunta() {
    respondida = false;
    zona.replaceChildren();

    const pregunta = preguntas[numeroPregunta];

    zona.appendChild(mostrarProgreso());

    zona.appendChild(
      crear('span', 'badge text-bg-light mb-2', pregunta.tema)
    );

    zona.appendChild(
      crear('p', 'mb-3', pregunta.contexto)
    );

    const titulo = crear('p', 'fw-bold mb-3', pregunta.pregunta);
    titulo.id = 'm3-pregunta-actual';
    zona.appendChild(titulo);

    const opciones = crear('div', 'cl-opciones');
    opciones.setAttribute('role', 'group');
    opciones.setAttribute('aria-labelledby', 'm3-pregunta-actual');

    pregunta.opciones.forEach((opcion) => {
      const boton = crear('button', 'cl-opcion', opcion.texto);
      boton.type = 'button';

      boton.addEventListener('click', () => {
        responder(opcion, boton, opciones);
      });

      opciones.appendChild(boton);
    });

    zona.appendChild(opciones);

    zona.appendChild(
      crear(
        'p',
        'text-secondary small mt-3',
        'Selecciona una respuesta para continuar.'
      )
    );
  }

  function responder(opcion, boton, opciones) {
    if (respondida) return;
    respondida = true;

    opciones.querySelectorAll('button').forEach((elemento) => {
      elemento.disabled = true;
    });

    boton.classList.add(
      opcion.correcta
        ? 'cl-opcion--correcta'
        : 'cl-opcion--incorrecta'
    );

    if (opcion.correcta) {
      puntaje++;
    }

    CyberLab.mostrarResultado({
      titulo: opcion.correcta ? '¡Respuesta correcta!' : '¡Puedes mejorar!',
      mensaje: opcion.explicacion,
      tipo: opcion.correcta ? 'exito' : 'error'
    });

    const siguiente = crear(
      'button',
      'btn btn-primary mt-3',
      numeroPregunta === preguntas.length - 1
        ? 'Ver resultado final'
        : 'Siguiente situacion'
    );

    siguiente.type = 'button';

    siguiente.addEventListener('click', () => {
      numeroPregunta++;

      if (numeroPregunta < preguntas.length) {
        mostrarPregunta();
      } else {
        finalizarActividad();
      }
    });

    zona.appendChild(siguiente);
    siguiente.focus();
  }

  function finalizarActividad() {
    zona.replaceChildren();

    const porcentaje = (puntaje / preguntas.length) * 100;

    zona.appendChild(
      crear('h3', 'h4 fw-bold mb-3', '¡Actividad completada!')
    );

    zona.appendChild(
      crear(
        'p',
        'mb-2',
        `Obtuviste ${puntaje} de ${preguntas.length} respuestas correctas.`
      )
    );

    const barra = crear('div', 'progress mb-3');
    barra.setAttribute('role', 'progressbar');
    barra.setAttribute('aria-valuenow', porcentaje);
    barra.setAttribute('aria-valuemin', '0');
    barra.setAttribute('aria-valuemax', '100');

    const relleno = crear('div', 'progress-bar');
    relleno.style.width = `${porcentaje}%`;
    barra.appendChild(relleno);

    zona.appendChild(barra);

    let mensaje = '';

    if (puntaje === 5) {
      mensaje = '¡Excelente! Demostraste que sabes proteger tu privacidad e identidad digital.';
    } else if (puntaje >= 3) {
      mensaje = '¡Buen trabajo! Tienes una buena base, pero puedes seguir aprendiendo a proteger tu informacion.';
    } else {
      mensaje = 'Sigue practicando. Recuerda revisar la informacion que compartes y proteger tus datos personales.';
    }

    zona.appendChild(crear('p', 'mb-3', mensaje));

    // Registrar el resultado total de la actividad.
    CyberLab.registrarActividad('m3-lo-compartirias', {
      puntaje: puntaje,
      total: preguntas.length
    });

    // Completar el modulo solamente una vez.
    if (!moduloCompletado) {
      CyberLab.completarModulo();
      moduloCompletado = true;
    }

    CyberLab.mostrarResultado({
      titulo: 'Resultado de tu actividad',
      mensaje: `Tu calificacion fue ${puntaje} de 5 (${porcentaje}%). ${mensaje}`,
      tipo: puntaje >= 3 ? 'exito' : 'info'
    });

    const repetir = crear(
      'button',
      'btn btn-outline-primary mt-2',
      'Volver a intentarlo'
    );

    repetir.type = 'button';
    repetir.addEventListener('click', reiniciarActividad);

    zona.appendChild(repetir);
  }

  function reiniciarActividad() {
    numeroPregunta = 0;
    puntaje = 0;
    mostrarPregunta();
  }

  // Iniciar la actividad.
  mostrarPregunta();

})();
