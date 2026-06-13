<?php

include "connect.php";

$fullname = trim($_POST["fullname"]);
$email    = trim($_POST["email"]);
$password = trim($_POST["password"]);
$phone    = $_POST["phone"];

$check = mysqli_query(
    $conn,
    "SELECT * FROM NGUOIDUNG WHERE Email='$email'"
);

if(mysqli_num_rows($check) > 0){

    echo "email_exists";
    exit();
}

$sql = "
INSERT INTO NGUOIDUNG
(HoTen, Email, MatKhau, VaiTro)

VALUES

('$fullname', '$email', '$password', 'user')
";

if(mysqli_query($conn,$sql)){

    echo "success";

}else{

    echo mysqli_error($conn);
}
?>