<?php
include "connect.php";

$id = $_POST["id"];
$name = $_POST["name"];
$email = $_POST["email"];
$role = $_POST["role"];

$sql = "UPDATE nguoidung 
SET HoTen='$name', Email='$email', VaiTro='$role'
WHERE ID='$id'";

echo mysqli_query($conn,$sql) ? "success" : "error";
?>