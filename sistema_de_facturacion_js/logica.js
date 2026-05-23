// Clase producto
class Producto {

    // Constructor
    constructor(nombre, cantidad, precio) {

        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
    }

    // Calcular total individual
    calcularTotal() {

        return this.cantidad * this.precio;
    }
}

// Clase factura
class Factura {

    // Constructor
    constructor() {

        this.listaProductos = [];
    }

    // Agregar producto
    agregarProducto(producto) {

        this.listaProductos.push(producto);
    }

    // Calcular subtotal
    calcularSubtotal() {

        let subtotal = 0;

        this.listaProductos.forEach(producto => {

            subtotal += producto.calcularTotal();
        });

        return subtotal;
    }
}

// Crear factura
const factura = new Factura();

// Evento botón
document
.getElementById("btnAgregar")
.addEventListener("click", agregarProducto);

// Función agregar producto
function agregarProducto() {

    // Obtener nombre
    let nombre =
    document.getElementById("txtProducto").value;

    // Obtener cantidad
    let cantidad =
    parseInt(
        document.getElementById("txtCantidad").value
    );

    // Obtener precio decimal
    let precio =
    parseFloat(
        document.getElementById("txtPrecio").value
    );

    // Validar campos
    if (
        nombre === "" ||
        isNaN(cantidad) ||
        isNaN(precio)
    ) {

        alert("Complete todos los campos");

        return;
    }

    // Crear producto
    let producto =
    new Producto(nombre, cantidad, precio);

    // Guardar producto
    factura.agregarProducto(producto);

    // Mostrar productos
    mostrarProductos();

    // Calcular factura
    calcularFactura();

    // Limpiar inputs
    limpiarCampos();
}

// Mostrar productos en tabla
function mostrarProductos() {

    let tabla =
    document.getElementById("tablaProductos");

    tabla.innerHTML = "";

    factura.listaProductos.forEach(producto => {

        tabla.innerHTML += `
            <tr>

                <td>
                    ${producto.nombre}
                </td>

                <td>
                    ${producto.cantidad}
                </td>

                <td>
                    $${producto.precio.toFixed(2)}
                </td>

                <td>
                    $${producto
                        .calcularTotal()
                        .toFixed(2)}
                </td>

            </tr>
        `;
    });
}

// Calcular factura
function calcularFactura() {

    // Obtener subtotal
    let subtotal =
    factura.calcularSubtotal();

    // Variable para descuento
    let descuento = 0;

    // Aplicar descuento con cierta condicion
    if (subtotal > 100) {

        descuento = subtotal * 0.10;
    }

    // Restar descuento al subtotal
    let subtotalConDescuento =
    subtotal - descuento;

    // Calcular IVA
    let iva =
    subtotalConDescuento * 0.15;

    // Calcular total
    let total =
    subtotalConDescuento + iva;

    // Mostrar subtotal
    document.getElementById("subtotal")
    .innerHTML =
    "Subtotal: $" +
    subtotal.toFixed(2);

    // Mostrar descuento
    document.getElementById("descuento")
    .innerHTML =
    "Descuento: $" +
    descuento.toFixed(2);

    // Mostrar IVA
    document.getElementById("iva")
    .innerHTML =
    "IVA: $" +
    iva.toFixed(2);

    // Mostrar total
    document.getElementById("total")
    .innerHTML =
    "Total: $" +
    total.toFixed(2);
}

// Limpiar campos
function limpiarCampos() {

    document.getElementById("txtProducto").value = "";

    document.getElementById("txtCantidad").value = "";

    document.getElementById("txtPrecio").value = "";

    // Regresar cursor
    document.getElementById("txtProducto").focus();
}