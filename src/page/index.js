const translations = {
  en: {
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",
    heroEyebrow: "FULL STACK DEVELOPER",
    heroTitle: "Building useful things<br>for the web.",
    heroIntro:
      "I'm Nadine, a Full Stack Developer with a diverse professional background and a curiosity for how things work. I enjoy turning ideas into clear, functional applications.",
    heroButton: 'Explore my work <span aria-hidden="true">↓</span>',
    heroContact: "Get in touch ↗",
    portraitNote: "Based in Colombia · Working worldwide",
    aboutEyebrow: "A LITTLE ABOUT ME",
    aboutTitle: "A different path.<br>A practical mindset.",
    aboutP1:
      "I completed the TripleTen Full Stack Development Bootcamp, where I built web applications with HTML, CSS, JavaScript, and React, and gained hands-on experience with Node.js, Express, and MongoDB.",
    aboutP2:
      "Before moving into tech, I worked in medical interpretation, training, and international tourism, and studied environmental sciences. These experiences shaped the way I approach problems: with curiosity, responsibility, attention to detail, and clear communication.",
    aboutP3:
      "I speak English, Spanish, and Dutch, and bring a multicultural perspective to the teams and projects I work with.",
    skillsEyebrow: "TOOLS I WORK WITH",
    skillsTitle: "My toolkit",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Projects with purpose.",
    projectsIntro:
      "A couple of applications where I brought together frontend, backend, and the details that make a product useful.",
    exploreType: "FULL STACK · TRAVEL",
    exploreDescription:
      "A travel discovery application that helps people explore destinations and places of interest across Colombia. Users can search and save places, check local weather, explore maps, and share their experiences.",
    exploreFeature1: "Authentication and protected features",
    exploreFeature2: "Saved destinations and shared experiences",
    exploreFeature3: "Weather data, maps, and responsive layouts",
    liveDemo: "Live application ↗",
    tatacoaCaption: "Destination detail · Tatacoa Desert",
    aboutCaption: "About the project",
    mobileCaption: "Responsive mobile experience",
    aroundType: "FULL STACK · SOCIAL APP",
    aroundDescription:
      "A social photo-sharing application where users can create profiles, add places they like, and interact with other people's posts through likes.",
    aroundFeature1: "User registration and authentication",
    aroundFeature2: "Profile editing and avatar updates",
    aroundFeature3: "Create, delete, and like photo cards",
    backendCode: "Backend code ↗",
    aroundMobileCaption: "Responsive mobile experience",
    contactEyebrow: "LET'S CONNECT",
    contactTitle: "Have a project or an opportunity in mind?",
    contactText: "I'd be happy to hear from you.",
    footerText: "Designed & built by Nadine Langeslag · 2026",
    backTop: "Back to top ↑",
  },
  es: {
    navAbout: "Sobre mí",
    navProjects: "Proyectos",
    navContact: "Contacto",
    heroEyebrow: "DESARROLLADORA FULL STACK",
    heroTitle: "Creando soluciones<br>para la web.",
    heroIntro:
      "Soy Nadine, desarrolladora Full Stack con una trayectoria profesional diversa y curiosidad por entender cómo funcionan las cosas. Disfruto convertir ideas en aplicaciones claras y funcionales.",
    heroButton: 'Ver mis proyectos <span aria-hidden="true">↓</span>',
    heroContact: "Hablemos ↗",
    portraitNote: "En Colombia · Disponible para trabajar a distancia",
    aboutEyebrow: "UN POCO SOBRE MÍ",
    aboutTitle: "Un camino diferente.<br>Una mentalidad práctica.",
    aboutP1:
      "Completé el Bootcamp de Desarrollo Full Stack de TripleTen, donde desarrollé aplicaciones web con HTML, CSS, JavaScript y React, y adquirí experiencia práctica con Node.js, Express y MongoDB.",
    aboutP2:
      "Antes de dedicarme al desarrollo web, trabajé en interpretación médica, capacitación y turismo internacional, y estudié ciencias ambientales. Estas experiencias moldearon mi forma de abordar los problemas: con curiosidad, responsabilidad, atención al detalle y comunicación clara.",
    aboutP3:
      "Hablo inglés, español y neerlandés, y aporto una perspectiva multicultural a los equipos y proyectos en los que participo.",
    skillsEyebrow: "TECNOLOGÍAS Y HERRAMIENTAS",
    skillsTitle: "Mi caja de herramientas",
    projectsEyebrow: "PROYECTOS DESTACADOS",
    projectsTitle: "Proyectos con propósito.",
    projectsIntro:
      "Dos aplicaciones en las que combiné frontend, backend y los detalles que hacen que un producto sea útil.",
    exploreType: "FULL STACK · TURISMO",
    exploreDescription:
      "Una aplicación para descubrir destinos y lugares de interés en Colombia. Permite buscar y guardar lugares, consultar el clima, explorar mapas y compartir experiencias.",
    exploreFeature1: "Autenticación y funciones protegidas",
    exploreFeature2: "Destinos guardados y experiencias compartidas",
    exploreFeature3: "Información meteorológica, mapas y diseño adaptable",
    liveDemo: "Ver aplicación ↗",
    tatacoaCaption: "Detalle de destino · Desierto de la Tatacoa",
    aboutCaption: "Sobre el proyecto",
    mobileCaption: "Experiencia adaptable a móviles",
    aroundType: "FULL STACK · APLICACIÓN SOCIAL",
    aroundDescription:
      "Una aplicación para compartir fotografías en la que los usuarios pueden crear perfiles, añadir lugares que les gustan e interactuar con las publicaciones de otras personas mediante «Me gusta».",
    aroundFeature1: "Registro y autenticación de usuarios",
    aroundFeature2: "Edición de perfil y actualización de avatar",
    aroundFeature3: "Crear, eliminar y dar «Me gusta» a tarjetas",
    backendCode: "Código del backend ↗",
    aroundMobileCaption: "Experiencia adaptable a móviles",
    contactEyebrow: "CONECTEMOS",
    contactTitle: "¿Tienes un proyecto o una oportunidad en mente?",
    contactText: "Me encantará saber de ti.",
    footerText: "Diseñado y desarrollado por Nadine Langeslag · 2026",
    backTop: "Volver arriba ↑",
  },
};
const languageToggle = document.querySelector(".language-toggle");
let currentLanguage = "en";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = translations[language][element.dataset.i18n];
    if (translation !== undefined) element.innerHTML = translation;
  });
  languageToggle.innerHTML =
    language === "en"
      ? 'ES <span aria-hidden="true">↗</span>'
      : 'EN <span aria-hidden="true">↗</span>';
  languageToggle.setAttribute(
    "aria-label",
    language === "en"
      ? "Cambiar idioma a español"
      : "Switch language to English"
  );
  languageToggle.setAttribute("aria-pressed", String(language === "es"));
}
languageToggle.addEventListener("click", () =>
  setLanguage(currentLanguage === "en" ? "es" : "en")
);
