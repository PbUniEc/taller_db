<?php
header("Content-Type: application/json");
require_once("../models/Servicio.php");

$servicio = new Servicio();
$accion = $_GET["accion"] ?? "";

switch ($accion) {
    case "obtener":
        try {
            echo json_encode($servicio->obtener());
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "insertar":
        try {
            $descripcion = $_POST["descripcion"] ?? "";
            $precio = $_POST["precio"] ?? "";
            echo json_encode($servicio->insertar($descripcion, $precio));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "actualizar":
        try {
            $id = $_POST["id"] ?? "";
            $descripcion = $_POST["descripcion"] ?? "";
            $precio = $_POST["precio"] ?? "";
            echo json_encode($servicio->actualizar($id, $descripcion, $precio));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "eliminar":
        try {
            $id = $_POST["id"] ?? "";
            echo json_encode($servicio->eliminar($id));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    default:
        echo json_encode(["error" => "Acción no válida"]);
}
