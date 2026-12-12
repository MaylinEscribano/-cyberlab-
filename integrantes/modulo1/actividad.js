/* =============================================================
   MÓDULO 1 · actividad.js — Integrante 1 (Pedagogía y contenido)
   Actividad con dos modos:
   · Verdadero o falso (práctica)
   · Analiza el mensaje (evaluación, 4 opciones)
   ============================================================= */
(function () {
  'use strict';

  const zona = document.getElementById('m1-actividad');
  if (!zona) return;

  const CANALES = {
    sms:      { icono: 'bi-chat-left-text-fill', nombre: 'SMS' },
    whatsapp: { icono: 'bi-whatsapp',            nombre: 'WhatsApp' },
    correo:   { icono: 'bi-envelope-fill',       nombre: 'Correo' }
  };

  /* ---------- MODO 1: VERDADERO O FALSO ---------- */
  const AFIRMACIONES = [
    {
      texto: 'Si una página muestra el candado (https) en la barra de dirección, es seguro escribir ahí tus datos.',
      respuesta: false,
      explicacion: 'El candado solo indica que la conexión está cifrada. Cualquier persona, incluido un estafador, puede obtener un certificado https gratis para su sitio falso.'
    },
    {
      texto: 'Un mensaje que llega desde el número de un amigo guardado en tus contactos puede ser un fraude.',
      respuesta: true,
      explicacion: 'Si a tu amigo le robaron la cuenta, el atacante te escribe desde su número real. Ante pedidos de dinero o códigos, confirma con una llamada.'
    },
    {
      texto: 'Un correo sin faltas de ortografía y con el logo correcto de la empresa probablemente es legítimo.',
      respuesta: false,
      explicacion: 'Copiar un logo toma segundos, y muchos estafadores usan herramientas de IA para redactar sin errores. Revisa el remitente, el enlace y lo que te piden.'
    },
    {
      texto: 'Un mensaje puede ser fraude aunque no tenga ningún enlace.',
      respuesta: true,
      explicacion: 'Algunos fraudes solo buscan que respondas, que llames a un número o que compartas un código. El enlace no es la única trampa.'
    },
    {
      texto: 'Con la verificación en dos pasos activada, es imposible que te roben la cuenta.',
      respuesta: false,
      explicacion: 'Reduce muchísimo el riesgo, pero si alguien te convence de darle el código, puede entrar igual. Por eso ese código nunca se comparte.'
    },
    {
      texto: 'Si en un correo aparece "Instagram" como remitente, el correo fue enviado por Instagram.',
      respuesta: false,
      explicacion: 'El nombre visible del remitente se puede escribir a mano. Incluso la dirección se puede falsificar. Lo más seguro es verificar entrando tú mismo a la app.'
    },
    {
      texto: 'El enlace banco-istmeno.com.pagos-seguros.net pertenece al Banco Istmeño.',
      respuesta: false,
      explicacion: 'Lee el dominio de derecha a izquierda: el sitio real es pagos-seguros.net. Todo lo que está antes es decoración.'
    },
    {
      texto: 'Una oferta de trabajo que al inicio te paga de verdad una pequeña cantidad puede ser una estafa.',
      respuesta: true,
      explicacion: 'Es la técnica de las estafas de "tareas": te pagan poco al principio para ganar tu confianza y después te piden depositar dinero para "desbloquear" ganancias mayores.'
    },
    {
      texto: 'Todos los enlaces acortados (como bit.ly) son fraudulentos.',
      respuesta: false,
      explicacion: 'Empresas y profesores también los usan. No son fraude por sí mismos, pero esconden el destino: si no esperabas el mensaje, no lo abras.'
    },
    {
      texto: 'Si tu banco te avisa de una compra que no hiciste, lo más seguro es llamar al número que aparece en ese mismo mensaje.',
      respuesta: false,
      explicacion: 'Ese número podría ser del estafador. Llama al número impreso en el reverso de tu tarjeta o al que aparece en el sitio oficial del banco.'
    }
  ];

  /* ---------- MODO 2: ANALIZA EL MENSAJE ----------
     La PRIMERA opción es la correcta (se barajan al mostrarse).
     Formato de cada opción: "Veredicto: razón". */
  const MENSAJES = [
    {
      canal: 'correo',
      remitente: 'Instagram',
      detalle: 'security@mail.instagram.com',
      texto: 'Recibimos una solicitud para cambiar el correo electrónico asociado a tu cuenta. Si no fuiste tú, revisa la actividad reciente para proteger tu cuenta:',
      enlace: 'instagram.com.revision-cuenta.co/login',
      opciones: [
        'Fraude: el dominio real del enlace es revision-cuenta.co; "instagram.com" al inicio es solo decoración.',
        'Confiable: el enlace empieza con instagram.com y el remitente es una dirección oficial.',
        'Fraude: Instagram nunca envía avisos por correo sobre cambios en la cuenta.',
        'Confiable: no pide la contraseña directamente, solo revisar la actividad.'
      ],
      explicacion: 'El remitente se puede falsificar y la redacción correcta es parte del disfraz. Lo que delata el fraude es el enlace: termina en revision-cuenta.co. Instagram sí envía avisos de este tipo, por eso la opción que dice "nunca" es falsa.'
    },
    {
      canal: 'correo',
      remitente: 'Coordinación Académica',
      detalle: 'coordinacion@colegio.edu.pa',
      texto: 'Estimados estudiantes: ya están publicadas las notas del primer trimestre. Pueden consultarlas en la plataforma con su usuario habitual:',
      enlace: 'classroom.google.com',
      opciones: [
        'Confiable: viene del dominio del colegio, el enlace lleva al sitio real de la plataforma y no pide datos por mensaje.',
        'Fraude: cualquier correo que incluya un enlace debe considerarse peligroso.',
        'Fraude: los colegios no publican notas por correo electrónico.',
        'Confiable: menciona el trimestre, así que conoce tu información.'
      ],
      explicacion: 'Que tenga un enlace no lo vuelve peligroso: classroom.google.com es el sitio real y el remitente usa el dominio del colegio. Que mencione el trimestre no prueba nada; lo importante es que no te pide datos. Si dudas, entra a Classroom desde tu navegador.'
    },
    {
      canal: 'sms',
      remitente: 'Banco Istmeño',
      detalle: 'Número corto: 2020',
      texto: 'Banco Istmeño: detectamos un intento de compra por B/. 389.00 con tu tarjeta. Un agente te llamará en los próximos minutos para verificar tu identidad. Ten tu tarjeta a mano.',
      opciones: [
        'Fraude: prepara una llamada para pedirte los datos de la tarjeta; un banco no te pide tenerla a mano para dictarla.',
        'Confiable: no trae ningún enlace, así que no hay riesgo.',
        'Confiable: viene de un número corto, que solo pueden usar los bancos.',
        'Fraude: el monto es demasiado alto para ser una compra real.'
      ],
      explicacion: 'No hay enlace, pero el mensaje prepara el engaño: en la "llamada del banco" te pedirán el número, la fecha y el código de seguridad. El nombre y el número del remitente de un SMS se pueden falsificar. Ante la duda, llama tú al número del reverso de tu tarjeta.'
    },
    {
      canal: 'whatsapp',
      remitente: 'Sofía (compañera)',
      detalle: 'Contacto guardado',
      texto: '¡Hola! Estoy participando en el concurso de baile del colegio 💃 ¿Me ayudas votando? Solo tienes que entrar con tu número de teléfono aquí:',
      enlace: 'votacion-concurso.site/v?id=4471',
      opciones: [
        'Fraude: piden tu número en un sitio desconocido; así suelen robar cuentas de WhatsApp con el código que llega después.',
        'Confiable: viene de una compañera que tienes guardada en tus contactos.',
        'Fraude: los concursos escolares no se votan en línea.',
        'Confiable: no pide dinero ni contraseñas, solo un voto.'
      ],
      explicacion: 'El mensaje viene de un contacto real, pero su cuenta pudo haber sido robada. Al poner tu número en ese sitio, el atacante solicita un código de WhatsApp a tu nombre y luego te lo pide con cualquier excusa. Confirma con una llamada antes de votar.'
    },
    {
      canal: 'correo',
      remitente: 'Google',
      detalle: 'no-reply@accounts.google.com',
      texto: 'Alerta de seguridad crítica: alguien acaba de usar tu contraseña para intentar iniciar sesión en tu cuenta. Google bloqueó el intento. Revisa la actividad de seguridad en tu cuenta de Google.',
      opciones: [
        'Confiable: no pide datos ni trae enlaces, y puedes comprobarlo entrando tú mismo a tu cuenta.',
        'Fraude: usa palabras de urgencia como "crítica".',
        'Fraude: Google no envía alertas de seguridad por correo.',
        'Confiable: dice que el intento fue bloqueado, así que no hay nada de qué preocuparse.'
      ],
      explicacion: 'La urgencia por sí sola no prueba un fraude. Este aviso no pide nada y lo puedes verificar por tu cuenta. Ojo: que diga "bloqueado" no significa que no debas hacer nada; si alguien tiene tu contraseña, cámbiala.'
    },
    {
      canal: 'correo',
      remitente: 'Programa Becas Talento Joven',
      detalle: 'becas@talentojoven-pa.org',
      texto: 'Felicidades: fuiste preseleccionado para una beca completa de estudios superiores. Para reservar tu cupo, realiza un depósito de B/. 25.00 por gastos administrativos antes del viernes.',
      opciones: [
        'Fraude: te piden pagar para recibir un beneficio que no solicitaste.',
        'Confiable: el dominio .org solo lo pueden usar organizaciones verificadas.',
        'Confiable: el monto es pequeño y razonable para un trámite.',
        'Fraude: las becas nunca se anuncian por correo electrónico.'
      ],
      explicacion: 'Pagar para recibir una beca, un premio o un trabajo es la señal más clara de estafa. Cualquier persona puede registrar un dominio .org, sin verificación. Y las becas reales sí pueden anunciarse por correo, pero no cobran por reservar un cupo.'
    },
    {
      canal: 'sms',
      remitente: 'WhatsApp',
      detalle: 'Número corto',
      contexto: 'Tú no solicitaste ningún código.',
      texto: 'Tu código de WhatsApp: 482-913. No compartas este código con nadie.',
      opciones: [
        'Legítimo, pero alerta: si no lo pediste, alguien intenta registrar tu número en otro teléfono; no lo compartas.',
        'Fraude: como no lo pediste, el SMS es falso y puedes ignorarlo sin más.',
        'Confiable: puedes pasárselo a un amigo si te lo pide, porque viene de WhatsApp.',
        'Fraude: WhatsApp no envía códigos por SMS.'
      ],
      explicacion: 'El SMS es real: WhatsApp sí envía estos códigos. El peligro está en lo que significa: alguien intentó registrar tu número y probablemente te escribirá para pedírtelo. No lo compartas y activa la verificación en dos pasos.'
    }
  ];

  const MODOS = {
    vf:      { titulo: 'Verdadero o falso', id: 'm1-verdadero-falso' },
    analiza: { titulo: 'Analiza el mensaje', id: 'm1-analiza-mensaje' }
  };

  let modo, preguntas, indice, puntos, respuesta;

  /* ---------- utilidades ---------- */
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined && texto !== null) el.textContent = texto;
    return el;
  }

  function icono(clase) {
    const i = crear('i', 'bi ' + clase);
    i.setAttribute('aria-hidden', 'true');
    return i;
  }

  function barajar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  /* ---------- menú de modos ---------- */
  function mostrarMenu() {
    zona.replaceChildren();
    const grid = crear('div', 'm1-modos');
    grid.append(
      tarjetaModo('vf', 'bi-toggles', 'Verdadero o falso',
        `${AFIRMACIONES.length} afirmaciones sobre seguridad digital. Algunas suenan lógicas, pero no lo son.`),
      tarjetaModo('analiza', 'bi-search', 'Analiza el mensaje',
        `${MENSAJES.length} mensajes simulados. Elige la mejor respuesta entre cuatro opciones muy parecidas.`)
    );
    zona.append(crear('p', 'm1-menu-intro', 'Elige un modo. Puedes hacer los dos.'), grid);
  }

  function tarjetaModo(id, ic, titulo, desc) {
    const btn = crear('button', 'm1-modo');
    btn.type = 'button';
    btn.append(
      icono(ic + ' m1-modo-icono'),
      crear('span', 'm1-modo-titulo', titulo),
      crear('span', 'm1-modo-desc', desc),
      crear('span', 'm1-modo-accion', 'Empezar →')
    );
    btn.addEventListener('click', () => iniciar(id));
    return btn;
  }

  /* ---------- flujo ---------- */
  function iniciar(id) {
    modo = id;
    if (id === 'vf') {
      preguntas = barajar(AFIRMACIONES);
    } else {
      preguntas = barajar(MENSAJES).map((p) => Object.assign({}, p, {
        mezcla: barajar(p.opciones.map((texto, i) => ({ texto, correcta: i === 0 })))
      }));
    }
    indice = 0;
    puntos = 0;
    respuesta = null;
    render();
  }

  function render() {
    zona.replaceChildren();
    if (indice >= preguntas.length) return finalizar();

    zona.append(cabecera());
    const p = preguntas[indice];
    zona.append(modo === 'vf' ? renderVF(p) : renderAnaliza(p));

    if (respuesta) {
      const sig = zona.querySelector('.m1-siguiente');
      if (sig) sig.focus();
    }
  }

  function cabecera() {
    const cont = crear('div', 'm1-cabecera');
    const pct = Math.round((indice / preguntas.length) * 100);

    const barra = crear('div', 'progress m1-progreso');
    barra.setAttribute('role', 'progressbar');
    barra.setAttribute('aria-label', 'Progreso de la actividad');
    barra.setAttribute('aria-valuenow', pct);
    barra.setAttribute('aria-valuemin', '0');
    barra.setAttribute('aria-valuemax', '100');
    const relleno = crear('div', 'progress-bar');
    relleno.style.width = pct + '%';
    barra.append(relleno);

    cont.append(
      crear('span', 'm1-contador', `${indice + 1} de ${preguntas.length}`),
      barra,
      crear('span', 'm1-puntos', `${puntos} pts`)
    );
    return cont;
  }

  function marcar(btn, esCorrecta, fueElegida) {
    btn.disabled = true;
    if (esCorrecta) btn.classList.add('m1-opcion--correcta');
    else if (fueElegida) btn.classList.add('m1-opcion--incorrecta');
  }

  /* ---------- modo V/F ---------- */
  function renderVF(p) {
    const cont = crear('div', 'm1-pregunta');

    const tarjeta = crear('div', 'm1-afirmacion');
    tarjeta.append(crear('span', 'm1-etiqueta', 'Afirmación'), crear('p', 'm1-afirmacion-texto', p.texto));

    const botones = crear('div', 'm1-decision');
    [
      { valor: true,  texto: 'Verdadero', ic: 'bi-check-lg' },
      { valor: false, texto: 'Falso',     ic: 'bi-x-lg' }
    ].forEach((op) => {
      const btn = crear('button', 'm1-opcion m1-opcion--centro');
      btn.type = 'button';
      btn.append(icono(op.ic + ' me-2'), document.createTextNode(op.texto));
      if (respuesta) marcar(btn, op.valor === p.respuesta, op.valor === respuesta.elegida);
      else btn.addEventListener('click', () => responder(op.valor === p.respuesta, op.valor));
      botones.append(btn);
    });

    cont.append(tarjeta, botones);

    if (respuesta) {
      const titulo = (respuesta.correcta ? 'Correcto. ' : 'Incorrecto. ') +
        (p.respuesta ? 'La afirmación es verdadera.' : 'La afirmación es falsa.');
      cont.append(retro(respuesta.correcta, titulo, p.explicacion));
    }
    return cont;
  }

  /* ---------- modo Analiza ---------- */
  function tarjetaMensaje(m) {
    const canal = CANALES[m.canal];
    const tarjeta = crear('article', 'cl-mensaje-simulado m1-mensaje');
    tarjeta.setAttribute('aria-label', `Mensaje simulado por ${canal.nombre}`);

    const cabeza = crear('div', 'cl-mensaje-remitente');
    const quien = crear('div', 'm1-remitente');
    quien.append(crear('strong', null, m.remitente), crear('small', 'd-block text-muted', m.detalle));
    cabeza.append(icono(canal.icono), quien, crear('span', 'cl-ficticio ms-auto', 'FICTICIO'));

    tarjeta.append(cabeza, crear('p', 'm1-mensaje-texto', m.texto));
    if (m.enlace) tarjeta.append(crear('span', 'm1-enlace', m.enlace));
    return tarjeta;
  }

  function renderAnaliza(p) {
    const cont = crear('div', 'm1-pregunta');

    if (p.contexto) {
      const c = crear('p', 'm1-contexto');
      c.append(icono('bi-info-circle me-2'), document.createTextNode(p.contexto));
      cont.append(c);
    }

    cont.append(tarjetaMensaje(p), crear('p', 'm1-pregunta-titulo', '¿Cuál es la mejor respuesta?'));

    const lista = crear('div', 'm1-opciones');
    p.mezcla.forEach((op, i) => {
      const btn = crear('button', 'm1-opcion');
      btn.type = 'button';
      const corte = op.texto.indexOf(':');
      btn.append(
        crear('strong', null, op.texto.slice(0, corte + 1)),
        document.createTextNode(op.texto.slice(corte + 1))
      );
      if (respuesta) marcar(btn, op.correcta, i === respuesta.elegida);
      else btn.addEventListener('click', () => responder(op.correcta, i));
      lista.append(btn);
    });
    cont.append(lista);

    if (respuesta) {
      cont.append(retro(respuesta.correcta,
        respuesta.correcta ? 'Correcto.' : 'No era la mejor respuesta.', p.explicacion));
    }
    return cont;
  }

  /* ---------- respuesta y retroalimentación ---------- */
  function responder(correcta, elegida) {
    respuesta = { correcta, elegida };
    if (correcta) puntos++;
    render();
  }

  function retro(ok, titulo, texto) {
    const bloque = crear('div');
    const caja = crear('div', 'm1-retro ' + (ok ? 'm1-retro--ok' : 'm1-retro--error'));
    caja.setAttribute('role', 'status');

    const cabeza = crear('p', 'm1-retro-titulo');
    cabeza.append(icono(ok ? 'bi-check-circle-fill' : 'bi-x-circle-fill'), document.createTextNode(titulo));
    caja.append(cabeza, crear('p', 'mb-0', texto));

    const ultimo = indice === preguntas.length - 1;
    const sig = crear('button', 'btn btn-cl w-100 m1-siguiente', ultimo ? 'Ver resultados' : 'Siguiente');
    sig.type = 'button';
    sig.addEventListener('click', () => {
      indice++;
      respuesta = null;
      render();
    });

    bloque.append(caja, sig);
    return bloque;
  }

  /* ---------- final ---------- */
  function finalizar() {
    const total = preguntas.length;
    const proporcion = puntos / total;
    const otro = modo === 'vf' ? 'analiza' : 'vf';

    if (window.CyberLab) {
      CyberLab.registrarActividad(MODOS[modo].id, { puntaje: puntos, total: total });
      CyberLab.mostrarResultado({
        titulo: MODOS[modo].titulo + ' completado',
        mensaje: `Obtuviste ${puntos} de ${total} puntos.`,
        tipo: proporcion === 1 ? 'exito' : (proporcion >= 0.6 ? 'info' : 'error')
      });
      CyberLab.completarModulo();
    }

    let nivel;
    if (proporcion >= 0.9) nivel = 'Tienes muy buen criterio. Comparte estas reglas con tu familia: son quienes más reciben este tipo de engaños.';
    else if (proporcion >= 0.6) nivel = 'Vas bien, pero algunas trampas te hicieron dudar. Revisa las explicaciones e inténtalo de nuevo.';
    else nivel = 'Te recomendamos repasar los temas 2, 3 y 4 de la lección antes de volver a intentarlo.';

    const reglas = crear('ol', 'm1-reglas');
    [
      '¿Quién lo envía realmente? El nombre y el número se pueden falsificar.',
      '¿A dónde lleva el enlace? Lee el dominio de derecha a izquierda.',
      '¿Qué me pide? Datos, códigos o pagos son alerta roja, aunque el mensaje parezca real.'
    ].forEach((r) => reglas.append(crear('li', null, r)));

    const repetir = crear('button', 'btn btn-outline-secondary', 'Repetir este modo');
    repetir.type = 'button';
    repetir.addEventListener('click', () => iniciar(modo));

    const cambiar = crear('button', 'btn btn-cl', 'Probar: ' + MODOS[otro].titulo);
    cambiar.type = 'button';
    cambiar.addEventListener('click', () => iniciar(otro));

    const acciones = crear('div', 'm1-final-acciones');
    acciones.append(repetir, cambiar);

    const final = crear('div', 'm1-final');
    final.append(
      icono('bi-shield-check m1-final-icono'),
      crear('p', 'm1-final-modo', MODOS[modo].titulo),
      crear('p', 'm1-final-puntaje', `${puntos} / ${total}`),
      crear('p', 'm1-final-nivel', nivel),
      crear('p', 'fw-semibold mb-1', 'Antes de hacer clic, pregúntate:'),
      reglas,
      acciones
    );
    zona.append(final);
  }

  mostrarMenu();

  /* ---------- Lógica del Analizador de Enlaces (Módulo 1) ---------- */
  const inputEnlace = document.getElementById('m1-input-enlace');
  const btnAnalizar = document.getElementById('m1-btn-analizar');
  const resultadoAnalisis = document.getElementById('m1-resultado-analisis');
  const dominioRealDiv = document.getElementById('m1-dominio-real');
  const listaBanderas = document.getElementById('m1-lista-banderas');

  if (btnAnalizar) {
    const botonesEjemplo = document.querySelectorAll('.m1-ejemplo-btn');
    
    botonesEjemplo.forEach(btn => {
      btn.addEventListener('click', () => {
        inputEnlace.value = btn.getAttribute('data-url');
        btnAnalizar.click();
      });
    });

    btnAnalizar.addEventListener('click', () => {
      let url = inputEnlace.value.trim().toLowerCase();
      if (!url) return;

      let dominioCompleto = url.replace(/^https?:\/\//, '').split('/')[0];
      let partes = dominioCompleto.split('.');
      let dominioReal = "";
      let banderas = [];

      if (partes.length >= 2) {
        const TLDs = ['com', 'org', 'net', 'edu', 'gob', 'gov', 'mil', 'info', 'biz'];
        if (partes.length > 2) {
           const penultimo = partes[partes.length - 2];
           if (TLDs.includes(penultimo)) {
               dominioReal = partes.slice(-3).join('.');
           } else {
               dominioReal = partes.slice(-2).join('.');
           }
        } else {
            dominioReal = dominioCompleto;
        }

        // Analizar banderas
        if (dominioCompleto.includes('.xyz') || dominioCompleto.includes('.top') || dominioCompleto.includes('.site') || dominioCompleto.includes('.online')) {
          banderas.push("Usa una extensión de dominio muy común en estafas (.xyz, .top, .site).");
        }
        if (/[0-9]/.test(dominioCompleto.split('.')[0])) {
           banderas.push("El nombre del sitio contiene números en lugar de letras (ej. netfl1x).");
        }
        if (url.includes('actualizacion') || url.includes('seguridad') || url.includes('premios') || url.includes('login')) {
           banderas.push("Usa palabras de urgencia o engaño en la dirección web (seguridad, premios, login).");
        }
        if (partes.length > 3) {
           banderas.push("Tiene demasiados puntos. Probablemente están ocultando el dominio real con subdominios falsos.");
        }
        if (!url.startsWith('https://') && url !== '') {
           banderas.push("No usa el protocolo de seguridad HTTPS.");
        }
      } else {
        dominioReal = "Enlace inválido o incompleto.";
      }

      resultadoAnalisis.classList.remove('d-none');
      dominioRealDiv.textContent = dominioReal;
      
      listaBanderas.innerHTML = ''; 
      if (banderas.length === 0) {
        document.getElementById('m1-banderas-rojas').className = 'alert alert-success border-0 shadow-sm';
        document.querySelector('#m1-banderas-rojas h5').innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Sin banderas rojas evidentes';
        listaBanderas.innerHTML = '<li>El enlace parece seguro, pero recuerda verificar siempre entrando desde la app oficial.</li>';
      } else {
        document.getElementById('m1-banderas-rojas').className = 'alert alert-danger border-0 shadow-sm';
        document.querySelector('#m1-banderas-rojas h5').innerHTML = '<i class="bi bi-exclamation-triangle-fill me-2"></i>Banderas rojas detectadas:';
        banderas.forEach(bandera => {
          const li = document.createElement('li');
          li.textContent = bandera;
          listaBanderas.appendChild(li);
        });
      }
    });
  }

})();