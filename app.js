// SPLASH TIMER
setTimeout(() => {
  document.getElementById("splash").style.display = "none";
}, 1500);

// =========================
// MEDIDAS DE TENDENCIA
// =========================
function calcular() {
  let entrada = document.getElementById("inputDatos").value.split(",");
  let nums = entrada.map(n => parseFloat(n));

  let media = nums.reduce((a,b)=>a+b,0) / nums.length;

  nums.sort((a,b)=>a-b);
  let mediana =
    nums.length % 2 === 0
      ? (nums[nums.length/2] + nums[nums.length/2 - 1]) / 2
      : nums[Math.floor(nums.length/2)];

  let moda = nums.sort((a,b) =>
    nums.filter(v => v===a).length -
    nums.filter(v => v===b).length
  ).pop();

  localStorage.setItem("ultimaMedia", media);

  document.getElementById("resultados").innerHTML = `
    <p><b>Media:</b> ${media}</p>
    <p><b>Mediana:</b> ${mediana}</p>
    <p><b>Moda:</b> ${moda}</p>
  `;
}

// =========================
// INTERPRETACIÓN DE DATOS
// =========================
const preguntasDatos = [
  "Ventas de una tienda: 20, 22, 25, 40, 70. ¿Qué medida afecta más el 70?",
  "Tiempos de entrega (min): 15, 15, 16, 17, 30. ¿Qué medida se dispara?"
];
let actualDatos = 0;

function newDatos() {
  actualDatos = Math.floor(Math.random()*preguntasDatos.length);
  document.getElementById("preguntaDatos").textContent = preguntasDatos[actualDatos];
}

function checkDatos() {
  document.getElementById("outputDatos").textContent =
    "La media es la más afectada por los valores extremos.";
}
newDatos();

// =========================
// PROBABILIDAD
// =========================
function newProb() {
  document.getElementById("preguntaProb").textContent =
    "En una bolsa hay 5 rojas y 5 azules. ¿Probabilidad de roja?";
}

function checkProb() {
  document.getElementById("outputProb").textContent = "respuesta correcta: 0.5";
}
newProb();

// =========================
// DATO REMOTO
// =========================
async function getRemote() {
  let res = await fetch("https://api.mathjs.org/v4/?expr=10*10");
  let txt = await res.text();
  document.getElementById("remoteData").textContent = "Número remoto: " + txt;
}

// =========================
// NOTIFICACIONES
// =========================
function enviarNotif() {
  Notification.requestPermission().then(p=>{
    if (p==="granted") {
      new Notification("Tema 8 — Notificación", {
        body: "¡Sigue practicando estadística!"
      });
    }
  });
}

// =========================
// VIBRACIÓN
// =========================
function vibrar() {
  navigator.vibrate([200, 100, 200]);
}
