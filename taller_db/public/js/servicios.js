const tablaS = document.getElementById("tablaServicios");
const formS = document.getElementById("formServicio");
const inputIdS = document.getElementById("id");
const API_S = "../api/servicios.php";

let servicios = [];

// Cargar
document.addEventListener("DOMContentLoaded", cargarServicios);

function cargarServicios() {
    fetch(API_S)
        .then(res => res.json())
        .then(data => {
            servicios = data;
            mostrarServicios();
        });
}

function mostrarServicios() {
    tablaS.innerHTML = "";

    servicios.forEach(s => {
        tablaS.innerHTML += `
        <tr>
            <td>${s.id}</td>
            <td>${s.descripcion}</td>
            <td>$${s.precio}</td>
            <td>
                <button class="btn-editar" onclick="editarS(${s.id})">Editar</button>
                <button class="btn-eliminar" onclick="eliminarS(${s.id})">Eliminar</button>
            </td>
        </tr>`;
    });
}

formS.addEventListener("submit", e => {
    e.preventDefault();

    let datos = new FormData();
    datos.append("id", inputIdS.value);
    datos.append("descripcion", document.getElementById("descripcion").value);
    datos.append("precio", document.getElementById("precio").value);

    fetch(API_S, { method: "POST", body: datos })
        .then(res => res.json())
        .then(resp => {
            Swal.fire("Correcto", resp.message, "success");
            formS.reset();
            cargarServicios();
        });
});

function editarS(id) {
    let s = servicios.find(x => x.id == id);

    inputIdS.value = s.id;
    document.getElementById("descripcion").value = s.descripcion;
    document.getElementById("precio").value = s.precio;
}

function eliminarS(id) {
    Swal.fire({
        title: "¿Eliminar servicio?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar"
    }).then(r => {
        if (r.isConfirmed) {
            fetch(`${API_S}?id=${id}`, { method: "DELETE" })
                .then(res => res.json())
                .then(resp => {
                    Swal.fire("Eliminado", resp.message, "success");
                    cargarServicios();
                });
        }
    });
}
