<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");

// ====== CONEXIÓN MYSQL ======
$servername = "localhost";
$username   = "root";
$password   = "";
$database   = "onebillionclub";

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "msg" => "Error DB: " . $conn->connect_error]);
    exit;
}

// ====== SOLO PROCESAR POST ======
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name     = $conn->real_escape_string($_POST['name']);
    $email    = $conn->real_escape_string($_POST['email']);
    $type     = $conn->real_escape_string($_POST['type']);
    $message  = $conn->real_escape_string($_POST['message']);

    // Insertar en MySQL
    $sql = "INSERT INTO mensajes (name, email, type, message)
            VALUES ('$name', '$email', '$type', '$message')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "msg" => "Mensaje guardado correctamente"]);
    } else {
        echo json_encode(["status" => "error", "msg" => "Error al guardar en la DB"]);
    }

    $conn->close();
    exit;
}

echo json_encode(["status" => "error", "msg" => "Método no permitido"]);
exit;
?>
