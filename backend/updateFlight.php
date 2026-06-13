<?php
include "connect.php";

$macb = $_POST["macb"];
$hangbay = $_POST["hangbay"];
$sanbaydi = $_POST["sanbaydi"];
$sanbayden = $_POST["sanbayden"];
$thoigian = $_POST["thoigian"];
$giave = $_POST["giave"];

$sql = "UPDATE chuyenbay 
SET MaHang='$hangbay',
SanBayDi='$sanbaydi',
SanBayDen='$sanbayden',
GioKhoiHanh='$thoigian',
GiaVe='$giave'
WHERE MaChuyenBay='$macb'";

echo mysqli_query($conn,$sql) ? "success" : "error";
?>