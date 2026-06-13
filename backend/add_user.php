<?php

include "connect.php";

$hoten = trim($_POST["username"]);
$email = trim($_POST["email"]);
$password = trim($_POST["password"]);
$role = trim($_POST["role"]);

$sql = "INSERT INTO NGUOIDUNG
(HoTen, Email, MatKhau, VaiTro)

VALUES

('$hoten', '$email', '$password', '$role')";

if(mysqli_query($conn, $sql)){

    echo "success";

}else{

    echo mysqli_error($conn);
}

?>