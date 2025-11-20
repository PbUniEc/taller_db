const API_CLIENTES = "../api/clientes.php";
const API_VEHICULOS = "../api/vehiculos.php";
const API_SERVICIOS = "../api/servicios.php";

let facturas = [];
let idFactura = 1;

// llenar selects
document.addEventListener("DOMContentLoaded", () => {
    cargarSelectClientes();
    cargarSelectVehiculos();
    cargarSelectServicios();
});

// ----------------------------------------
// CARGAR SELECT CLIENTES
// ----------------------------------------
function cargarSelectClientes() {
    fetch(API_CLIENTES + "?accion=obtener")
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("cliente");
            data.forEach(c => {
                const option = document.createElement("option");
                option.value = c.id;
                option.textContent = `${c.nombre} ${c.apellido}`;
                select.appendChild(option);
            });
        });
}

// ----------------------------------------
// CARGAR SELECT VEHICULOS
// ----------------------------------------
function cargarSelectVehiculos() {
    fetch(API_VEHICULOS + "?accion=obtener")
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("vehiculo");
            data.forEach(v => {
                const option = document.createElement("option");
                option.value = v.id;
                option.textContent = `${v.marca} ${v.modelo} - ${v.placa}`;
                select.appendChild(option);
            });
        });
}

// ----------------------------------------
// CARGAR SELECT SERVICIOS
// ----------------------------------------
function cargarSelectServicios() {
    fetch(API_SERVICIOS + "?accion=obtener")
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("servicio");
            data.forEach(s => {
                const option = document.createElement("option");
                option.value = s.id;
                option.textContent = `${s.descripcion} - $${s.precio}`;
                select.appendChild(option);
            });
        });
}

// ----------------------------------------
// GENERAR FACTURA
// ----------------------------------------
document.getElementById("formFactura").addEventListener("submit", e => {
    e.preventDefault();

    const clienteText = document.getElementById("cliente").selectedOptions[0].text;
    const vehiculoText = document.getElementById("vehiculo").selectedOptions[0].text;
    const servicioText = document.getElementById("servicio").selectedOptions[0].text;
    const precio = parseFloat(servicioText.split("$")[1]) || 0;

    facturas.push({
        id: idFactura++,
        cliente: clienteText,
        vehiculo: vehiculoText,
        servicio: servicioText.split(" - ")[0],
        precio: precio
    });

    Swal.fire("Factura generada", "Se agregó correctamente", "success");
    mostrarFacturas();
});

// ----------------------------------------
// MOSTRAR FACTURAS
// ----------------------------------------
function mostrarFacturas() {
    const tabla = document.getElementById("tablaFacturas");
    tabla.innerHTML = "";

    let total = 0;

    facturas.forEach(f => {
        total += f.precio;
        tabla.innerHTML += `
        <tr>
            <td>${f.id}</td>
            <td>${f.cliente}</td>
            <td>${f.vehiculo}</td>
            <td>${f.servicio}</td>
            <td>$${f.precio}</td>
            <td>
                <button class="btn-eliminar" onclick="eliminarFactura(${f.id})">Eliminar</button>
            </td>
        </tr>`;
    });

    document.getElementById("totalFactura").textContent = `Total: $${total}`;
}

// ----------------------------------------
// ELIMINAR FACTURA
// ----------------------------------------
function eliminarFactura(id) {
    Swal.fire({
        title: '¿Eliminar factura?',
        text: "No podrás revertir esto",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#e74c3c',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar'
    }).then((result) => {
        if (result.isConfirmed) {
            facturas = facturas.filter(f => f.id !== id);
            mostrarFacturas();
            Swal.fire('Eliminado', 'La factura fue eliminada', 'success');
        }
    });
}
