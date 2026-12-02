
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
    console.log("STOCKIA CORE iniciado");
    console.log("Versión:", this.version);
    console.log("Módulos:", this.modulos);
  }
};

STOCKIA.iniciar();
