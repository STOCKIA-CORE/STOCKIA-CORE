
const STOCKIA = {
  nombre: "STOCKIA CORE",
  version: "1.2.0",
  moneda: "CLP",
  productos: [],

  iniciar() {
    this.cargarProductos();
    this.mostrarModulos();
    this.activarInventario();
    this.activarSistema();

    console.log("STOCKIA CORE iniciado");
  },

  cargarProductos() {
    try {
      this.productos = JSON.parse(
        localStorage.getItem("stockia_productos") || "[]"
      );

      if (!Array.isArray(this.productos)) {
        this.productos = [];
      }
    } catch {
      this.productos = [];
    }
  },

  guardarProductos() {
    localStorage.setItem(
      "stockia_productos",
      JSON.stringify(this.productos)
    );
  },

  mostrarModulos() {
    const contenedor = document.getElementById("modulos");
    if (!contenedor) return;

    const modulos = [
      ["📦", "Inventario", "inventario"],
      ["🛒", "Ventas", "ventas"],
      ["🧾", "Compras", "compras"],
      ["💰", "Finanzas", "finanzas"],
      ["👥", "CRM", "crm"],
      ["👔", "Recursos Humanos", "rrhh"],
      ["📊", "Inteligencia Empresarial", "inteligencia"],
      ["⚙️", "Automatización", "automatizacion"],
      ["🤖", "Inteligencia Artificial", "ia"]
    ];

    const titulo = document.createElement("h2");
    titulo.textContent = "Módulos empresariales";
    contenedor.replaceChildren(titulo);

    const rejilla = document.createElement("div");
    rejilla.className = "modules-grid";

    modulos.forEach(([icono, nombre, id]) => {
      const tarjeta = document.createElement("a");
      tarjeta.className = "module-card";
      tarjeta.href = "#" + id;

      const emoji = document.createElement("span");
      emoji.textContent = icono;

      const texto = document.createElement("strong");
      texto.textContent = nombre;

      tarjeta.append(emoji, texto);
      rejilla.appendChild(tarjeta);
    });

    contenedor.appendChild(rejilla);
  },

  activarInventario() {
    const formulario = document.getElementById("productForm");
    if (!formulario) return;

    formulario.addEventListener("submit", event => {
      event.preventDefault();

      const nombre = document.getElementById("productName").value.trim();
      const sku = document.getElementById("productSku").value.trim();
      const compra = Number(document.getElementById("productCost").value);
      const venta = Number(document.getElementById("productPrice").value);
      const stock = Number(document.getElementById("productStock").value);

      if (!nombre || compra < 0 || venta < 0 || stock < 0) {
        alert("Revisa los datos del producto.");
        return;
      }

      if (this.productos.some(p =>
        sku && p.sku.toLowerCase() === sku.toLowerCase()
      )) {
        alert("Este código SKU ya está registrado.");
        return;
      }

      const producto = {
        id: Date.now().toString(),
        nombre,
        sku,
        compra,
        venta,
        stock
      };

      this.productos.push(producto);

      try {
        this.guardarProductos();
      } catch {
        this.productos.pop();
        alert("No hay espacio suficiente para guardar los datos.");
        return;
      }

      formulario.reset();
      this.mostrarProductos();

      alert("Producto registrado correctamente.");
    });

    this.mostrarProductos();
  },

  mostrarProductos() {
    const lista = document.getElementById("productList");
    if (!lista) return;

    lista.replaceChildren();

    if (this.productos.length === 0) {
      const fila = document.createElement("tr");
      const celda = document.createElement("td");
      celda.colSpan = 7;
      celda.textContent = "No hay productos registrados.";
      fila.appendChild(celda);
      lista.appendChild(fila);
      return;
    }

    const formatoCLP = valor =>
      new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0
      }).format(valor);

    this.productos.forEach(producto => {
      const fila = document.createElement("tr");

      const valores = [
        producto.nombre,
        producto.sku || "—",
        formatoCLP(producto.compra),
        formatoCLP(producto.venta),
        producto.stock,
        formatoCLP(producto.venta - producto.compra)
      ];

      valores.forEach(valor => {
        const celda = document.createElement("td");
        celda.textContent = String(valor);
        fila.appendChild(celda);
      });

      const celdaAccion = document.createElement("td");
      const eliminar = document.createElement("button");
      eliminar.type = "button";
      eliminar.textContent = "Eliminar";

      eliminar.addEventListener("click", () => {
        if (!confirm("¿Eliminar este producto?")) return;

        this.productos = this.productos.filter(
          p => p.id !== producto.id
        );

        this.guardarProductos();
        this.mostrarProductos();
      });

      celdaAccion.appendChild(eliminar);
      fila.appendChild(celdaAccion);
      lista.appendChild(fila);
    });
  },

  activarSistema() {
    const estado = document.getElementById("status");
    const boton = document.getElementById("startButton");

    if (estado) {
      estado.textContent = "STOCKIA CORE está funcionando.";
    }

    if (boton) {
      boton.addEventListener("click", () => {
        estado.textContent = "Sistema iniciado correctamente.";
      });
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  STOCKIA.iniciar();
});
