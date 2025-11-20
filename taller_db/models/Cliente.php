<?php
require_once("../config/database.php");

class Cliente {
    private $conn;
    private $tabla = "clientes";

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

    public function insertar($nombre, $apellido, $telefono) {
        $sql = "INSERT INTO $this->tabla (nombre, apellido, telefono) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$nombre, $apellido, $telefono]);
    }

    public function actualizar($id, $nombre, $apellido, $telefono) {
        $sql = "UPDATE $this->tabla SET nombre=?, apellido=?, telefono=? WHERE id=?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$nombre, $apellido, $telefono, $id]);
    }

    public function eliminar($id) {
        $sql = "DELETE FROM $this->tabla WHERE id=?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$id]);
    }
}
