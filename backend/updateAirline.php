<?php
include "connect.php";

$mahang = $_POST["mahang"];
$tenhang = $_POST["tenhang"];

$sql = "UPDATE hanghangkhong 
SET TenHang='$tenhang'
WHERE MaHang='$mahang'";

echo mysqli_query($conn,$sql) ? "success" : "error";
?>