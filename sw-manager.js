/* ==========================================================
   🔧 MÓDULO PROFESIONAL DE MANEJO DE SERVICE WORKERS
   ----------------------------------------------------------
   Funciones:
   ✔ Limpia SW anteriores en modo desarrollo
   ✔ Registra el nuevo Service Worker
   ✔ Detecta nuevas versiones
   ✔ Muestra un toast elegante al usuario
   ========================================================== */

// Cambia dev = false cuando ya publiques la PWA
const dev = true;

/* ==========================
   🎯 CREAR TOAST BONITO
========================== */
function showToast(msg) {
  const toast = document.createElement("div");
  toast.textContent = msg;
  toast.style = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    padding: 15px 20px;
    background: #4d79ff;
    color: white;
    border-radius: 12px;
    font-family: Inter, sans-serif;
    box-shadow: 0 5px 25px rgba(0,0,0,0.25);
    opacity: 0;
    transition: 0.4s;
    z-index: 99999;
  `;
  document.body.appendChild(toast);

  // Animar entrada
  setTimeout(() => toast.style.opacity = 1, 50);

  // Eliminar después de 4s
  setTimeout(() => {
    toast.style.opacity = 0;
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ==========================
   ❌ ELIMINAR SW ANTERIORES
========================== */
async function cleanOldServiceWorkers() {
  if (!dev || !("serviceWorker" in navigator)) return;

  const regs = await navigator.serviceWorker.getRegistrations();

  if (regs.length) {
    regs.forEach(r => r.unregister());
    showToast("🔧 SW viejos eliminados (modo DEV)");
    console.log("🔧 Modo DEV: SW previos eliminados.");
  }
}

/* ==========================
   📲 REGISTRO DEL NUEVO SW
========================== */
async function registerNewSW() {
  if (!("serviceWorker" in navigator)) return;

  try {
    const reg = await navigator.serviceWorker.register("service-worker.js");

    console.log("SW nuevo registrado:", reg);

    // Detecta una nueva versión del SW
    reg.onupdatefound = () => {
      const newWorker = reg.installing;
      newWorker.onstatechange = () => {
        if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
          showToast("✨ Nueva versión disponible. Actualizando...");
          setTimeout(() => window.location.reload(), 1500);
        }
      };
    };

  } catch (err) {
    console.error("❌ Error registrando el SW:", err);
    showToast("Error registrando el Service Worker");
  }
}

/* ==========================
   🚀 INICIO AUTOMÁTICO
========================== */
(async function initSWManager() {
  await cleanOldServiceWorkers();
  await registerNewSW();
})();
