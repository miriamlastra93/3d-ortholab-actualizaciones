// Milo, el asistente de soporte de 3D OrthoLab Studio.
// Responde con las preguntas frecuentes de esta lista (no usa servidor ni guarda nada).
// Para agregar o cambiar una respuesta, edita RESPUESTAS. El número de WhatsApp lo toma de la variable WHATSAPP de la página.
(function () {
  function numeroWA() {  // se lee al responder: la página define WHATSAPP después de cargar este archivo
    var n = String(window.WHATSAPP || "").replace(/\D/g, "");
    return n.length === 10 ? "52" + n : n;
  }

  var RESPUESTAS = [
    { id: "instalar-win", chip: "Instalar en Windows", claves: ["instal", "windows", "exe", "protegio", "smartscreen", "azul", "ejecutar"],
      r: "Así se instala en <b>Windows</b>:<ol><li>Toca <b>«Descargar para Windows»</b> arriba y espera a que termine (677 MB).</li>" +
         "<li>Abre el archivo. Si sale la ventana azul «Windows protegió su PC», toca <b>Más información → Ejecutar de todas formas</b>.</li>" +
         "<li>Elige <b>«Instalar para mí solamente»</b> y sigue con «Siguiente».</li>" +
         "<li>Al terminar queda el ícono <b>3D OrthoLab Studio</b> en tu escritorio.</li></ol>" },
    { id: "instalar-mac", chip: "Instalar en Mac", claves: ["mac", "dmg", "apple", "aplicaciones", "macos", "intel"],
      r: "Así se instala en <b>Mac</b> (chip Apple M1 o más nuevo):<ol><li>Toca <b>«Descargar para Mac»</b> (1.1 GB).</li>" +
         "<li>Abre el .dmg y arrastra 3D OrthoLab Studio a <b>Aplicaciones</b>.</li>" +
         "<li>Si la Mac no la deja abrir: <b>Configuración del Sistema → Privacidad y seguridad → Abrir de todos modos</b>.</li></ol>" +
         "En Mac con procesador Intel todavía no funciona." },
    { id: "activar", chip: "Activar mi licencia", claves: ["activ", "clave", "licencia", "codigo", "key", "renovar"],
      r: "Para <b>activar</b>:<ol><li>Abre 3D OrthoLab Studio: sale la ventana <b>«Activar»</b>.</li>" +
         "<li>Toca <b>«Solicitar activación»</b> y escribe tu nombre.</li>" +
         "<li>En cuanto la aprobamos, el programa se activa solo.</li></ol>" +
         "Si algo falla, toca <b>«Copiar código»</b> y envíanoslo por WhatsApp: te respondemos con tu clave para pegarla en esa misma ventana. La licencia solo funciona en esa computadora." },
    { id: "siguiente", chip: "No encuentro «Siguiente»", claves: ["siguiente", "boton", "avanzar", "no encuentro", "atras", "pantalla", "abajo", "laptop"],
      r: "El botón <b>«Siguiente →»</b> está en la <b>barra de abajo a la derecha</b> de cada paso. Junto a él aparece en color lo que falta para avanzar (por ejemplo, la foto frontal seria).\n" +
         "Si tu pantalla es chica y no lo ves, instala la versión más reciente desde <b>«Plugins y actualizaciones»</b>: ahí la ventana ya cabe en laptops." },
    { id: "actualizar", chip: "Actualizaciones", claves: ["actualiz", "version", "nueva", "plugin", "mejora", "1.7"],
      r: "Las mejoras te llegan solas. Cuando hay algo nuevo, el botón <b>«Plugins y actualizaciones»</b> de la pantalla de inicio se pinta de turquesa: tócalo y elige <b>Instalar</b>.\n" +
         "Si es una versión nueva del programa, se baja el instalador y solo le das «Siguiente». Tu licencia y tus casos se conservan." },
    { id: "requisitos", chip: "¿Qué computadora necesito?", claves: ["requisit", "ram", "procesador", "computadora", "memoria", "disco", "lenta", "tarjeta"],
      r: "<b>Windows:</b> Windows 10 u 11 de 64 bits, Intel Core i5 / Ryzen 5 o mejor, 8 GB de RAM (mejor 16), 3 GB libres.\n" +
         "<b>Mac:</b> macOS 14 o más nuevo, chip Apple M1 a M4, 8 GB de RAM (mejor 16), 5 GB libres.\n" +
         "La inteligencia artificial corre sin tarjeta de video especial." },
    { id: "fotos", chip: "Las fotos del paciente", claves: ["foto", "frontal", "lateral", "submenton", "sonrisa", "fondo", "protocolo", "camara"],
      r: "Son <b>7 fotos</b>: frontal serio, submentón, lateral derecho e izquierdo serios, y frontal, lateral derecho e izquierdo sonriendo.\n" +
         "La <b>frontal seria</b> es obligatoria para avanzar. Cabeza derecha, mirada al frente, ojos abiertos, cabello recogido y fondo liso. Arrastra cada foto a su casilla o usa «Cargar carpeta…»." },
    { id: "modelos", chip: "Análisis de modelos", claves: ["modelo", "escaneo", "3dol", "stl", "intraoral", "dientes", "ejemplo", "korkhaus", "bolton"],
      r: "En <b>Análisis de modelos</b> abres los escaneos que te hacemos en 3D OrthoLab: te llegan en un archivo <b>.3dol</b>; arrástralo a la ventana o usa «Abrir paquete».\n" +
         "Para probarlo ya tienes un <b>«Paciente de ejemplo»</b> en la lista de casos." },
    { id: "precio", chip: "Precios", claves: ["precio", "costo", "cuanto", "pago", "pagar", "mensual", "anual", "meses", "tarjeta"],
      r: "<b>Anual:</b> 12 × $917 MXN sin intereses, o $11,000 de contado (US$599). Pagas 10 meses y usas 12.\n" +
         "<b>Mensual:</b> $1,100 MXN al mes, cancelas cuando quieras.\nLos dos con casos ilimitados. Los ves en la sección <b>Precio</b> de esta página." },
    { id: "privacidad", chip: "¿Mis pacientes están seguros?", claves: ["privacidad", "segur", "nube", "internet", "datos", "servidor", "suben"],
      r: "Sí. Las fotos, radiografías y escaneos de tus pacientes <b>nunca salen de tu computadora</b>: todo se calcula ahí. Internet solo se usa para activar y recibir mejoras." },
    { id: "negra", chip: "Se ve negra al compartir pantalla", claves: ["negra", "negro", "zoom", "meet", "anydesk", "teamviewer", "compartir", "captura", "grabar"],
      r: "Es a propósito: 3D OrthoLab Studio <b>no se deja capturar ni grabar</b>, para proteger tus casos. Por eso al compartir pantalla (Zoom, Meet, AnyDesk) la ventana se ve negra o no aparece, aunque tú la ves normal.\n" +
         "La ventana de <b>«Activar»</b> sí se ve, para que te podamos ayudar a distancia." },
    { id: "falla", chip: "Algo no funciona", claves: ["error", "falla", "no abre", "trab", "cierra", "problema", "lento", "no funciona"],
      r: "Prueba esto:<ol><li>En el menú (☰ arriba a la derecha) toca <b>«Arreglar problemas…»</b>: revisa memoria, disco y módulos.</li>" +
         "<li>Si sigue fallando, toca <b>«Reportar un error»</b> en la barra de abajo del programa, cuéntanos qué pasó y envíalo.</li>" +
         "<li>Lo revisamos y te respondemos.</li></ol>" },
    { id: "instalacion", chip: "Que me lo instalen", claves: ["anydesk", "remoto", "ayuda", "instalen", "instalan", "distancia", "cita", "agendar"],
      r: "Te lo dejamos <b>instalado y activado en línea</b>, en unos 20 minutos:<ol>" +
         "<li>Elige día y hora en <a href=\"https://calendly.com/miriam-lastra93/instalacion\" target=\"_blank\" rel=\"noopener\"><b>Agendar mi instalación</b></a>.</li>" +
         "<li>Antes de la cita, descarga <b>AnyDesk</b> (gratis) en anydesk.com/es y ábrelo. En Mac, activa los permisos de <b>Grabación de pantalla</b> y <b>Accesibilidad</b>.</li>" +
         "<li>A la hora de la cita, envíanos por WhatsApp el número que aparece en AnyDesk y acepta la conexión.</li></ol>" }
  ];

  var SALUDO = "¡Hola! Soy <b>Milo</b>, el asistente virtual de 3D OrthoLab Studio. 🦷\n¿En qué te ayudo? Toca una opción o escribe tu duda.";

  function sinAcentos(t) {
    return (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function buscar(texto) {
    var t = sinAcentos(texto), mejor = null, puntos = 0;
    RESPUESTAS.forEach(function (x) {
      var p = 0;
      x.claves.forEach(function (c) { if (t.indexOf(sinAcentos(c)) >= 0) p += c.length > 4 ? 2 : 1; });
      if (p > puntos) { puntos = p; mejor = x; }
    });
    return mejor;
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  var btn = el("button", "milo-btn");
  btn.type = "button";
  btn.setAttribute("aria-label", "Abrir el asistente Milo");
  btn.innerHTML = '<span class="milo-burbuja">¿Te ayudo? Soy <b>Milo</b> 👋</span>' +
    '<span style="position:relative;display:inline-block"><img src="milo.jpg" alt="Milo"><span class="milo-punto"></span></span>';

  var panel = el("section", "milo-panel");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Milo, asistente virtual de 3D OrthoLab Studio");
  panel.innerHTML =
    '<div class="milo-cab"><img src="milo.jpg" alt=""><div><div class="n">Milo</div><div class="s">Asistente virtual · 3D OrthoLab Studio</div></div>' +
    '<button type="button" aria-label="Cerrar">×</button></div>' +
    '<div class="milo-msgs" aria-live="polite"></div><div class="milo-chips"></div>' +
    '<form class="milo-form"><input type="text" placeholder="Escribe tu duda…" aria-label="Tu pregunta"><button type="submit">Enviar</button></form>';
  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var msgs = panel.querySelector(".milo-msgs"), chips = panel.querySelector(".milo-chips");
  var input = panel.querySelector("input"), iniciado = false;

  function decir(html, quien) {
    var m = el("div", "milo-m " + (quien || "bot"), html);
    msgs.appendChild(m);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function contactar() {
    var WHATSAPP = numeroWA();
    return WHATSAPP
      ? '<br><a class="milo-wa" href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">Escribir al equipo por WhatsApp</a>'
      : "\nEscríbenos por <b>WhatsApp</b> al mismo número que te invitó, o a <b>contacto@3d-ortholab.com.mx</b>.";
  }

  function responder(texto, x) {
    decir(texto.replace(/</g, "&lt;"), "yo");
    var escribe = el("div", "milo-escribe", "Milo está escribiendo…");
    msgs.appendChild(escribe);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function () {
      escribe.remove();
      var r = x || buscar(texto);
      if (r) decir(r.r + "\n\n¿Te ayudo con algo más?");
      else decir("Mmm, esa no me la sé todavía. 🤔" + contactar());
    }, 550);
  }

  RESPUESTAS.forEach(function (x) {
    var c = el("button", null, x.chip);
    c.type = "button";
    c.onclick = function () { responder(x.chip, x); };
    chips.appendChild(c);
  });
  var hablar = el("button", null, "Hablar con el equipo");
  hablar.type = "button";
  hablar.onclick = function () { decir("Hablar con el equipo", "yo"); decir("¡Claro! El equipo de 3D OrthoLab te atiende personalmente." + contactar()); };
  chips.appendChild(hablar);

  function abrir(si) {
    panel.classList.toggle("abierto", si);
    btn.classList.toggle("abierto", si);
    btn.setAttribute("aria-expanded", si ? "true" : "false");
    if (si && !iniciado) { iniciado = true; decir(SALUDO); }
    if (si && window.matchMedia("(min-width: 761px)").matches) setTimeout(function () { input.focus(); }, 50);
  }

  btn.onclick = function () { abrir(!panel.classList.contains("abierto")); };
  panel.querySelector(".milo-cab button").onclick = function () { abrir(false); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") abrir(false); });
  panel.querySelector("form").onsubmit = function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) return;
    input.value = "";
    responder(t);
  };
})();
