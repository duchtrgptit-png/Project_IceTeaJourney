<?php
include "connect.php";

$id = $_POST['id'];
$name = $_POST['name'];
$gender = $_POST['gender'];
$phone = $_POST['phone'];
$passport = $_POST['passport'];

$sql = "UPDATE hanhkhach 
SET HoTen='$name', GioiTinh='$gender', SoDienThoai='$phone', SoHoChieu='$passport'
WHERE MaHanhKhach='$id'";

echo mysqli_query($conn,$sql) ? "success" : "error";
?>