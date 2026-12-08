// Selector de idioma. El catalán está en el HTML; aquí, el castellano y el inglés.
// Orden para elegir el idioma: ?lang=xx en la URL → el que se eligió la última vez → el del navegador → inglés.
(function () {
  "use strict";

  var T = {
    es: {
      "meta.description": "Estudiante de Ingeniería Informática en la UPC, con un homelab en casa y cap de troncs en los Castellers del Foix de Cubelles.",
      "nav.label": "Secciones",
      "nav.now": "Ahora",
      "nav.projects": "Proyectos",
      "nav.castells": "Castells",
      "nav.education": "Formación",
      "hero.hello": "Hola, soy",
      "hero.intro": "Estudio Ingeniería Informática en la UPC y me gusta entender cómo funcionan las cosas por dentro, desde un videojuego en 3D hasta el servidor que tengo en casa. Cuando no estoy delante del ordenador, seguramente estoy haciendo castells.",
      "hero.chip.study": "3.º de Informática en la UPC",
      "hero.chip.castells": "Cap de troncs",
      "hero.cta.projects": "Mira lo que hago",
      "hero.cta.contact": "Hablemos",
      "hero.photo": "Magí comiéndose una secallona en una feria",
      "now.eyebrow": "Diciembre de 2026",
      "now.title": "Ahora mismo",
      "now.docker.title": "Aprendiendo Docker",
      "now.docker.text": "Paso a paso y entendiendo cada línea. Ya funciona en modo rootless: ningún contenedor puede hacerse administrador.",
      "now.web.title": "Esta web",
      "now.web.text": "Hecha a mano, sin plantillas. La iré llenando a medida que acabe proyectos.",
      "projects.eyebrow": "Cosas que he hecho",
      "projects.title": "Proyectos",
      "projects.github": "Todo mi código en GitHub",
      "projects.code": "Ver el código",
      "projects.problem": "El reto",
      "projects.mine": "Mi parte",
      "projects.how": "Cómo trabajábamos",
      "projects.serf.context": "Proyecto de la UPC con un cliente real · 2026",
      "projects.serf.title": "Serf: ¿qué platos puede comer esta mesa?",
      "projects.serf.problem": "Un restaurante necesitaba saber al momento qué platos pueden comer los comensales con alergias o intolerancias.",
      "projects.serf.mine": "Platos, ingredientes y restricciones de principio a fin (modelos, controladores y pantallas), la reclasificación de las restricciones y el primer apartado de estadísticas, todo con tests.",
      "projects.serf.img": "Panel de control de Serf: platos activos, restricciones y gráficos de los platos afectados por cada alergia",
      "projects.indi.context": "Proyecto de la UPC · 2026",
      "projects.indi.title": "INDI: huye del fantasma",
      "projects.indi.text": "Un laberinto en 3D donde tienes que recoger monedas mientras te persigue un fantasma. Programado en C++ con Qt y OpenGL, con shaders GLSL.",
      "projects.vilahack.place": "4.º",
      "projects.vilahack.of": "de unos 50 equipos",
      "projects.vilahack.context": "VilaHack · GameDev, UPC-EPSEVG · 2026",
      "projects.vilahack.title": "Un CTF de ciberseguridad",
      "projects.vilahack.text": "En equipos de 4, resolviendo retos de criptografía y programación.",
      "homelab.eyebrow": "Mi proyecto favorito",
      "homelab.intro": "Dos ordenadores pequeños en casa donde aprendo administración de sistemas, redes y Docker con servicios que uso de verdad cada día.",
      "d.caption": "Esquema del homelab",
      "d.devices.title": "Mis dispositivos",
      "d.devices.text": "Portátil y móvil: llegan a los dos ordenadores.",
      "d.con.tailscale": "Tailscale · red privada",
      "d.imac.title": "iMac reaprovechado · Linux Mint · la caja fuerte",
      "d.imac.text": "Aquí guardo lo más sensible. Elegí Linux Mint porque también se usa para ofimática, y tiene que ser fácil para quien no está acostumbrado a Linux.",
      "d.docker.title": "Contenedores Docker",
      "d.docker.passwords": "Gestor de contraseñas (compatible con Bitwarden)",
      "d.docker.mail": "Acceso al correo para el asistente",
      "d.con.tailscale2": "Tailscale · y Telegram",
      "d.sep.yes": "El iMac puede conectarse al mini PC.",
      "d.sep.no": "El mini PC no puede abrir ninguna conexión hacia el iMac: separados a propósito.",
      "now.server.title": "Un segundo servidor",
      "now.server.text": "Un mini PC que estoy montando desde cero con Ubuntu Server: sin pantalla, acceso solo con clave y cortafuegos.",
      "d.hp.title": "Mini PC · Ubuntu Server · sin pantalla",
      "d.hp.text": "El servidor principal: aquí van los servicios y las pruebas.",
      "d.rootless.title": "Contenedores Docker rootless",
      "d.assistant.title": "Asistente de IA",
      "d.assistant.text": "Me resume el correo y el calendario, y le hablo por Telegram. Tiene un usuario propio y normas escritas.",
      "d.con.backup": "copia diaria cifrada",
      "d.cloud.title": "Nube",
      "d.cloud.text": "Las copias se guardan fuera de casa.",
      "d.web.text": "Esta web no está en casa: está en Cloudflare.",
      "principles.title": "Cómo trabajo en él",
      "principles.docs.title": "Lo documento todo",
      "principles.docs.text": "Tengo una guía del homelab con esquemas, el mantenimiento y un plan por si algo falla.",
      "principles.steps.title": "Paso a paso",
      "principles.steps.text": "Prefiero entender cada línea antes que copiar una configuración que funciona pero no sé por qué.",
      "principles.security.title": "Seguridad desde el principio",
      "principles.security.text": "El asistente de IA vive en una máquina aparte y tiene normas escritas. Puede hacer de administrador, pero solo cuando yo le abro la puerta. Y las copias se han probado restaurándolas.",
      "castells.eyebrow": "Fuera del ordenador",
      "castells.title": "Castells",
      "castells.what": "Los castells son torres humanas, una tradición catalana que la UNESCO declaró Patrimonio Cultural Inmaterial de la Humanidad en 2010.",
      "castells.me": "Soy de los Castellers del Foix de Cubelles, la colla de camisa azul turquesa. Desde 2023 soy cap de troncs: ayudo a preparar y coordinar los pisos de arriba del castell.",
      "castells.team": "Un castell solo se aguanta si cada uno hace su parte y confía en los demás. Es la mejor escuela de trabajo en equipo que conozco.",
      "castells.img": "Magí con la camisa azul de los Castellers del Foix de Cubelles, haciendo un castell",
      "edu.eyebrow": "De dónde vengo",
      "edu.title": "Formación",
      "edu.cv": "Descarga el CV",
      "edu.degree": "Grado en Ingeniería Informática",
      "edu.degree.where": "UPC · cursando 3.º",
      "edu.ict": "Acreditación de competencias en TIC",
      "edu.languages": "Idiomas",
      "edu.languages.list": "Castellano y catalán (nativo) · inglés B2",
      "contact.title": "¿Hablamos?",
      "contact.text": "Si buscas a alguien para prácticas, tienes un proyecto o quieres saber más de cualquier cosa de esta página, escríbeme.",
      "footer.note": "Hecha a mano, sin cookies ni seguimiento.",
      "stats.label": "Cifras",
      "stats.year": "curso de Ingeniería Informática",
      "stats.repos": "repositorios públicos en GitHub",
      "stats.server": "servidores propios en casa",
      "stats.castells": "primer año como cap de troncs", "stats.year.num": "3.º",
      "bento.label": "Mapa de la página",
      "bento.projects.title": "Proyectos",
      "bento.projects.text": "Serf, INDI y un CTF, explicados",
      "bento.homelab.text": "Mis servidores de casa, en un esquema",
      "bento.now.title": "Ahora mismo",
      "bento.now.text": "Qué estoy aprendiendo",
      "bento.castells.text": "Cap de troncs en Cubelles",
      "bento.edu.title": "Formación y CV",
      "bento.edu.text": "UPC, idiomas y el CV en PDF",
      "bento.contact.title": "Contacto",
      "projects.more": "Más detalles",
      "now.openclaw.title": "Investigando OpenClaw",
      "now.openclaw.text": "Un asistente de IA que funciona en mi servidor: pruebo qué puede hacer por mí y qué límites le tengo que poner.",
      "projects.serf.how": "Un equipo de 7 personas con Scrum: una fase de incepción y 3 iteraciones, y el cliente real valoraba una demo al final de cada una.",
      "projects.serf.how1": "Sprint planning, daily scrums, review con demo y retrospectiva para mejorar la iteración siguiente.",
      "projects.serf.how2": "Historias de usuario con story points en Taiga, divididas en tareas.",
      "projects.serf.how3": "Una rama por historia y un pull request revisado por otro compañero antes de fusionar.",
      "projects.serf.how4": "Definition of Done: criterios de aceptación, tests en verde, sin avisos de RuboCop ni Brakeman y código revisado.",
      "projects.serf.how5": "Integración continua en GitHub Actions en cada push."
    },
    en: {
      "meta.description": "Computer Engineering student at UPC, with a homelab at home and a castells team leader in Cubelles.",
      "nav.label": "Sections",
      "nav.now": "Now",
      "nav.projects": "Projects",
      "nav.castells": "Castells",
      "nav.education": "Education",
      "hero.hello": "Hi, I'm",
      "hero.intro": "I study Computer Engineering at UPC and I like understanding how things work on the inside, from a 3D video game to the server I run at home. When I'm not at the computer, I'm probably building human towers.",
      "hero.chip.study": "3rd-year Computer Engineering, UPC",
      "hero.chip.castells": "Castells team leader",
      "hero.cta.projects": "See what I do",
      "hero.cta.contact": "Get in touch",
      "hero.photo": "Magí eating a secallona, a Catalan cured sausage, at a fair",
      "now.eyebrow": "December 2026",
      "now.title": "Right now",
      "now.docker.title": "Learning Docker",
      "now.docker.text": "Step by step and understanding every line. It now runs in rootless mode: no container can become an administrator.",
      "now.web.title": "This website",
      "now.web.text": "Handmade, no templates. I'll keep adding to it as I finish projects.",
      "projects.eyebrow": "Things I've built",
      "projects.title": "Projects",
      "projects.github": "All my code on GitHub",
      "projects.code": "See the code",
      "projects.problem": "The challenge",
      "projects.mine": "My part",
      "projects.how": "How we worked",
      "projects.serf.context": "UPC project with a real client · 2026",
      "projects.serf.title": "Serf: what can this table eat?",
      "projects.serf.problem": "A restaurant needed to know at a glance which dishes guests with allergies or intolerances can eat.",
      "projects.serf.mine": "Dishes, ingredients and restrictions end to end (models, controllers and screens), reclassifying the restrictions and the first version of the statistics section, all with tests.",
      "projects.serf.img": "Serf's dashboard: active dishes, restrictions and charts of the dishes affected by each allergy",
      "projects.indi.context": "UPC project · 2026",
      "projects.indi.title": "INDI: escape the ghost",
      "projects.indi.text": "A 3D maze where you collect coins while a ghost chases you. Written in C++ with Qt and OpenGL, with GLSL shaders.",
      "projects.vilahack.place": "4th",
      "projects.vilahack.of": "of about 50 teams",
      "projects.vilahack.context": "VilaHack · GameDev, UPC-EPSEVG · 2026",
      "projects.vilahack.title": "A cybersecurity CTF",
      "projects.vilahack.text": "Teams of 4 solving cryptography and coding challenges.",
      "homelab.eyebrow": "My favourite project",
      "homelab.intro": "Two small computers at home where I learn system administration, networking and Docker with services I actually use every day.",
      "d.caption": "Homelab diagram",
      "d.devices.title": "My devices",
      "d.devices.text": "Laptop and phone: they reach both computers.",
      "d.con.tailscale": "Tailscale · private network",
      "d.imac.title": "Repurposed iMac · Linux Mint · the safe",
      "d.imac.text": "This is where the sensitive stuff lives. I chose Linux Mint because it's also used for office work, so it has to be easy for people who aren't used to Linux.",
      "d.docker.title": "Docker containers",
      "d.docker.passwords": "Password manager (Bitwarden-compatible)",
      "d.docker.mail": "Email access for the assistant",
      "d.con.tailscale2": "Tailscale · and Telegram",
      "d.sep.yes": "The iMac can connect to the mini PC.",
      "d.sep.no": "The mini PC can't open any connection to the iMac: kept apart on purpose.",
      "now.server.title": "A second server",
      "now.server.text": "A mini PC I'm setting up from scratch with Ubuntu Server: headless, key-only access and a firewall.",
      "d.hp.title": "Mini PC · Ubuntu Server · headless",
      "d.hp.text": "The main server: services and experiments go here.",
      "d.rootless.title": "Rootless Docker containers",
      "d.assistant.title": "AI assistant",
      "d.assistant.text": "Summarises my email and calendar, and I talk to it on Telegram. Has its own user and written rules.",
      "d.con.backup": "encrypted daily backup",
      "d.cloud.title": "Cloud",
      "d.cloud.text": "Backups are stored off-site.",
      "d.web.text": "This website isn't hosted at home: it's on Cloudflare.",
      "principles.title": "How I work on it",
      "principles.docs.title": "I document everything",
      "principles.docs.text": "I keep a homelab guide with diagrams, maintenance notes and a plan for when something breaks.",
      "principles.steps.title": "Step by step",
      "principles.steps.text": "I'd rather understand every line than copy a config that works without knowing why.",
      "principles.security.title": "Security from day one",
      "principles.security.text": "The AI assistant lives on a separate machine and follows written rules. It can act as an administrator, but only when I open the door. And the backups have been tested by actually restoring them.",
      "castells.eyebrow": "Away from the computer",
      "castells.title": "Castells",
      "castells.what": "Castells are human towers, a Catalan tradition that UNESCO recognised as Intangible Cultural Heritage of Humanity in 2010.",
      "castells.me": "I'm part of Castellers del Foix de Cubelles, the team in turquoise shirts. Since 2023 I've been cap de troncs: I help prepare and coordinate the upper levels of the tower.",
      "castells.team": "A tower only stands if everyone does their part and trusts the rest. It's the best teamwork school I know.",
      "castells.img": "Magí in the blue shirt of Castellers del Foix de Cubelles, building a human tower",
      "edu.eyebrow": "Where I come from",
      "edu.title": "Education",
      "edu.cv": "Download my CV",
      "edu.degree": "Bachelor's Degree in Computer Engineering",
      "edu.degree.where": "UPC · currently in 3rd year",
      "edu.ict": "ICT Skills Accreditation",
      "edu.languages": "Languages",
      "edu.languages.list": "Catalan and Spanish (native) · English B2",
      "contact.title": "Let's talk",
      "contact.text": "If you're looking for an intern, have a project in mind or want to know more about anything on this page, drop me a line.",
      "footer.note": "Handmade, no cookies, no tracking.",
      "stats.label": "Key numbers",
      "stats.year": "year of Computer Engineering",
      "stats.repos": "public repositories on GitHub",
      "stats.server": "my own servers at home",
      "stats.castells": "first year as castells team leader", "stats.year.num": "3rd",
      "bento.label": "Page map",
      "bento.projects.title": "Projects",
      "bento.projects.text": "Serf, INDI and a CTF, explained",
      "bento.homelab.text": "My home servers, in one diagram",
      "bento.now.title": "Right now",
      "bento.now.text": "What I'm learning",
      "bento.castells.text": "Team leader in Cubelles",
      "bento.edu.title": "Education & CV",
      "bento.edu.text": "UPC, languages and my CV as a PDF",
      "bento.contact.title": "Contact",
      "projects.more": "More details",
      "now.openclaw.title": "Exploring OpenClaw",
      "now.openclaw.text": "An AI assistant running on my own server: I'm testing what it can do for me and which limits it needs.",
      "projects.serf.how": "A 7-person Scrum team: an inception phase and 3 iterations, with the real client reviewing a demo at the end of each one.",
      "projects.serf.how1": "Sprint planning, daily scrums, a review with a demo and a retrospective to improve the next iteration.",
      "projects.serf.how2": "User stories with story points in Taiga, split into tasks.",
      "projects.serf.how3": "One branch per story and a pull request reviewed by another teammate before merging.",
      "projects.serf.how4": "Definition of Done: acceptance criteria met, tests green, no RuboCop or Brakeman warnings, code reviewed.",
      "projects.serf.how5": "Continuous integration on GitHub Actions on every push."
    }
  };
  var IDIOMES = ["ca", "es", "en"];

  // Guardar el catalán original del HTML para poder volver a él.
  var ca = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    ca[el.getAttribute("data-i18n")] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
    var p = el.getAttribute("data-i18n-attr").split(":");
    ca[p[1]] = el.getAttribute(p[0]);
  });
  T.ca = ca;

  function llegir() { try { return localStorage.getItem("idioma"); } catch (e) { return null; } }
  function desar(l) { try { localStorage.setItem("idioma", l); } catch (e) { /* sin almacenamiento: no pasa nada */ } }

  function aplicar(l) {
    var t = T[l];
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n")];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var p = el.getAttribute("data-i18n-attr").split(":");
      if (t[p[1]] !== undefined) el.setAttribute(p[0], t[p[1]]);
    });
    document.querySelectorAll("[data-cv]").forEach(function (el) {
      el.setAttribute("href", "cv/Magi-Garcia-Bedos-CV-" + l + ".pdf");
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
  }

  function inicial() {
    var url = new URLSearchParams(location.search).get("lang");
    if (IDIOMES.indexOf(url) >= 0) return url;
    var guardat = llegir();
    if (IDIOMES.indexOf(guardat) >= 0) return guardat;
    var nav = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < nav.length; i++) {
      var c = String(nav[i]).slice(0, 2).toLowerCase();
      if (IDIOMES.indexOf(c) >= 0) return c;
    }
    return "en";
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      desar(l);
      aplicar(l);
    });
  });

  aplicar(inicial());
})();
