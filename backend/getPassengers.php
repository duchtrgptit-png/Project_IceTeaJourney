<?php
header("Content-Type: application/json");
include "connect.php";

$sql = "SELECT 
MaHanhKhach,
HoTen,
GioiTinh,
SoDienThoai,
SoHoChieu
FROM hanhkhach";

$result = mysqli_query($conn, $sql);

$data = [];

while($row = mysqli_fetch_assoc($result)){
    $data[] = $row;
}

echo json_encode($data);
?>