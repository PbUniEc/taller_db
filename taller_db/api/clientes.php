<?php
header("Content-Type: application/json");
require_once("../models/Cliente.php");

$cliente = new Cliente();
$accion = $_GET["accion"] ?? "";

switch ($accion) {
    case "obtener":
        try {
            echo json_encode($cliente->obtener());
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "insertar":
        try {
            $nombre = $_POST["nombre"] ?? "";
            $apellido = $_POST["apellido"] ?? "";
            $telefono = $_POST["telefono"] ?? "";
            echo json_encode($cliente->insertar($nombre, $apellido, $telefono));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "actualizar":
        try {
            $id = $_POST["id"] ?? "";
            $nombre = $_POST["nombre"] ?? "";
            $apellido = $_POST["apellido"] ?? "";
            $telefono = $_POST["telefono"] ?? "";
            echo json_encode($cliente->actualizar($id, $nombre, $apellido, $telefono));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    case "eliminar":
        try {
            $id = $_POST["id"] ?? "";
            echo json_encode($cliente->eliminar($id));
        } catch (Exception $e) {
            echo json_encode(["error" => $e->getMessage()]);
        }
        break;

    default:
        echo json_encode(["error" => "Acción no válida"]);
}
