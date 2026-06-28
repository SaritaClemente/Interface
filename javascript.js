const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const themeBtn = document.getElementById("themeBtn");
const touchArea = document.getElementById("touchArea");
const resultado = document.getElementById("resultado");
const fab = document.getElementById("fab");

const navItems = document.querySelectorAll("#menu li");
const pages = document.querySelectorAll(".page");

const contadorBtn = document.getElementById("contadorBtn");
const contadorTexto = document.getElementById("contadorTexto");
const toggleInfoBtn = document.getElementById("toggleInfoBtn");
const extraInfo = document.getElementById("extraInfo");
const notifyBtn = document.getElementById("notifyBtn");

const fontBtn = document.getElementById("fontBtn");
const contrastBtn = document.getElementById("contrastBtn");

const quickPanel = document.getElementById("quickPanel");
const closePanel = document.getElementById("closePanel");
const goInicio = document.getElementById("goInicio");
const goGestos = document.getElementById("goGestos");
const toast = document.getElementById("toast");

let contador = 0;
let fontLarge = false;
let contrastActive = false;

// MENÚ RESPONSIVE
menuBtn.addEventListener("click", () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
});

// CAMBIAR DE SECCIÓN
navItems.forEach(item => {
  item.addEventListener("click", () => {
    const pageId = item.getAttribute("data-page");
    showPage(pageId);

    navItems.forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");

    if (window.innerWidth < 768) {
      menu.style.display = "none";
    }
  });
});

function showPage(pageId) {
  pages.forEach(page => {
    page.classList.remove("active-page");
  });

  document.getElementById(pageId).classList.add("active-page");
}

// MODO OSCURO
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Cambiar a modo claro";
    showToast("Modo oscuro activado");
  } else {
    themeBtn.textContent = "Cambiar Tema";
    showToast("Modo claro activado");
  }
});

// COMPONENTE: CONTADOR
contadorBtn.addEventListener("click", () => {
  contador++;
  contadorTexto.textContent = `Has presionado el botón ${contador} veces.`;
  showToast("Botón presionado");
});

// COMPONENTE: MOSTRAR / OCULTAR INFORMACIÓN
toggleInfoBtn.addEventListener("click", () => {
  extraInfo.classList.toggle("hidden");

  if (extraInfo.classList.contains("hidden")) {
    toggleInfoBtn.textContent = "Mostrar más información";
  } else {
    toggleInfoBtn.textContent = "Ocultar información";
  }
});

// NOTIFICACIÓN
notifyBtn.addEventListener("click", () => {
  showToast("Esta es una notificación visual de la aplicación");
});

// CONFIGURACIÓN: TAMAÑO DE TEXTO
fontBtn.addEventListener("click", () => {
  fontLarge = !fontLarge;
  document.body.classList.toggle("large-text");

  fontBtn.textContent = fontLarge ? "Reducir texto" : "Aumentar texto";
  showToast(fontLarge ? "Texto aumentado" : "Texto normal");
});

// CONFIGURACIÓN: ALTO CONTRASTE
contrastBtn.addEventListener("click", () => {
  contrastActive = !contrastActive;
  document.body.classList.toggle("high-contrast");

  contrastBtn.textContent = contrastActive ? "Desactivar alto contraste" : "Activar alto contraste";
  showToast(contrastActive ? "Alto contraste activado" : "Alto contraste desactivado");
});

// BOTÓN FLOTANTE
fab.addEventListener("click", () => {
  quickPanel.classList.toggle("hidden");
});

closePanel.addEventListener("click", () => {
  quickPanel.classList.add("hidden");
});

goInicio.addEventListener("click", () => {
  showPage("inicio");
  updateActiveMenu("inicio");
  quickPanel.classList.add("hidden");
});

goGestos.addEventListener("click", () => {
  showPage("gestos");
  updateActiveMenu("gestos");
  quickPanel.classList.add("hidden");
});

function updateActiveMenu(pageId) {
  navItems.forEach(item => {
    item.classList.remove("active");

    if (item.getAttribute("data-page") === pageId) {
      item.classList.add("active");
    }
  });
}

// TOAST
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2500);
}

// GESTOS TÁCTILES
let startX = 0;
let startY = 0;
let startTime = 0;
let longPressTimer;
let lastTap = 0;

touchArea.addEventListener("touchstart", (event) => {
  const touch = event.touches[0];

  startX = touch.clientX;
  startY = touch.clientY;
  startTime = new Date().getTime();

  longPressTimer = setTimeout(() => {
    resultado.textContent = "Has realizado una pulsación larga";
    showToast("Pulsación larga detectada");
  }, 800);
});

touchArea.addEventListener("touchend", (event) => {
  clearTimeout(longPressTimer);

  const touch = event.changedTouches[0];
  const endX = touch.clientX;
  const endY = touch.clientY;

  const diffX = endX - startX;
  const diffY = endY - startY;
  const endTime = new Date().getTime();
  const timeDiff = endTime - startTime;

  if (Math.abs(diffX) > 60 && Math.abs(diffY) < 50) {
    if (diffX > 0) {
      resultado.textContent = "Has realizado un swipe hacia la derecha";
      showToast("Swipe derecha");
    } else {
      resultado.textContent = "Has realizado un swipe hacia la izquierda";
      showToast("Swipe izquierda");
    }
    return;
  }

  if (timeDiff < 300) {
    const currentTime = new Date().getTime();

    if (currentTime - lastTap < 350) {
      resultado.textContent = "Has realizado un doble tap";
      showToast("Doble tap detectado");
    } else {
      resultado.textContent = "Has realizado un tap";
    }

    lastTap = currentTime;
  }
});

// SOPORTE PARA MOUSE EN COMPUTADORA
touchArea.addEventListener("click", () => {
  resultado.textContent = "Has realizado un tap con mouse o touchpad";
});