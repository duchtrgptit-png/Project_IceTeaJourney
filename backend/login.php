<?php

header("Content-Type: application/json");

include "connect.php";

if(
    !isset($_POST["email"]) ||
    !isset($_POST["password"])
){
    echo json_encode([
        "status" => "error",
        "message" => "Thiếu dữ liệu"
    ]);
    exit();
}

$email = trim($_POST["email"]);
$password = trim($_POST["password"]);

$sql = "SELECT * FROM nguoidung
WHERE Email='$email'
AND MatKhau='$password'";

$result = mysqli_query($conn, $sql);

if(mysqli_num_rows($result) > 0){

    $user = mysqli_fetch_assoc($result);

    echo json_encode([

        "status" => "success",

        "idUser" => $user["ID"],

        "hoTen" => $user["HoTen"],

        "email" => $user["Email"],

        "role" => $user["VaiTro"]

    ]);

}else{

    echo json_encode([

        "status" => "error"

    ]);
}

?>