const tablaV = document.getElementById("tablaVehiculos");
const formV = document.getElementById("formVehiculo");
const inputIdV = document.getElementById("id");
const API_V = "../api/vehiculos.php";

let vehiculos = [];

document.addEventListener("DOMContentLoaded", cargarVehiculos);

function cargarVehiculos() {
    fetch(API_V)
        .then(res => res.json())
        .then(data => {
            vehiculos = data;
            mostrarVehiculos();
        });
}

function mostrarVehiculos() {
    tablaV.innerHTML = "";

    vehiculos.forEach(v => {
        tablaV.innerHTML += `
        <tr>
            <td>${v.id}</td>
            <td>${v.marca}</td>
            <td>${v.modelo}</td>
            <td>${v.placa}</td>

            <td>
                <button class="btn-editar" onclick="editarV(${v.id})">Editar</button>
                <button class="btn-eliminar" onclick="eliminarV(${v.id})">Eliminar</button>
            </td>
        </tr>`;
    });
}

formV.addEventListener("submit", e => {
    e.preventDefault();

    let datos = new FormData();
    datos.append("id", inputIdV.value);
    datos.append("marca", document.getElementById("marca").value);
    datos.append("modelo", document.getElementById("modelo").value);
    datos.append("placa", document.getElementById("placa").value);

    fetch(API_V, { method: "POST", body: datos })
        .then(res => res.json())
        .then(resp => {
            Swal.fire("Correcto", resp.message, "success");
            formV.reset();
            cargarVehiculos();
        });
});

function editarV(id) {
    let v = vehiculos.find(x => x.id == id);

    inputIdV.value = v.id;
    document.getElementById("marca").value = v.marca;
    document.getElementById("modelo").value = v.modelo;
    document.getElementById("placa").value = v.placa;
}

function eliminarV(id) {
    Swal.fire({
        title: "¿Eliminar vehículo?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar"
    }).then(r => {
        if (r.isConfirmed) {
            fetch(`${API_V}?id=${id}`, { method: "DELETE" })
                .then(res => res.json())
                .then(resp => {
                    Swal.fire("Eliminado", resp.message, "success");
                    cargarVehiculos();
                });
        }
    });
}
