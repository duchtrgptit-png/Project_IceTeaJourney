<?php
include "connect.php";

$ma = $_POST['id'];
$hoten = $_POST['name'];
$gender = $_POST['gender'];
$phone = $_POST['phone'];
$passport = $_POST['passport'];

$sql = "INSERT INTO hanhkhach (MaHanhKhach, HoTen, GioiTinh, SoDienThoai, SoHoChieu)
VALUES ('$ma', '$hoten', '$gender', '$phone', '$passport')";

if(mysqli_query($conn, $sql)){
    echo "success";
} else {
    echo mysqli_error($conn);
}
?>