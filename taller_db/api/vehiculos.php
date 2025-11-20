<?php
header("Content-Type: application/json");
require_once("../models/Vehiculo.php");

$vehiculo = new Vehiculo();
$accion = $_GET["accion"] ?? "";

switch ($accion) {
    case "obtener":
        try {
            echo json_encode($vehiculo->obtener());
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "insertar":
        try {
            $marca = $_POST["marca"] ?? "";
            $modelo = $_POST["modelo"] ?? "";
            $placa = $_POST["placa"] ?? "";
            $cliente_id = $_POST["cliente_id"] ?? null; // agregado para relacionar con cliente
            echo json_encode($vehiculo->insertar($marca, $modelo, $placa, $cliente_id));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "actualizar":
        try {
            $id = $_POST["id"] ?? "";
            $marca = $_POST["marca"] ?? "";
            $modelo = $_POST["modelo"] ?? "";
            $placa = $_POST["placa"] ?? "";
            $cliente_id = $_POST["cliente_id"] ?? null;
            echo json_encode($vehiculo->actualizar($id, $marca, $modelo, $placa, $cliente_id));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "eliminar":
        try {
            $id = $_POST["id"] ?? "";
            echo json_encode($vehiculo->eliminar($id));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    default:
        echo json_encode(["error" => "Acción no válida"]);
}
