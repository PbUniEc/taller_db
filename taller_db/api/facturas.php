<?php
header("Content-Type: application/json");
require_once("../config/database.php");

// Conexión
$db = new Database();
$conn = $db->conectar();

// Obtener acción
$accion = $_GET["accion"] ?? "";

switch ($accion) {

    case "obtener":
        try {
            $sql = "SELECT f.id, c.nombre AS cliente, v.marca, v.modelo, v.placa, s.descripcion AS servicio, s.precio
                    FROM facturas f
                    JOIN clientes c ON f.cliente_id = c.id
                    JOIN vehiculos v ON f.vehiculo_id = v.id
                    JOIN servicios s ON f.servicio_id = s.id";
            $stmt = $conn->prepare($sql);
            $stmt->execute();
            echo json_encode($stmt->fetchAll(PDO::FETCH_OBJ));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "insertar":
        try {
            $cliente_id = $_POST["cliente_id"] ?? "";
            $vehiculo_id = $_POST["vehiculo_id"] ?? "";
            $servicio_id = $_POST["servicio_id"] ?? "";

            $sql = "INSERT INTO facturas (cliente_id, vehiculo_id, servicio_id) VALUES (?, ?, ?)";
            $stmt = $conn->prepare($sql);
            echo json_encode($stmt->execute([$cliente_id, $vehiculo_id, $servicio_id]));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "eliminar":
        try {
            $id = $_POST["id"] ?? "";
            $sql = "DELETE FROM facturas WHERE id=?";
            $stmt = $conn->prepare($sql);
            echo json_encode($stmt->execute([$id]));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    default:
        echo json_encode(["error" => "Acción no válida"]);
}
