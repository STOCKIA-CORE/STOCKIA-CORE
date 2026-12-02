
const STOCKIA = {
  nombre: "STOCKIA CORE",
  version: "1.1.0",
  moneda: "CLP",

  modulos: [
    { nombre: "Inventario", icono: "📦", id: "inventario" },
    { nombre: "Ventas", icono: "🛒", id: "ventas" },
    { nombre: "Compras", icono: "🧾", id: "compras" },
    { nombre: "Finanzas", icono: "💰", id: "finanzas" },
    { nombre: "CRM", icono: "👥", id: "crm" },
    { nombre: "Recursos Humanos", icono: "👔", id: "rrhh" },
    { nombre: "Inteligencia Empresarial", icono: "📊", id: "inteligencia" },
    { nombre: "Automatización", icono: "⚙️", id: "automatizacion" },
    { nombre: "Inteligencia Artificial", icono: "🤖", id: "ia" }
  ],

  iniciar() {
    const contenedor = document.getElementById("modulos");
    const estado = document.getElementById("status");
    const boton = document.getElementById("startButton");

    if (contenedor) {
      contenedor.innerHTML = "<h2>Módulos empresariales</h2>";

      const rejilla = document.createElement("div");
      rejilla.className = "modules-grid";

      this.modulos.forEach(modulo => {
        const tarjeta = document.createElement("a");
        tarjeta.className = "module-card";
        tarjeta.href = "#" + modulo.id;
        tarjeta.innerHTML =
          "<span>" + modulo.icono + "</span>" +
          "<strong>" + modulo.nombre + "</strong>";

        rejilla.appendChild(tarjeta);
      });

      contenedor.appendChild(rejilla);
    }

    if (estado) {
      estado.textContent = "STOCKIA CORE está funcionando.";
    }

    if (boton) {
      boton.addEventListener("click", () => {
        estado.textContent = "Sistema iniciado correctamente.";
      });
    }

    console.log(this.nombre + " versión " + this.version);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  STOCKIA.iniciar();
});
