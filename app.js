
const STOCKIA = {
  nombre: "STOCKIA CORE",
  version: "1.0.0",
  moneda: "CLP",

  modulos: [
    "Inventario",
    "Ventas",
    "Compras",
    "Finanzas",
    "CRM",
    "Recursos Humanos",
    "Inteligencia Empresarial",
    "Automatización",
    "Inteligencia Artificial"
  ],

  iniciar() {
    const contenedor = document.getElementById("modulos");
    const estado = document.getElementById("status");
    const boton = document.getElementById("startButton");

    if (contenedor) {
      contenedor.innerHTML = "";

      this.modulos.forEach(modulo => {
        const elemento = document.createElement("div");
        elemento.className = "card";
        elemento.textContent = modulo;
        contenedor.appendChild(elemento);
      });
    }

    if (estado) {
      estado.textContent = "STOCKIA CORE está listo.";
    }

    if (boton) {
      boton.addEventListener("click", () => {
        estado.textContent = "Sistema iniciado correctamente.";
      });
    }

    console.log(this.nombre + " iniciado");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  STOCKIA.iniciar();
});
