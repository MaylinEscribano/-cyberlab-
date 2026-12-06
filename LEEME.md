# CYBERLAB · Guía del proyecto

Plataforma educativa de ciberseguridad para estudiantes de 10.º a 12.º grado.
Proyecto Final · Informática Educativa · Universidad de Panamá.

Esta guía explica cómo está organizado el proyecto y qué tiene que hacer cada integrante
para que su módulo funcione dentro de la plataforma **sin tocar el trabajo de los demás**.

---

## 1. Estructura

```
CYBERLAB/
├── index.html                ← Panel principal: presentación, objetivo, módulos, progreso e insignias
├── LEEME.md                  ← Esta guía
├── css/
│   └── estilos.css           ← Estilos compartidos (colores, componentes, plantilla)
├── js/
│   ├── principal.js          ← Lógica común: menú, progreso, puntos, insignias, carga de módulos
│   └── puente.js             ← Conecta el contenido de cada integrante con la plataforma
├── modulos/
│   ├── modulo1.html … modulo4.html   ← Páginas contenedoras (no se escribe contenido aquí)
├── integrantes/
│   ├── modulo1/              ← Integrante 1
│   │   ├── contenido.html    ← Lección y actividad del módulo
│   │   ├── estilos.css       ← Estilos propios del módulo
│   │   └── actividad.js      ← Lógica de la actividad
│   ├── modulo2/  (Integrante 2)
│   ├── modulo3/  (Integrante 3)
│   └── modulo4/  (Integrante 4)
└── recursos/
    ├── imagenes/             ← logo.svg e imágenes de los módulos
    ├── infografias/
    └── videos/
```

**Cambio respecto a la propuesta inicial:** se agregó `js/puente.js`, el archivo que permite
que cada módulo sume puntos y muestre mensajes en la plataforma.

### ¿Cómo encajan las piezas?

1. El estudiante entra a `index.html` y elige un módulo.
2. `modulos/moduloN.html` muestra el encabezado del módulo (título, temas, actividad, estado)
   y carga dentro el archivo `integrantes/moduloN/contenido.html`.
3. Cuando el estudiante resuelve una actividad, `actividad.js` llama a `CyberLab.*` (de `puente.js`)
   y la plataforma suma puntos, otorga insignias y actualiza el progreso.

El contenido de cada integrante se carga en un `<iframe>`. Así cada quien trabaja en su carpeta y,
si alguien se equivoca en sus estilos o en su código, **no rompe los otros módulos**.

---

## 2. Cómo abrir el proyecto

- **Opción recomendada:** abrir la carpeta en VS Code y usar la extensión **Live Server**
  (clic derecho sobre `index.html` → *Open with Live Server*).
- **Opción rápida:** doble clic en `index.html`. También funciona.

Se necesita Internet la primera vez, porque Bootstrap y los íconos se cargan desde un CDN.

---

## 3. Cómo trabajar en tu módulo (integrantes 1, 2 y 3)

1. Trabaja **solo** dentro de `integrantes/moduloN/` (tu carpeta) y de `recursos/`.
2. Abre tu `contenido.html`. Cada recuadro con borde punteado y la etiqueta **PENDIENTE** es algo que
   debes reemplazar con tu contenido. Borra el recuadro cuando lo completes.
3. Programa tu actividad en `actividad.js`. Ya trae un ejemplo funcionando: úsalo como modelo
   y reemplázalo por tu actividad real.
4. Prueba tu módulo de dos formas:
   - Abriendo tu `contenido.html` directamente (aparece el aviso **Modo prueba**: todo funciona,
     pero los puntos no se guardan).
   - Abriendo `index.html` y entrando a tu módulo (así lo verá el estudiante).

**No edites** `index.html`, `modulos/`, `css/estilos.css` ni `js/`. Si necesitas un cambio ahí
(por ejemplo, cambiar el título o un tema de tu módulo), pídeselo al responsable de la estructura:
los títulos y temas están en `CONFIG` dentro de `js/principal.js`.

---

## 4. API CyberLab (lo que puedes usar en `actividad.js`)

