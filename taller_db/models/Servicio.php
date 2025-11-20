<?php
require_once("../config/database.php");

class Servicio {
    private $conn;
    private $tabla = "servicios";

    public function __construct() {
        $db = new Database();
        $this->conn = $db->conectar();
    }

    public function obtener() {
        $sql = "SELECT * FROM $this->tabla";
        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_OBJ);
    }

    public function insertar($descripcion, $precio) {
        $sql = "INSERT INTO $this->tabla (descripcion, precio) VALUES (?, ?)";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$descripcion, $precio]);
    }

    public function actualizar($id, $descripcion, $precio) {
        $sql = "UPDATE $this->tabla SET descripcion=?, precio=? WHERE id=?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$descripcion, $precio, $id]);
    }

    public function eliminar($id) {
        $sql = "DELETE FROM $this->tabla WHERE id=?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$id]);
    }
}
