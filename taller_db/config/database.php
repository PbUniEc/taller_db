<?php
class Database {
    private $host = "localhost";
    private $db_name = "taller_db"; // cambiar al nombre de tu DB final
    private $username = "root";      // usuario MySQL
    private $password = "root";          // contraseña MySQL en XAMPP suele estar vacía
    public $conn;

    // Conectar a la base de datos
    public function conectar() {
        $this->conn = null;

        try {
            $this->conn = new PDO(
                "mysql:host=".$this->host.";dbname=".$this->db_name.";charset=utf8",
                $this->username,
                $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            die("Error en la conexión: " . $e->getMessage());
        }

        return $this->conn;
    }
}
?>
