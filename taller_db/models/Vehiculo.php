<?php
require_once("../config/database.php");

class Vehiculo {
    private $conn;
    private $tabla = "vehiculos";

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

    public function insertar($marca, $modelo, $placa) {
        $sql = "INSERT INTO $this->tabla (marca, modelo, placa) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$marca, $modelo, $placa]);
    }

    public function actualizar($id, $marca, $modelo, $placa) {
        $sql = "UPDATE $this->tabla SET marca=?, modelo=?, placa=? WHERE id=?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$marca, $modelo, $placa, $id]);
    }

    public function eliminar($id) {
        $sql = "DELETE FROM $this->tabla WHERE id=?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$id]);
    }
}
