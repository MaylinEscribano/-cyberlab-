/* =============================================================
   CYBERLAB · js/puente.js
   Conecta el contenido de cada integrante con la plataforma.

   Inclúyelo en tu contenido.html ANTES de tu actividad.js:
       <script src="../../js/puente.js"></script>
       <script src="actividad.js"></script>

   Te da el objeto global CyberLab:
       CyberLab.registrarActividad('id', { puntaje: 8, total: 10 })
       CyberLab.completarModulo()
       CyberLab.mostrarResultado({ titulo, mensaje, tipo: 'exito' | 'error' | 'info' })
       CyberLab.notificar('Texto corto')
       CyberLab.otorgarInsignia('id', 'Nombre', 'bi-icono', 'Descripción')
       CyberLab.irArriba()
       CyberLab.enPlataforma   → true si se ve dentro de la plataforma

   Si abres contenido.html directamente (doble clic), funciona en
   "modo prueba": verás los avisos, pero los puntos no se guardan.
   ============================================================= */
(function () {
  'use strict';

  const enPlataforma = window.parent !== window;

  function enviar(tipo, datos) {
    if (enPlataforma) window.parent.postMessage({ cyberlab: true, tipo, datos: datos || {} }, '*');
  }

  /* ---------- Altura automática del contenido ---------- */
  let ultimaAltura = 0;
  function informarAltura() {
    const altura = Math.ceil(document.documentElement.offsetHeight);
    if (Math.abs(altura - ultimaAltura) > 1) {
      ultimaAltura = altura;
      enviar('altura', { altura });
    }
  }

  if (enPlataforma) {
    window.addEventListener('load', informarAltura);
    if ('ResizeObserver' in window) {
      new ResizeObserver(informarAltura).observe(document.documentElement);
    } else {
      setInterval(informarAltura, 500);
    }
  }

  /* ---------- Enlaces internos (#seccion) ----------
     Dentro de la plataforma tu página no tiene barra de desplazamiento
     propia, así que pedimos a la plataforma que se desplace. */
  document.addEventListener('click', (e) => {
    if (!enPlataforma) return;
    const enlace = e.target.closest('a[href^="#"]');
    if (!enlace) return;
    const destino = document.getElementById(enlace.getAttribute('href').slice(1));
    if (!destino) return;
    e.preventDefault();
    enviar('desplazar', { y: destino.getBoundingClientRect().top + window.scrollY });
    if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
    destino.focus({ preventScroll: true });
  });

  /* ---------- Avisos en modo prueba ---------- */
  function avisoLocal(texto) {
    let zona = document.getElementById('cl-toasts');
    if (!zona) {
      zona = document.createElement('div');
      zona.id = 'cl-toasts';
      zona.className = 'cl-toasts';
      zona.setAttribute('role', 'status');
      document.body.appendChild(zona);
    }
    const aviso = document.createElement('div');
    aviso.className = 'cl-toast';
    aviso.innerHTML = '<i class="bi bi-bug" aria-hidden="true"></i><span></span>';
    aviso.querySelector('span').textContent = texto;
    zona.appendChild(aviso);
    setTimeout(() => aviso.remove(), 4000);
    console.info('[CYBERLAB · modo prueba]', texto);
  }

  function ventanaLocal(titulo, mensaje) {
    const capa = document.createElement('div');
    capa.className = 'cl-local-capa';
    capa.innerHTML = `
      <div class="cl-local-ventana" role="dialog" aria-modal="true" aria-labelledby="cl-local-titulo">
        <h2 class="h4 fw-bold" id="cl-local-titulo"></h2>
        <p></p>
        <button type="button" class="btn btn-cl px-4">Continuar</button>
      </div>`;
    capa.querySelector('h2').textContent = titulo;
    capa.querySelector('p').textContent = mensaje;
    const cerrar = () => capa.remove();
    capa.querySelector('button').addEventListener('click', cerrar);
    capa.addEventListener('click', (e) => { if (e.target === capa) cerrar(); });
    document.body.appendChild(capa);
    capa.querySelector('button').focus();
  }

  /* ---------- API pública ---------- */
  const CyberLab = {
    enPlataforma,

    /** Registra el resultado de una actividad. Los puntos los calcula la plataforma
        (20 por actividad, proporcional al puntaje). Si se repite, cuenta la mejor nota. */
    registrarActividad(id, opciones) {
      const o = opciones || {};
      enviar('actividad', { id: String(id || 'actividad'), puntaje: o.puntaje, total: o.total, puntos: o.puntos });
      if (!enPlataforma) avisoLocal(`Actividad "${id}" registrada (${o.puntaje ?? '-'} de ${o.total ?? '-'})`);
    },

    /** Marca tu módulo como completado (+50 puntos e insignia del módulo). */
    completarModulo() {
      enviar('completarModulo');
      if (!enPlataforma) avisoLocal('Módulo completado (+50 puntos e insignia)');
    },

    /** Muestra una ventana con retroalimentación. tipo: 'exito' | 'error' | 'info'. */
    mostrarResultado(datos) {
      const d = datos || {};
      if (enPlataforma) enviar('resultado', { titulo: d.titulo, mensaje: d.mensaje, tipo: d.tipo, puntos: d.puntos });
      else ventanaLocal(d.titulo || 'Resultado', d.mensaje || '');
    },

    /** Aviso corto en la esquina de la pantalla. */
    notificar(mensaje, tipo) {
      if (enPlataforma) enviar('notificar', { mensaje, tipo });
      else avisoLocal(mensaje);
    },

    /** Insignia especial de tu módulo (además de la que da completarModulo). */
    otorgarInsignia(id, nombre, icono, descripcion) {
      enviar('insignia', { id, nombre, icono, descripcion });
      if (!enPlataforma) avisoLocal(`Insignia "${nombre}" otorgada`);
    },

    /** Lleva al estudiante al inicio de tu contenido. */
    irArriba() {
      if (enPlataforma) enviar('desplazar', { y: 0 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.CyberLab = CyberLab;

  /* ---------- Arranque ---------- */
  function iniciar() {
    if (!enPlataforma) {
      document.body.classList.add('cl-modo-prueba');
      const aviso = document.createElement('div');
      aviso.className = 'cl-aviso-prueba';
      aviso.innerHTML = '<i class="bi bi-cone-striped" aria-hidden="true"></i><span><strong>Modo prueba.</strong> Estás viendo este contenido fuera de la plataforma: las actividades funcionan, pero los puntos no se guardan. Para verlo completo abre <code>index.html</code>.</span>';
      document.body.prepend(aviso);
    }
    enviar('listo', { titulo: document.title });
    informarAltura();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