| Función | Para qué sirve |
|---|---|
| `CyberLab.registrarActividad('id', { puntaje, total })` | Guarda el resultado de una actividad. Da hasta 20 puntos, en proporción al puntaje. Si el estudiante la repite, cuenta su mejor resultado. |
| `CyberLab.completarModulo()` | Marca tu módulo como completado: +50 puntos y la insignia del módulo. Llámalo cuando el estudiante termine todo lo que pide tu módulo. |
| `CyberLab.mostrarResultado({ titulo, mensaje, tipo })` | Muestra una ventana con retroalimentación. `tipo`: `'exito'`, `'error'` o `'info'`. |
| `CyberLab.notificar('Texto corto')` | Aviso breve en la esquina de la pantalla. |
| `CyberLab.otorgarInsignia('id', 'Nombre', 'bi-icono', 'Descripción')` | Insignia especial de tu módulo (opcional). Íconos en [icons.getbootstrap.com](https://icons.getbootstrap.com). |
| `CyberLab.irArriba()` | Lleva al estudiante al inicio de tu contenido. |
| `CyberLab.enPlataforma` | `true` si tu contenido se ve dentro de la plataforma. |

Ejemplo:

```js
// El estudiante acertó 4 de 5 mensajes en el detector de phishing
CyberLab.registrarActividad('detector-phishing', { puntaje: 4, total: 5 });
CyberLab.mostrarResultado({
  titulo: '¡Buen trabajo!',
  mensaje: 'Detectaste 4 de 5 mensajes fraudulentos.',
  tipo: 'exito'
});
CyberLab.completarModulo();
```

`puente.js` debe cargarse **antes** de `actividad.js` (ya está así en la plantilla).

---

## 5. Componentes de estilo disponibles

Ya puedes usar todo Bootstrap 5.3 y, además, estas clases de `css/estilos.css`:

| Clase | Qué es |
|---|---|
| `.cl-seccion` | Tarjeta blanca para cada sección (objetivos, lección, actividad…) |
| `.cl-seccion-titulo` | Título de sección con ícono |
| `.cl-tema` | Bloque de cada tema de la lección (agrega una línea divisoria entre temas) |
| `.cl-consejo` | Recuadro para consejos de seguridad |
| `.cl-mensaje-simulado` + `.cl-mensaje-remitente` + `.cl-ficticio` | Burbuja de mensaje ficticio (SMS, chat o correo) con la etiqueta FICTICIO |
| `.cl-opciones` + `.cl-opcion` | Botones de respuesta; agrega `.cl-opcion--correcta` o `.cl-opcion--incorrecta` |
| `.cl-pendiente` | Recuadro de "por completar" (bórralo al terminar) |

Colores: `var(--cl-color)` es el color de tu módulo y `var(--cl-color-suave)` su versión clara.
En tu `estilos.css` usa el prefijo de tu módulo en las clases nuevas: `.m1-`, `.m2-`, `.m3-`, `.m4-`.

---

## 6. Reglas para que nada se rompa

- **Rutas:** desde `contenido.html` los recursos se enlazan con `../../recursos/...`
  (ej.: `../../recursos/imagenes/m1-senales-phishing.png`).
- **Nombres de archivo:** sin espacios, tildes ni ñ, y con el prefijo del módulo
  (`m2-pasos-mfa.png`, no `Pasos MFA ñ.png`).
- **Imágenes:** siempre con `alt` que describa la imagen (accesibilidad).
- **Alturas:** no uses `100vh` ni `height: 100%` en tu contenido; la plataforma ajusta la altura sola.
- **Ventanas:** no uses los modales de Bootstrap ni `alert()`; usa `CyberLab.mostrarResultado()`.
- **Datos reales:** ninguna actividad debe pedir contraseñas, correos ni datos personales reales.
  Todo lo que se muestre (bancos, mensajes, personas) debe ser ficticio.
- **Texto dinámico:** si tu JavaScript muestra texto, usa `textContent` en lugar de `innerHTML`
  (es más seguro y es lo que enseña la plataforma).

---

## 7. Progreso y logros

- El progreso se guarda en el navegador del estudiante (`localStorage`); no se envía a ningún servidor.
- Puntos: hasta 20 por actividad y 50 por cada módulo completado.
- Niveles: Novato digital (0) → Aprendiz (60) → Defensor (180) → Guardián (300).
- Insignias: Primer paso, Identidad secreta (elegir un alias), una por módulo y Misión cumplida (los 4 módulos).
- El estudiante puede reiniciar su progreso desde el panel principal (sección *Tus insignias*).

---

## 8. Publicación

El sitio es estático (HTML, CSS y JS), así que se puede publicar gratis en:

- **GitHub Pages:** subir la carpeta a un repositorio → *Settings → Pages* → rama `main`.
- **Netlify Drop:** arrastrar la carpeta `CYBERLAB` a [app.netlify.com/drop](https://app.netlify.com/drop).

Ambos sirven el sitio por HTTPS.

**Medidas de seguridad ya aplicadas en la estructura:** Bootstrap se carga con verificación de
integridad (SRI), el contenido de cada módulo está aislado en su propio marco, la plataforma solo
acepta mensajes de ese marco, el texto dinámico se inserta como texto (no como HTML), el progreso
no sale del navegador y el alias rechaza correos o números largos que parezcan datos personales.

---

## 9. Lista de verificación antes de entregar

- [ ] Ningún recuadro **PENDIENTE** queda en los `contenido.html`.
- [ ] Cada actividad llama a `registrarActividad` y, al final, a `completarModulo`.
- [ ] Los 4 módulos abren desde el menú y desde las tarjetas del panel.
- [ ] Los botones *Anterior / Siguiente* funcionan en todos los módulos.
- [ ] Al completar los 4 módulos aparece la insignia **Misión cumplida**.
- [ ] Las imágenes cargan y tienen texto `alt`.
- [ ] Se ve bien en el celular (menú hamburguesa, tarjetas en una columna).
- [ ] La consola del navegador (F12) no muestra errores.
- [ ] Los nombres reales del equipo están en `CONFIG.equipo` (`js/principal.js`).
