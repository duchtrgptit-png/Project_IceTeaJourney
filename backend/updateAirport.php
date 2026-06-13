<?php
include "connect.php";

$masb = $_POST["masb"];
$tensb = $_POST["tensb"];
$thanhpho = $_POST["thanhpho"];

$sql = "UPDATE sanbay 
SET TenSanBay='$tensb', ThanhPho='$thanhpho'
WHERE MaSanBay='$masb'";

echo mysqli_query($conn,$sql) ? "success" : "error";
?>