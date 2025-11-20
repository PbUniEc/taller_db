const tabla = document.getElementById("tablaClientes");
const form = document.getElementById("formCliente");
const inputId = document.getElementById("id");
const API = "../api/clientes.php";

let clientes = [];
let paginaActual = 1;
const porPagina = 5;

// Cargar datos al iniciar
document.addEventListener("DOMContentLoaded", cargarClientes);

// ----------------------------------------
// TRAER TODOS LOS CLIENTES
// ----------------------------------------
function cargarClientes() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            clientes = data;
            mostrarTabla();
        });
}

// ----------------------------------------
// MOSTRAR DATOS CON PAGINACIÓN
// ----------------------------------------
function mostrarTabla() {
    tabla.innerHTML = "";

    let inicio = (paginaActual - 1) * porPagina;
    let fin = inicio + porPagina;
    let datos = clientes.slice(inicio, fin);

    datos.forEach(c => {
        tabla.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${c.nombre}</td>
                <td>${c.apellido}</td>
                <td>${c.telefono}</td>

                <td>
                    <button class="btn-editar" onclick="editar(${c.id})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminar(${c.id})">Eliminar</button>
                </td>
            </tr>
        `;
    });

    mostrarPaginacion();
}

// ----------------------------------------
// PAGINACIÓN
// ----------------------------------------
function mostrarPaginacion() {
    let totalPaginas = Math.ceil(clientes.length / porPagina);
    let pagDiv = document.getElementById("paginacion");

    if (!pagDiv) {
        pagDiv = document.createElement("div");
        pagDiv.id = "paginacion";
        pagDiv.style.textAlign = "center";
        pagDiv.style.marginTop = "20px";
        document.querySelector(".container-table").appendChild(pagDiv);
    }

    pagDiv.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {
        pagDiv.innerHTML += `
            <button onclick="cambiarPagina(${i})" 
                style="padding:6px 12px;margin:3px;border:none;background:#3498db;color:white;border-radius:6px;">
                ${i}
            </button>`;
    }
}

function cambiarPagina(num) {
    paginaActual = num;
    mostrarTabla();
}

// ----------------------------------------
// GUARDAR O EDITAR CLIENTE
// ----------------------------------------
form.addEventListener("submit", e => {
    e.preventDefault();

    let datos = new FormData();
    datos.append("id", inputId.value);
    datos.append("nombre", document.getElementById("nombre").value);
    datos.append("apellido", document.getElementById("apellido").value);
    datos.append("telefono", document.getElementById("telefono").value);

    fetch(API, { method: "POST", body: datos })
        .then(res => res.json())
        .then(resp => {
            Swal.fire("Correcto", resp.message, "success");
            form.reset();
            inputId.value = "";
            cargarClientes();
        });
});

// ----------------------------------------
// EDITAR CLIENTE
// ----------------------------------------
function editar(id) {
    let c = clientes.find(x => x.id == id);

    inputId.value = c.id;
    document.getElementById("nombre").value = c.nombre;
    document.getElementById("apellido").value = c.apellido;
    document.getElementById("telefono").value = c.telefono;
}

// ----------------------------------------
// ELIMINAR CLIENTE
// ----------------------------------------
function eliminar(id) {
    Swal.fire({
        title: "¿Eliminar?",
        text: "Esta acción no se puede deshacer",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar"
    }).then(result => {
        if (result.isConfirmed) {
            fetch(`${API}?id=${id}`, { method: "DELETE" })
                .then(res => res.json())
                .then(resp => {
                    Swal.fire("Eliminado", resp.message, "success");
                    cargarClientes();
                });
        }
    });
}
